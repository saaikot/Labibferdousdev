 "use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { FlowField } from "./FlowField";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function Hero() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero" id="top">
      <div className="hero-topline">
        <span className="mono"><i className="status-dot"/> INDEPENDENT DEVELOPER</span>
        <span className="mono">DHAKA, BANGLADESH · {new Date().getFullYear()}</span>
      </div>
      <div className="hero-canvas" aria-hidden="true">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 8], fov: 42 }} gl={{ alpha: true, antialias: false }}>
          <Suspense fallback={null}><FlowField reduced={reduceMotion}/></Suspense>
        </Canvas>
      </div>
      <div className="hero-content">
        <motion.p className="eyebrow" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>CREATIVE DEVELOPMENT / 001</motion.p>
        <motion.h1 initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .9, ease: [.22, 1, .36, 1] }}>
          DIGITAL<br/><span>EXPERIENCES.</span>
        </motion.h1>
        <motion.div className="hero-bottom" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .8 }}>
          <p>Building thoughtful interfaces<br/>with code, curiosity and craft.</p>
          <a className="round-link" href="#work" aria-label="Explore selected work"><ArrowDown size={20}/></a>
          <a className="hero-work-link" href="#work">EXPLORE SELECTED WORK <ArrowUpRight size={15}/></a>
        </motion.div>
      </div>
      <div className="hero-index mono"><span>01 — 05</span><span>MOVE YOUR CURSOR TO DISTURB THE FIELD</span></div>
    </section>
  );
}