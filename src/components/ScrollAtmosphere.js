"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";

export default function ScrollAtmosphere() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 75, damping: 24, restDelta: 0.001 });
  const leftY = useTransform(progress, [0, 1], ["-12vh", "38vh"]);
  const rightY = useTransform(progress, [0, 1], ["22vh", "-34vh"]);
  const centerY = useTransform(progress, [0, 1], ["55vh", "-18vh"]);
  const leftRotate = useTransform(progress, [0, 1], [-18, 34]);
  const rightRotate = useTransform(progress, [0, 1], [22, -28]);
  const glowOpacity = useTransform(progress, [0, .12, .5, .88, 1], [.34, .7, .42, .72, .38]);
  const scale = useTransform(progress, [0, .5, 1], [.88, 1.18, .94]);
  const grainY = useTransform(progress, [0, 1], ["0vh", "-16vh"]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} />
      <div className="scroll-atmosphere" aria-hidden="true">
        <motion.div className="scroll-orb scroll-orb-left" style={{ y: leftY, rotate: leftRotate, scale, opacity: glowOpacity }} />
        <motion.div className="scroll-orb scroll-orb-right" style={{ y: rightY, rotate: rightRotate, opacity: glowOpacity }} />
        <motion.div className="scroll-orb scroll-orb-center" style={{ y: centerY, scale }} />
        <motion.div className="scroll-grain" style={{ y: grainY }} />
      </div>
    </>
  );
}
