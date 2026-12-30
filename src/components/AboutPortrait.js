"use client";

import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import { useInView } from "framer-motion";
import * as THREE from "three";

function ParticleImage({ active }) {
  const pointsRef = useRef(null);
  const texture = useTexture("/images/profile.png");

  const particleData = useMemo(() => {
    const image = texture.image;
    const sourceWidth = image.naturalWidth || image.width;
    const sourceHeight = image.naturalHeight || image.height;
    const sampleCanvas = document.createElement("canvas");
    const sampleWidth = 112;
    const sampleHeight = Math.max(1, Math.round(sampleWidth * sourceHeight / sourceWidth));
    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;
    const context = sampleCanvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0, sampleWidth, sampleHeight);
    const pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const step = 1;
    const target = [];
    const colors = [];
    const spread = [];
    const scale = 3.25 / Math.max(sampleWidth, sampleHeight);

    for (let y = 0; y < sampleHeight; y += step) {
      for (let x = 0; x < sampleWidth; x += step) {
        const index = (y * sampleWidth + x) * 4;
        const alpha = pixels[index + 3] / 255;
        const brightness = (pixels[index] + pixels[index + 1] + pixels[index + 2]) / 765;
        if (alpha < 0.12 || brightness < 0.035) continue;

        target.push((x - sampleWidth / 2) * scale, (sampleHeight / 2 - y) * scale, (Math.random() - 0.5) * 0.08);
        const tint = (x / sampleWidth) * 0.22;
        colors.push(
          Math.min(1, (pixels[index] / 255) * 0.78 + 0.16 + tint),
          Math.min(1, (pixels[index + 1] / 255) * 0.76 + 0.08),
          Math.min(1, (pixels[index + 2] / 255) * 0.8 + 0.2)
        );
        spread.push((Math.random() - 0.5) * 5.5, (Math.random() - 0.5) * 4.5, (Math.random() - 0.5) * 3.5);
      }
    }

    const targetArray = new Float32Array(target);
    const spreadArray = new Float32Array(spread);
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(spreadArray.slice(), 3));
    geometry.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
    return { geometry, targetArray, spreadArray };
  }, [texture]);

  const progress = useRef(0);
  useFrame((state, delta) => {
    if (!pointsRef.current) return;
    progress.current = THREE.MathUtils.damp(progress.current, active ? 1 : 0, 2.3, delta);
    const positions = pointsRef.current.geometry.attributes.position;
    const current = positions.array;
    const { targetArray, spreadArray } = particleData;
    for (let i = 0; i < current.length; i++) {
      current[i] = THREE.MathUtils.lerp(spreadArray[i], targetArray[i], progress.current);
    }
    positions.needsUpdate = true;
    pointsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.09;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.22) * 0.035;
  });

  return (
    <points ref={pointsRef} geometry={particleData.geometry}>
      <pointsMaterial vertexColors size={0.022} sizeAttenuation transparent opacity={0.92} depthWrite={false} blending={THREE.AdditiveBlending}/>
    </points>
  );
}

export default function AboutPortrait() {
  const hostRef = useRef(null);
  const visible = useInView(hostRef, { amount: 0.25 });
  return (
    <div className="about-portrait" ref={hostRef}>
      <div className="portrait-orbit portrait-orbit-one"/>
      <div className="portrait-orbit portrait-orbit-two"/>
      <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 6.2], fov: 42 }} gl={{ alpha: true, antialias: false }}>
        <Suspense fallback={null}><ParticleImage active={visible}/></Suspense>
      </Canvas>
      <span className="portrait-caption">A HUMAN, IN A UNIVERSE OF CODE</span>
    </div>
  );
}
