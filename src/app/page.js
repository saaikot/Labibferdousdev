import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import ProjectGrid from "@/components/ProjectGrid";
import { ArrowUpRight, Github, Linkedin, Mail, MoveUpRight } from "lucide-react";
import { profile, projects, process, skills } from "@/data/site";

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

export default function Home() {
  return (
    <main>
      <SiteNav />
      <Hero />

      <section className="intro section-wrap" id="about">
        <SectionLabel number="01 /" >A LITTLE ABOUT ME</SectionLabel>
        <div className="intro-copy">
          <p className="eyebrow">DEVELOPER · PROBLEM SOLVER · LIFELONG LEARNER</p>
          <h2>I turn ideas into <em>useful</em> digital experiences.</h2>
          <div className="intro-bottom">
            <p className="muted">I’m a developer focused on building clean, accessible and thoughtful web experiences. I enjoy connecting design, engineering and the small details that make products feel considered.</p>
            <a className="text-link" href="#contact">More about me <ArrowUpRight size={16}/></a>
          </div>
        </div>
      </section>

      <section className="work section-wrap" id="work">
        <div className="section-head">
          <SectionLabel number="02 /">SELECTED WORK</SectionLabel>
          <span className="tiny-note">A FEW THINGS I’VE BUILT</span>
        </div>
        <ProjectGrid projects={projects} />
      </section>

      <section className="process-section section-wrap" id="process">
        <SectionLabel number="03 /">HOW I APPROACH IT</SectionLabel>
        <h2 className="section-title">A simple process.<br/><span>Thoughtful outcomes.</span></h2>
        <div className="process-grid">
          {process.map((item) => (
            <article className="process-card" key={item.number}>
              <span className="mono">{item.number}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="process-line" />
            </article>
          ))}
        </div>
      </section>

      <section className="skills-section section-wrap" id="skills">
        <SectionLabel number="04 /">TOOLS & TECHNOLOGIES</SectionLabel>
        <div className="skills-layout">
          <h2 className="section-title">Curious by nature.<br/><span>Always building.</span></h2>
          <div className="skill-list">
            {skills.map((group) => (
              <div className="skill-row" key={group.label}>
                <span className="mono">{group.label}</span>
                <p>{group.items.join(" / ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <SectionLabel number="05 /">HAVE A PROJECT IN MIND?</SectionLabel>
        <p className="eyebrow">LET’S MAKE SOMETHING MEANINGFUL</p>
        <h2>Have a good one<br/>in <em>mind?</em></h2>
        <a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}<MoveUpRight size={22}/></a>
        <div className="contact-meta">
          <span className="mono">OPEN TO INTERNSHIPS & COLLABORATION</span>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a className="brand" href="#top">MLF<span>®</span></a>
        <span className="mono">DESIGNED & BUILT WITH INTENTION · © {new Date().getFullYear()}</span>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}