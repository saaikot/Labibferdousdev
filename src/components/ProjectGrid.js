 "use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";

export default function ProjectGrid({ projects }) {
  return <div className="project-grid">
    {projects.map((project, index) => (
      <motion.article className={`project-card ${index === 0 ? "project-featured" : ""}`} key={project.name} initial={{ opacity: 0, y: 35 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .65, delay: index * .08 }}>
        <a className={`project-visual visual-${project.visual}`} href={project.href || "#contact"} aria-label={`View ${project.name}`}>
          <div className="visual-grid"/>
          <span className="visual-code mono">{project.code}</span>
          <span className="visual-mark">{project.mark}</span>
          <span className="visual-caption mono">{project.category}</span>
          <span className="project-open"><ArrowUpRight size={19}/></span>
        </a>
        <div className="project-info">
          <div><h3>{project.name}</h3><p>{project.description}</p></div>
          <span className="mono project-year">{project.year}</span>
        </div>
        <div className="project-tags">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
      </motion.article>
    ))}
  </div>;
}