import * as THREE from "three";
import { RoundedBoxGeometry } from "three-stdlib";

const WIDTH = 4.8;

/** An apple with a bite out of it, for the back of the lid. */
const logoTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#ffffff";
  c.beginPath();
  c.moveTo(128, 82);
  c.bezierCurveTo(150, 62, 208, 62, 214, 112);
  c.bezierCurveTo(220, 168, 178, 232, 152, 226);
  c.bezierCurveTo(138, 222, 118, 222, 104, 226);
  c.bezierCurveTo(78, 232, 36, 168, 42, 112);
  c.bezierCurveTo(48, 62, 106, 62, 128, 82);
  c.fill();
  c.beginPath();
  c.ellipse(145, 44, 30, 15, -Math.PI / 4, 0, Math.PI * 2);
  c.fill();
  c.globalCompositeOperation = "destination-out";
  c.beginPath();
  c.arc(228, 128, 34, 0, Math.PI * 2);
  c.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

/** A code editor, drawn as coloured bars. */
const editorTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 272;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#140406";
  c.fillRect(0, 0, 512, 272);
  c.fillStyle = "#2a080c";
  c.fillRect(0, 0, 96, 272);
  const colors = ["#ff3b47", "#f2f2ee", "#ff8a92", "#8d9096"];
  for (let line = 0; line < 13; line++) {
    const y = 18 + line * 19;
    c.fillStyle = "#6b5558";
    c.fillRect(14, y, 34 + ((line * 17) % 40), 6);
    let x = 114 + [0, 1, 2, 2, 1][line % 5] * 24;
    for (let word = 0; word < 2 + ((line * 7) % 3); word++) {
      const width = 30 + ((line * 31 + word * 47) % 70);
      c.fillStyle = colors[(line + word * 3) % colors.length];
      c.fillRect(x, y, width, 7);
      x += width + 12;
    }
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
};

const buildMacBook = () => {
  const macbook = new THREE.Group();
  macbook.name = "macbook";
  const aluminium = new THREE.MeshStandardMaterial({
    color: "#8d9096",
    metalness: 0.75,
    roughness: 0.38,
  });

  // Base: tilted to match the slope of the model's animated keys.
  const base = new THREE.Group();
  base.position.set(0, 9.17, 3.6);
  base.rotation.x = -0.064;
  base.add(
    new THREE.Mesh(new RoundedBoxGeometry(WIDTH, 0.22, 2.9, 3, 0.08), aluminium)
  );
  const trackpad = new THREE.Mesh(
    new THREE.PlaneGeometry(1.7, 0.46),
    new THREE.MeshStandardMaterial({
      color: "#6f7278",
      metalness: 0.6,
      roughness: 0.25,
    })
  );
  trackpad.rotation.x = -Math.PI / 2;
  trackpad.position.set(0, 0.112, -1.13);
  base.add(trackpad);
  macbook.add(base);

  // Lid: hidden until the camera pulls back, so it never covers the shirt.
  const lid = new THREE.Group();
  lid.name = "macbookLid";
  lid.position.set(0, 9.35, 5.02);
  lid.rotation.x = 0.26;
  const shell = aluminium.clone();
  const display = new THREE.MeshBasicMaterial({ color: "#3a0509" });
  const logo = new THREE.MeshBasicMaterial({
    map: logoTexture(),
    alphaTest: 0.05,
  });
  const panel = new THREE.Mesh(
    new RoundedBoxGeometry(WIDTH, 2.3, 0.09, 3, 0.04),
    shell
  );
  panel.position.y = 1.15;
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(WIDTH - 0.24, 2.06),
    display
  );
  screen.position.set(0, 1.18, -0.048);
  screen.rotation.y = Math.PI;
  const badge = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.72), logo);
  badge.position.set(0, 1.2, 0.049);
  lid.add(panel, screen, badge);

  const materials = [shell, display, logo];
  materials.forEach((material) => {
    material.transparent = true;
    material.opacity = 0;
  });
  lid.userData.materials = materials;
  lid.visible = false;
  macbook.add(lid);
  return macbook;
};

export const findMonitorFrame = (character: THREE.Object3D) =>
  character
    .getObjectByName("Plane004")
    ?.children.find(
      (part) =>
        ((part as THREE.Mesh).material as THREE.Material).name ===
        "Material.027"
    ) as THREE.Mesh<THREE.BufferGeometry, THREE.MeshStandardMaterial>;

/**
 * Swaps the desktop keyboard for a MacBook and moves the monitor beside it. The
 * keys are kept because the typing animation presses them.
 */
export const setupDesk = (character: THREE.Object3D) => {
  const keyboard = character.getObjectByName("Keyboard") as THREE.Mesh;
  if (keyboard) {
    (keyboard.material as THREE.Material).visible = false;
    const keycap = new THREE.MeshStandardMaterial({
      color: "#101013",
      roughness: 0.55,
    });
    keyboard.children.forEach((key) => {
      if (key instanceof THREE.Mesh) key.material = keycap;
    });
  }

  // The monitor and the glow from its screen move together, angled toward him.
  for (const name of ["Plane004", "screenlight"]) {
    const part = character.getObjectByName(name);
    if (!part) continue;
    part.position.set(3.7, 9.04, 3.5);
    part.rotation.y = 1.15;
    part.scale.setScalar(0.82);
  }

  const macbook = buildMacBook();
  const glow = character.getObjectByName("screenlight") as THREE.Mesh;
  (glow.material as THREE.MeshStandardMaterial).emissive.set("#ff4d58");

  // The frame of the monitor, which slides into place as the page scrolls.
  const frame = findMonitorFrame(character);
  if (frame) {
    frame.material.color.set("#1c1c20");
    const material = new THREE.MeshBasicMaterial({
      map: editorTexture(),
      transparent: true,
      opacity: 0,
    });
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(5.3, 2.83), material);
    screen.position.set(0, 2.675, -0.23);
    screen.rotation.y = Math.PI;
    frame.add(screen);
    // Fades in with the laptop lid.
    macbook.getObjectByName("macbookLid")!.userData.materials.push(material);
  }
  character.add(macbook);
};
