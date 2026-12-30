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
    const sampleWidth = 144;
    const sampleHeight = Math.max(1, Math.round(sampleWidth * sourceHeight / sourceWidth));
    sampleCanvas.width = sampleWidth;
    sampleCanvas.height = sampleHeight;

    const context = sampleCanvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0, sampleWidth, sampleHeight);
    const pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const target = [];
    const colors = [];
    const spread = [];
    const scale = 3.55 / Math.max(sampleWidth, sampleHeight);

    for (let y = 0; y < sampleHeight; y++) {
      for (let x = 0; x < sampleWidth; x++) {
        const index = (y * sampleWidth + x) * 4;
        const alpha = pixels[index + 3] / 255;
        if (alpha < 0.08) continue;

        const r = pixels[index] / 255;
        const g = pixels[index + 1] / 255;
        const b = pixels[index + 2] / 255;
        const brightness = (r + g + b) / 3;

        target.push(
          (x - sampleWidth / 2) * scale,
          (sampleHeight / 2 - y) * scale,
          (Math.random() - 0.5) * 0.045
        );

        // Preserve the source portrait's tonal information while adding a restrained editorial tint.
        const lift = 0.12 + brightness * 0.24;
        colors.push(
          THREE.MathUtils.clamp(r * 0.9 + lift * 0.1, 0.08, 1),
          THREE.MathUtils.clamp(g * 0.88 + lift * 0.12, 0.08, 1),
          THREE.MathUtils.clamp(b * 0.92 + lift * 0.16, 0.1, 1)
        );

        spread.push(
          (Math.random() - 0.5) * 5.2,
          (Math.random() - 0.5) * 4.8,
          (Math.random() - 0.5) * 3.2
        );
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

    progress.current = THREE.MathUtils.damp(progress.current, active ? 1 : 0, 2.1, delta);
    const positions = pointsRef.current.geometry.attributes.position;
    const current = positions.array;
    const { targetArray, spreadArray } = particleData;

    for (let i = 0; i < current.length; i++) {
      current[i] = THREE.MathUtils.lerp(spreadArray[i], targetArray[i], progress.current);
    }

    positions.needsUpdate = true;
    pointsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.28) * 0.055;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.025;
  });

  return (
    <points ref={pointsRef} geometry={particleData.geometry}>
      <pointsMaterial
        vertexColors
        size={0.026}
        sizeAttenuation
        transparent
        opacity={1}
        depthWrite={false}
        blending={THREE.NormalBlending}
      />
    </points>
  );
}

export default function AboutPortrait() {
  const hostRef = useRef(null);
  const visible = useInView(hostRef, { amount: 0.2, once: false });

  return (
    <div className="about-portrait" ref={hostRef} role="img" aria-label="A particle portrait of Labib that assembles as the About section enters view">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6.1], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ParticleImage active={visible} />
        </Suspense>
      </Canvas>
    </div>
  );
}
