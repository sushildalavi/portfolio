import * as THREE from "three";
import {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import { Body, createBody, stepBodies } from "./utils/spherePhysics";
import { loadEnvironment } from "./utils/environment";

const textureLoader = new THREE.TextureLoader();
const imageUrls = [
  "/images/cpp.webp",
  "/images/python.webp",
  "/images/go.webp",
  "/images/java.webp",
  "/images/typescript.webp",
  "/images/aws.webp",
  "/images/postgresql.webp",
  "/images/redis.webp",
  "/images/kafka.webp",
  "/images/docker.webp",
  "/images/fastapi.webp",
];
const textures = imageUrls.map((url) => textureLoader.load(url));

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = [...Array(30)].map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
  // Fixed once, so a re-render never moves a sphere or swaps its logo.
  material: Math.floor(Math.random() * imageUrls.length),
  position: [
    THREE.MathUtils.randFloatSpread(20),
    THREE.MathUtils.randFloatSpread(20) - 25,
    THREE.MathUtils.randFloatSpread(20) - 10,
  ] as [number, number, number],
}));

type SwarmProps = {
  materials: THREE.MeshStandardMaterial[];
  isActive: boolean;
};

function Swarm({ materials, isActive }: SwarmProps) {
  const meshes = useRef<(THREE.Mesh | null)[]>([]);
  const [world] = useState(() => ({
    bodies: spheres.map((sphere): Body =>
      createBody(sphere.scale, sphere.position)
    ),
    pointer: new THREE.Vector3(),
    previous: new THREE.Vector3(),
    target: new THREE.Vector3(),
    velocity: new THREE.Vector3(),
  }));

  useFrame(({ pointer, viewport }, delta) => {
    if (!isActive) return;
    // A long gap between frames must not launch the spheres across the scene.
    const step = Math.min(delta, 1 / 30);
    const { bodies, previous, target, velocity } = world;

    previous.copy(world.pointer);
    target.set(
      (pointer.x * viewport.width) / 2,
      (pointer.y * viewport.height) / 2,
      0
    );
    world.pointer.lerp(target, 0.2);
    velocity.subVectors(world.pointer, previous).divideScalar(step || 1);

    stepBodies(bodies, world.pointer, velocity, step);

    bodies.forEach((body, i) => {
      const mesh = meshes.current[i];
      if (!mesh) return;
      mesh.position.copy(body.position);
      mesh.quaternion.copy(body.rotation);
    });
  });

  return (
    <>
      {spheres.map((sphere, i) => (
        <mesh
          key={i}
          ref={(mesh) => {
            meshes.current[i] = mesh;
          }}
          // Spheres start below the view; draw them anyway so warm-up covers them.
          frustumCulled={false}
          position={sphere.position}
          rotation={[0.3, 1, 1]}
          scale={sphere.scale}
          geometry={sphereGeometry}
          material={materials[sphere.material]}
        />
      ))}
    </>
  );
}

/** Frames drawn at start-up so shaders and textures are ready before first view. */
const WARM_UP_FRAMES = 40;

/**
 * Applies the shared lighting, then compiles the shaders in the background so
 * the first frame does not have to wait for them.
 */
function Prepare({ onDone }: { onDone: () => void }) {
  const { gl, scene, camera } = useThree();

  useEffect(() => {
    let cancelled = false;
    // Asking for compile logs makes the browser wait for each shader.
    gl.debug.checkShaderErrors = import.meta.env.DEV;
    loadEnvironment()
      .then(async (texture) => {
        if (cancelled) return;
        scene.environment = texture;
        scene.environmentIntensity = 0.5;
        scene.environmentRotation.set(0, 4, 2);
        await gl.compileAsync(scene, camera);
      })
      // Draw the spheres even if the lighting image could not be loaded.
      .catch((error) => console.error(error))
      .finally(() => {
        if (!cancelled) onDone();
      });
    return () => {
      cancelled = true;
    };
  }, [gl, scene, camera, onDone]);

  return null;
}

/** Reports once the first frames have been drawn. */
function WarmUp({ onDone }: { onDone: () => void }) {
  const frames = useRef(0);
  useFrame(() => {
    frames.current += 1;
    if (frames.current === WARM_UP_FRAMES) onDone();
  });
  return null;
}

// Memoised: re-rendering the composer rebuilds its passes and stalls a frame.
const Effects = memo(function Effects() {
  return (
    <EffectComposer enableNormalPass={false} multisampling={2}>
      <N8AO
        color="#0f002c"
        aoRadius={2}
        intensity={1.15}
        quality="performance"
        halfRes
      />
    </EffectComposer>
  );
});

const TechStack = () => {
  const section = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);
  const [isCompiled, setIsCompiled] = useState(false);
  const [isWarm, setIsWarm] = useState(false);
  const onCompiled = useCallback(() => setIsCompiled(true), []);

  useEffect(() => {
    // Starts a little early so the spheres have gathered on arrival.
    const observer = new IntersectionObserver(
      ([entry]) => setIsNear(entry.isIntersecting),
      { rootMargin: "40% 0px" }
    );
    observer.observe(section.current!);
    return () => observer.disconnect();
  }, []);
  const materials = useMemo(() => {
    return textures.map(
      (texture) =>
        new THREE.MeshStandardMaterial({
          map: texture,
          emissive: "#ffffff",
          emissiveMap: texture,
          emissiveIntensity: 0.3,
          metalness: 0.5,
          roughness: 1,
        })
    );
  }, []);

  return (
    <div className="techstack" ref={section}>
      <h2> My Techstack</h2>

      <Canvas
        dpr={[1, 1.5]}
        // Nothing is drawn until the shaders are ready.
        frameloop={isCompiled && (isNear || !isWarm) ? "always" : "never"}
        // Scrolling moves the canvas but never resizes it.
        resize={{ scroll: false, offsetSize: true }}
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Swarm materials={materials} isActive={isNear} />
        <Effects />
        <Prepare onDone={onCompiled} />
        <WarmUp onDone={() => setIsWarm(true)} />
      </Canvas>
    </div>
  );
};

export default TechStack;
