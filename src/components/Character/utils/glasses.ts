import * as THREE from "three";

/* Coordinates are in the head mesh's resting space: eyes sit near y 13.25. */
const LENS = { x: 0.46, y: 13.26, z: 1.09, width: 0.66, height: 0.46 };

const tube = (points: THREE.Vector3[], radius: number, closed = false) =>
  new THREE.TubeGeometry(
    new THREE.CatmullRomCurve3(points, closed, "centripetal"),
    closed ? 64 : 32,
    radius,
    8,
    closed
  );

/** A rounded rectangle that wraps slightly back toward the side of the face. */
const rimPoints = (side: 1 | -1) =>
  Array.from({ length: 24 }, (_, i) => {
    const angle = (i / 24) * Math.PI * 2;
    // Raising sine and cosine to a power below 1 squares off an ellipse.
    const squared = (value: number) =>
      Math.sign(value) * Math.pow(Math.abs(value), 0.55);
    const x = side * LENS.x + squared(Math.cos(angle)) * (LENS.width / 2);
    const y = LENS.y + squared(Math.sin(angle)) * (LENS.height / 2);
    const wrap = Math.max(0, side * x - LENS.x) * 0.22;
    return new THREE.Vector3(x, y, LENS.z - wrap);
  });

const buildGlasses = () => {
  const glasses = new THREE.Group();
  glasses.name = "glasses";
  const frame = new THREE.MeshStandardMaterial({
    color: "#08080a",
    roughness: 0.25,
    metalness: 0.4,
  });
  const lens = new THREE.MeshStandardMaterial({
    color: "#dbe7ff",
    roughness: 0.05,
    metalness: 0.2,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const add = (geometry: THREE.BufferGeometry, material = frame) =>
    glasses.add(new THREE.Mesh(geometry, material));

  for (const side of [1, -1] as const) {
    const rim = rimPoints(side);
    add(tube(rim, 0.034, true));

    const shape = new THREE.Shape(rim.map((p) => new THREE.Vector2(p.x, p.y)));
    const glass = new THREE.ShapeGeometry(shape);
    const position = glass.attributes.position;
    for (let i = 0; i < position.count; i++) {
      const wrap = Math.max(0, side * position.getX(i) - LENS.x) * 0.22;
      position.setZ(i, LENS.z - wrap - 0.005);
    }
    glass.computeVertexNormals();
    add(glass, lens);

    // Arm: from the outer corner of the rim back over the ear.
    add(
      tube(
        [
          [0.78, 13.37, 1.03],
          [0.99, 13.38, 0.9],
          [1.08, 13.37, 0.55],
          [1.12, 13.35, 0.2],
          [1.11, 13.24, 0.02],
          [1.06, 13.08, -0.1],
        ].map(([x, y, z]) => new THREE.Vector3(side * x, y, z)),
        0.027
      )
    );
  }

  // Bridge over the nose
  add(
    tube(
      [
        new THREE.Vector3(-0.14, 13.34, LENS.z),
        new THREE.Vector3(0, 13.39, LENS.z + 0.03),
        new THREE.Vector3(0.14, 13.34, LENS.z),
      ],
      0.028
    )
  );
  return glasses;
};

/** Fixes the glasses to the head bone so they follow every head movement. */
export const addGlasses = (character: THREE.Object3D) => {
  const head = character.getObjectByName("Plane007") as
    THREE.SkinnedMesh | undefined;
  const bone = character.getObjectByName("spine006");
  if (!head?.skeleton || !bone) return;
  const index = head.skeleton.bones.indexOf(bone as THREE.Bone);
  if (index < 0) return;

  const glasses = buildGlasses();
  // The same transform skinning applies to the face's own vertices.
  glasses.applyMatrix4(
    new THREE.Matrix4().multiplyMatrices(
      head.skeleton.boneInverses[index],
      head.bindMatrix
    )
  );
  bone.add(glasses);
};
