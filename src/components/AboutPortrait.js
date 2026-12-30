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
    const canvas = document.createElement("canvas");
    const sampleWidth = 216;
    const sampleHeight = Math.max(1, Math.round(sampleWidth * sourceHeight / sourceWidth));
    canvas.width = sampleWidth;
    canvas.height = sampleHeight;

    const context = canvas.getContext("2d", { willReadFrequently: true });
    context.drawImage(image, 0, 0, sampleWidth, sampleHeight);
    const pixels = context.getImageData(0, 0, sampleWidth, sampleHeight).data;
    const cornerSamples = [
      0,
      (sampleWidth - 1) * 4,
      ((sampleHeight - 1) * sampleWidth) * 4,
      (sampleHeight * sampleWidth - 1) * 4,
    ];
    const background = [0, 1, 2].map((channel) =>
      cornerSamples.reduce((sum, offset) => sum + pixels[offset + channel] / 255, 0) / cornerSamples.length
    );

    const target = [];
    const colors = [];
    const spread = [];
    const scale = 4.25 / Math.max(sampleWidth, sampleHeight);

    for (let y = 0; y < sampleHeight; y++) {
      for (let x = 0; x < sampleWidth; x++) {
        const index = (y * sampleWidth + x) * 4;
        const alpha = pixels[index + 3] / 255;
        if (alpha < 0.1) continue;

        const r = pixels[index] / 255;
        const g = pixels[index + 1] / 255;
        const b = pixels[index + 2] / 255;
        const backgroundDistance = Math.sqrt(
          (r - background[0]) ** 2 + (g - background[1]) ** 2 + (b - background[2]) ** 2
        );

        // Discard a flat, opaque studio backdrop while retaining transparent-image edges.
        if (alpha > 0.98 && backgroundDistance < 0.105) continue;

        const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        const contrast = THREE.MathUtils.clamp((luminance - 0.38) * 1.55 + 0.48, 0.12, 1);
        target.push(
          (x - sampleWidth / 2) * scale,
          (sampleHeight / 2 - y) * scale,
          (Math.random() - 0.5) * 0.025
        );

        // Darken highlights and preserve enough source hue for facial and clothing detail.
        colors.push(
          THREE.MathUtils.clamp(r * contrast * 0.72 + 0.025, 0.025, 0.88),
          THREE.MathUtils.clamp(g * contrast * 0.72 + 0.025, 0.025, 0.88),
          THREE.MathUtils.clamp(b * contrast * 0.78 + 0.04, 0.04, 0.92)
        );

        spread.push(
          (Math.random() - 0.5) * 5.6,
          (Math.random() - 0.5) * 5.1,
          (Math.random() - 0.5) * 3.4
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
    pointsRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.22) * 0.035;
    pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.16) * 0.018;
  });

  return (
    <points ref={pointsRef} geometry={particleData.geometry}>
      <pointsMaterial
        vertexColors
        size={0.043}
        sizeAttenuation
        transparent
        opacity={1}
        alphaTest={0.02}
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
    <div className="about-portrait" ref={hostRef} role="img" aria-label="A high-contrast particle portrait of Labib that assembles as the About section enters view">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 5.7], fov: 42 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Suspense fallback={null}>
          <ParticleImage active={visible} />
        </Suspense>
      </Canvas>
    </div>
  );
}
