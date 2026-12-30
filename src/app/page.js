import SiteNav from "@/components/SiteNav";
import Hero from "@/components/Hero";
import AboutPortrait from "@/components/AboutPortrait";
import ProjectGrid from "@/components/ProjectGrid";
import ScrollReveal from "@/components/ScrollReveal";
import ScrollAtmosphere from "@/components/ScrollAtmosphere";
import { ArrowUpRight, Github, Linkedin, Mail, MoveUpRight } from "lucide-react";
import { profile, projects, process, skills } from "@/data/site";

function SectionLabel({ number, children }) {
  return <div className="section-label"><span>{number}</span><span>{children}</span></div>;
}

export default function Home() {
  return (
    <main>
      <ScrollAtmosphere />
      <SiteNav />
      <Hero />
      <div className="statement-band" aria-label="Design and development statement"><span>DESIGN WITH INTENTION</span><i>✳</i><span>BUILD WITH PRECISION</span><i>✳</i><span>MAKE IT MATTER</span></div>

      <ScrollReveal><section className="intro section-wrap" id="about">
        <SectionLabel number="01 /">A LITTLE ABOUT ME</SectionLabel>
        <div className="intro-layout">
          <div className="intro-copy">
            <p className="eyebrow">DEVELOPER · CREATIVE THINKER · LIFELONG LEARNER</p>
            <h2>I turn ideas<br/>into <em>digital things.</em></h2>
            <div className="intro-bottom">
              <p className="muted">I’m a developer who enjoys turning ideas into useful digital experiences. I care about thoughtful interfaces, clean code and the details that make a product feel alive. I’m always exploring new tools and finding better ways to build.</p>
              <a className="text-link" href="#contact">Let’s connect <ArrowUpRight size={16}/></a>
            </div>
          </div>
          <AboutPortrait />
        </div>
      </section></ScrollReveal>

      <ScrollReveal><section className="work section-wrap" id="work">
        <div className="section-head">
          <SectionLabel number="02 /">SELECTED PROJECTS</SectionLabel>
          <span className="tiny-note">A FEW THINGS I’VE BUILT</span>
        </div>
        <ProjectGrid projects={projects} />
      </section></ScrollReveal>

      <ScrollReveal><section className="process-section section-wrap" id="process">
        <SectionLabel number="03 /">HOW I APPROACH IT</SectionLabel>
        <h2 className="section-title">Good thinking.<br/><span>Better execution.</span></h2>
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
      </section></ScrollReveal>

      <ScrollReveal><section className="skills-section section-wrap" id="skills">
        <SectionLabel number="04 /">MY CREATIVE TOOLKIT</SectionLabel>
        <div className="skills-layout">
          <h2 className="section-title">Tools of<br/><span>the trade.</span></h2>
          <div className="skill-list">
            {skills.map((group) => (
              <div className="skill-row" key={group.label}>
                <span className="mono">{group.label}</span>
                <p>{group.items.join(" / ")}</p>
              </div>
            ))}
          </div>
        </div>
      </section></ScrollReveal>

      <ScrollReveal><section className="contact-section section-wrap" id="contact">
        <SectionLabel number="05 /">LET’S CREATE SOMETHING</SectionLabel>
        <p className="eyebrow">GOOD IDEAS START WITH A CONVERSATION</p>
        <h2>Have a good<br/><em>idea in mind?</em></h2>
        <a className="contact-link" href={`mailto:${profile.email}`}>{profile.email}<MoveUpRight size={22}/></a>
        <div className="contact-meta">
          <span className="mono">OPEN TO INTERNSHIPS & COLLABORATION</span>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a>
          </div>
        </div>
      </section></ScrollReveal>

      <footer className="footer">
        <a className="brand" href="#top">MLF<span>®</span></a>
        <span className="mono">A SMALL CORNER OF THE MULTIVERSE · © {new Date().getFullYear()}</span>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </footer>
    </main>
  );
}
