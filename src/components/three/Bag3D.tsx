"use client";

import { Canvas } from "@react-three/fiber";
import { ContactShadows, Float, OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useState } from "react";
import * as THREE from "three";

type Props = { color: string; printed?: boolean; label?: string; logo?: string | null };

function isLight(hex: string) {
  const n = parseInt(hex.replace("#", ""), 16);
  return 0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 170;
}

function drawFace(color: string, printed: boolean, label: string, logo?: HTMLImageElement) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 666;
  const g = canvas.getContext("2d")!;
  g.fillStyle = color;
  g.fillRect(0, 0, canvas.width, canvas.height);
  const shade = g.createLinearGradient(0, 0, canvas.width, canvas.height);
  shade.addColorStop(0, "rgba(255,255,255,0.28)");
  shade.addColorStop(0.5, "rgba(255,255,255,0)");
  shade.addColorStop(1, "rgba(0,0,0,0.18)");
  g.fillStyle = shade;
  g.fillRect(0, 0, canvas.width, canvas.height);

  const ink = isLight(color) ? "#0b3d63" : "#ffffff";
  if (logo) {
    const max = 300;
    const scale = Math.min(max / logo.width, max / logo.height);
    const w = logo.width * scale;
    const h = logo.height * scale;
    g.drawImage(logo, (canvas.width - w) / 2, (canvas.height - h) / 2 + 30, w, h);
  } else if (printed) {
    g.strokeStyle = ink;
    g.lineWidth = 10;
    g.beginPath();
    g.arc(256, 300, 46, 0, Math.PI * 2);
    g.stroke();
    g.beginPath();
    g.moveTo(232, 300);
    g.lineTo(250, 318);
    g.lineTo(282, 282);
    g.stroke();
    g.fillStyle = ink;
    g.textAlign = "center";
    g.font = "800 64px sans-serif";
    g.fillText(label.slice(0, 10).toUpperCase(), 256, 420);
    g.font = "600 22px sans-serif";
    g.fillText("P A C K A G I N G", 256, 462);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function Pouch({ color, printed = false, label = "EXPO", logo }: Props) {
  const [logoImg, setLogoImg] = useState<HTMLImageElement>();

  useEffect(() => {
    if (!logo) return setLogoImg(undefined);
    const img = new Image();
    img.onload = () => setLogoImg(img);
    img.src = logo;
  }, [logo]);

  // A segmented box squashed to zero thickness at the edges reads as a sealed, filled pouch.
  const geometry = useMemo(() => {
    const g = new THREE.BoxGeometry(2, 2.6, 0.55, 48, 60, 4);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const nx = pos.getX(i) / 1;
      const ny = pos.getY(i) / 1.3;
      const f = Math.sqrt(Math.max(0, 1 - nx ** 8)) * Math.sqrt(Math.max(0, 1 - ny ** 10));
      pos.setZ(i, pos.getZ(i) * f);
    }
    g.computeVertexNormals();
    return g;
  }, []);

  const texture = useMemo(() => drawFace(color, printed || !!logo, label, logoImg), [color, printed, label, logo, logoImg]);
  useEffect(() => () => texture.dispose(), [texture]);

  const materials = useMemo(() => {
    const side = new THREE.MeshPhysicalMaterial({ color, roughness: 0.35, clearcoat: 1, clearcoatRoughness: 0.25 });
    const front = new THREE.MeshPhysicalMaterial({ map: texture, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.2 });
    return [side, side, side, side, front, side];
  }, [color, texture]);

  const zipper = useMemo(() => new THREE.Color(color).multiplyScalar(0.6), [color]);

  return (
    <group>
      <mesh geometry={geometry} material={materials} castShadow />
      <mesh position={[0, 1.02, 0.02]}>
        <boxGeometry args={[1.86, 0.06, 0.12]} />
        <meshStandardMaterial color={zipper} roughness={0.5} />
      </mesh>
    </group>
  );
}

export function Bag3D(props: Props) {
  return (
    <Canvas dpr={[1, 2]} camera={{ position: [0, 0, 5.4], fov: 40 }} gl={{ alpha: true, antialias: true }} aria-label="Interactive 3D pouch - drag to rotate">
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.6} />
      <directionalLight position={[-4, -2, -3]} intensity={0.6} color="#7dd3fc" />
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.6}>
        <Pouch {...props} />
      </Float>
      <ContactShadows position={[0, -1.75, 0]} opacity={0.35} scale={6} blur={2.6} far={3} />
      <OrbitControls enablePan={false} enableZoom={false} minPolarAngle={Math.PI / 3} maxPolarAngle={Math.PI / 1.6} />
    </Canvas>
  );
}
