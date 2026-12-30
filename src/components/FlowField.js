 "use client";

import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

function makeField(count) {
  const positions = new Float32Array(count * 3);
  const seeds = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const u = Math.random() * Math.PI * 2;
    const v = Math.acos(2 * Math.random() - 1);
    const radius = 2.1 + Math.random() * 1.05;
    positions[i * 3] = radius * Math.sin(v) * Math.cos(u) * 1.65;
    positions[i * 3 + 1] = radius * Math.cos(v) * .9;
    positions[i * 3 + 2] = radius * Math.sin(v) * Math.sin(u) * .48;
    seeds[i] = Math.random() * Math.PI * 2;
  }
  return { positions, seeds };
}

export function FlowField({ reduced = false }) {
  const points = useRef();
  const { viewport } = useThree();
  const count = typeof window !== "undefined" && window.innerWidth < 700 ? 2400 : 6200;
  const { positions, seeds } = useMemo(() => makeField(count), [count]);
  const base = useMemo(() => positions.slice(), [positions]);
  const pointer = useRef(new THREE.Vector2());

  useFrame((state, delta) => {
    if (!points.current) return;
    pointer.current.x = THREE.MathUtils.lerp(pointer.current.x, state.pointer.x, .035);
    pointer.current.y = THREE.MathUtils.lerp(pointer.current.y, state.pointer.y, .035);
    const p = points.current.geometry.attributes.position;
    const time = reduced ? 0 : state.clock.elapsedTime * .18;
    for (let i = 0; i < count; i++) {
      const k = i * 3;
      const x = base[k], y = base[k + 1], z = base[k + 2];
      const wave = Math.sin(time + seeds[i] + x * .55) * .075;
      const curl = Math.cos(time * .8 + seeds[i] + y) * .07;
      const dx = x - pointer.current.x * 2.5;
      const dy = y - pointer.current.y * 1.8;
      const influence = Math.exp(-(dx * dx + dy * dy) * .32) * .16;
      p.array[k] = x + wave + dx * influence;
      p.array[k + 1] = y + curl + dy * influence;
      p.array[k + 2] = z + Math.sin(time + seeds[i]) * .06;
    }
    p.needsUpdate = true;
    points.current.rotation.y += delta * (reduced ? 0 : .025);
    points.current.rotation.x = THREE.MathUtils.lerp(points.current.rotation.x, pointer.current.y * .08, .02);
  });

  return (
    <points ref={points}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]}/>
      </bufferGeometry>
      <pointsMaterial color="#d7d7d7" size={.012} sizeAttenuation transparent opacity={.62} depthWrite={false} blending={THREE.AdditiveBlending}/>
    </points>
  );
}