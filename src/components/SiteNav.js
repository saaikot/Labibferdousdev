 "use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight, Sun, Moon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  ["About", "#about"],
  ["Work", "#work"],
  ["Process", "#process"],
  ["Contact", "#contact"]
];

export default function SiteNav() {
  const [open, setOpen] = useState(false);
  const [theme, setTheme] = useState("light");

  useEffect(() => {
    const savedTheme = window.localStorage.getItem("portfolio-theme");
    if (savedTheme === "dark" || savedTheme === "light") setTheme(savedTheme);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);
  return (
    <motion.header className="site-nav" initial={{ y: -18, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: .7, ease: [.22, 1, .36, 1] }}>
      <a className="brand" href="#top" onClick={() => setOpen(false)}>MLF<span>®</span></a>
      <nav className="desktop-nav" aria-label="Main navigation">
        {links.map(([label, href]) => <a key={label} href={href}>{label}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="theme-toggle" type="button" onClick={() => setTheme(theme === "light" ? "dark" : "light")} aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`} aria-pressed={theme === "dark"}>
          {theme === "light" ? <Moon size={16}/> : <Sun size={16}/>}
          <span>{theme === "light" ? "DARK" : "LIGHT"}</span>
        </button>
        <a className="nav-cta" href="#contact">Let’s talk <ArrowUpRight size={14}/></a>
      </div>
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"}>{open ? <X/> : <Menu/>}</button>
      <AnimatePresence>
        {open && <motion.nav className="mobile-menu" initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: .2 }}>
          {links.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}<ArrowUpRight size={16}/></a>)}
        </motion.nav>}
      </AnimatePresence>
    </motion.header>
  );
}