import * as THREE from "three";

/**
 * Just enough physics for the tech stack: spheres pulled toward the middle,
 * bumping into each other and into a ball that follows the pointer. This
 * replaces a full physics engine that was over 2 MB to download and start.
 */

export type Body = {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  spin: THREE.Vector3;
  rotation: THREE.Quaternion;
  radius: number;
  inverseMass: number;
};

/** Pull toward the centre. Stronger vertically, which flattens the cluster. */
const PULL = new THREE.Vector3(50, 150, 50);
const LINEAR_DAMPING = 0.75;
const ANGULAR_DAMPING = 0.15;
/** How much of a glancing hit turns into spin. */
const GRIP = 0.2;
const POINTER_RADIUS = 2;
/** Passes over the contacts each step, so a packed cluster stays apart. */
const PASSES = 3;

// Reused every step to avoid creating garbage.
const normal = new THREE.Vector3();
const relative = new THREE.Vector3();
const torque = new THREE.Vector3();
const turn = new THREE.Quaternion();

export function createBody(
  radius: number,
  position: [number, number, number]
): Body {
  return {
    position: new THREE.Vector3(...position),
    velocity: new THREE.Vector3(),
    spin: new THREE.Vector3(),
    rotation: new THREE.Quaternion().setFromEuler(new THREE.Euler(0.3, 1, 1)),
    radius,
    // A solid ball of density one.
    inverseMass: 1 / ((4 / 3) * Math.PI * radius ** 3),
  };
}

/** Adds spin from the sideways part of `relative` at a contact along `normal`. */
function addSpin(body: Body, amount: number) {
  torque.crossVectors(normal, relative);
  body.spin.addScaledVector(torque, (amount * GRIP) / body.radius);
}

function collide(a: Body, b: Body) {
  normal.subVectors(b.position, a.position);
  const reach = a.radius + b.radius;
  const distanceSquared = normal.lengthSq();
  if (distanceSquared >= reach * reach || distanceSquared === 0) return;

  const distance = Math.sqrt(distanceSquared);
  normal.divideScalar(distance);
  const share = 1 / (a.inverseMass + b.inverseMass);

  // Push apart, moving the lighter ball further.
  const push = (reach - distance) * share;
  a.position.addScaledVector(normal, -push * a.inverseMass);
  b.position.addScaledVector(normal, push * b.inverseMass);

  relative.subVectors(b.velocity, a.velocity);
  const closing = relative.dot(normal);
  if (closing >= 0) return;
  // No bounce: only remove the speed they have toward each other.
  a.velocity.addScaledVector(normal, closing * share * a.inverseMass);
  b.velocity.addScaledVector(normal, -closing * share * b.inverseMass);
  addSpin(a, 1);
  addSpin(b, 1);
}

/** The pointer ball moves bodies but is never moved by them. */
function shove(body: Body, center: THREE.Vector3, speed: THREE.Vector3) {
  normal.subVectors(body.position, center);
  const reach = body.radius + POINTER_RADIUS;
  const distanceSquared = normal.lengthSq();
  if (distanceSquared >= reach * reach || distanceSquared === 0) return;

  const distance = Math.sqrt(distanceSquared);
  normal.divideScalar(distance);
  body.position.addScaledVector(normal, reach - distance);

  relative.subVectors(body.velocity, speed);
  const closing = relative.dot(normal);
  if (closing >= 0) return;
  body.velocity.addScaledVector(normal, -closing);
  addSpin(body, -1);
}

export function stepBodies(
  bodies: Body[],
  pointer: THREE.Vector3,
  pointerVelocity: THREE.Vector3,
  delta: number
) {
  const linear = 1 / (1 + delta * LINEAR_DAMPING);
  const angular = 1 / (1 + delta * ANGULAR_DAMPING);

  for (const body of bodies) {
    normal.copy(body.position).normalize();
    const kick = delta * body.radius * body.inverseMass;
    body.velocity.x -= normal.x * PULL.x * kick;
    body.velocity.y -= normal.y * PULL.y * kick;
    body.velocity.z -= normal.z * PULL.z * kick;
    body.velocity.multiplyScalar(linear);
    body.position.addScaledVector(body.velocity, delta);
  }

  for (let pass = 0; pass < PASSES; pass++) {
    for (let i = 0; i < bodies.length; i++) {
      for (let j = i + 1; j < bodies.length; j++) {
        collide(bodies[i], bodies[j]);
      }
      shove(bodies[i], pointer, pointerVelocity);
    }
  }

  for (const body of bodies) {
    body.spin.multiplyScalar(angular);
    const speed = body.spin.length();
    if (speed < 1e-4) continue;
    turn.setFromAxisAngle(torque.copy(body.spin).divideScalar(speed), speed * delta);
    body.rotation.premultiply(turn).normalize();
  }
}
