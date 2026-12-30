 "use client";

import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Contact", "#contact"]
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  return (
    <motion.header className="site-nav" initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }}>
      <a className="brand" href="#top" onClick={() => setOpen(false)}>MLF<span>®</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={14}/></a>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      <AnimatePresence>
        {open && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16}/></a>)}
        </motion.nav>}
      </AnimatePresence>
    </motion.header>
  );
}