import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Check, ExternalLink, Layers3, X } from "lucide-react";

const portfolio = {
  name: "MD Haisam Hoque",
  role: "Web Developer · App Developer · Security Enthusiast",
  location: "Dhaka, Bangladesh",
  intro: "I blend creativity with technical skill to build websites, Flutter apps and secure digital spaces. Let's bring your ideas to life — safely and smartly.",
  about: "A developer focused on creating useful digital experiences, from polished front-ends to reliable back-end systems. I work across web development, mobile applications, databases and cybersecurity.",
  services: ["Web Design & Development", "Mobile App Development", "WordPress & E-commerce", "Web Security", "Database Management", "Technical Support"],
  skills: ["HTML", "CSS", "JavaScript", "C++", "Python", "PHP", "Dart", "React", "Flutter", "WordPress", "SQL", "MongoDB", "Kali Linux"],
  projects: [
    { name: "SQL Doppler", type: "Python · Security Tool", desc: "A SQL injection detection tool built for Kali Linux." },
    { name: "Attendance Management System", type: "JavaFX · Desktop", desc: "A desktop application for student attendance tracking." },
    { name: "S Te Satero", type: "React · Website", desc: "A restaurant website and digital experience." },
    { name: "MDHH Shop", type: "PHP · E-commerce", desc: "An online shop with product, cart and checkout features." },
  ],
  email: "mdhh.info@gmail.com",
  github: "github.com/haisam10",
  fiverr: "fiverr.com/md_haisam_hoque",
};

const designs = [
  { id: "brutal", number: "01", name: "Neo-Brutalist", mood: "Bold · Raw · High contrast", description: "Oversized typography, hard borders, punchy red accents and offset shadows.", tags: ["Expressive type", "Hard edges", "Red / cream"] },
  { id: "swiss", number: "02", name: "Swiss Minimal", mood: "Clean · Precise · Quiet", description: "A calm grid, generous whitespace, restrained colour and carefully aligned content.", tags: ["Grid system", "Whitespace", "Editorial clarity"] },
  { id: "editorial", number: "03", name: "Creative Editorial", mood: "Artful · Personal · Magazine", description: "A magazine-inspired portfolio with elegant typography and warm paper tones.", tags: ["Serif type", "Warm palette", "Story-led"] },
  { id: "midnight", number: "04", name: "Midnight Glass", mood: "Premium · Dark · Atmospheric", description: "Deep navy surfaces, soft gradients, translucent panels and luminous accents.", tags: ["Dark UI", "Glass panels", "Soft glow"] },
  { id: "bento", number: "05", name: "Future Bento", mood: "Modular · Modern · Tech-forward", description: "A modular bento grid that makes skills, work and contact information easy to scan.", tags: ["Bento grid", "Modular cards", "Tech aesthetic"] },
];

function PortfolioDesign({ variant, compact = false }: { variant: string; compact?: boolean }) {
  return (
    <div className={`showcase-page showcase-${variant} ${compact ? "showcase-compact" : ""}`}>
      <header className="showcase-nav">
        <a className="showcase-logo" href="#showcase-top">H<span>.</span></a>
        <nav><a href="#showcase-about">About</a><a href="#showcase-services">Services</a><a href="#showcase-work">Work</a></nav>
        <a className="showcase-nav-cta" href={`mailto:${portfolio.email}`}>Let's talk <ArrowUpRight size={14}/></a>
      </header>
      <section className="showcase-hero" id="showcase-top">
        <div className="showcase-kicker"><span className="showcase-dot"/> {portfolio.location} <span>—</span> Available for freelance</div>
        <p className="showcase-overline">PORTFOLIO / 2026</p>
        <h1>{variant === "editorial" ? <>The work of<br/><em>Haisam Hoque.</em></> : <>Hello, I'm<br/><span>{portfolio.name}.</span></>}</h1>
        <p className="showcase-role">{portfolio.role}</p>
        <p className="showcase-intro">{portfolio.intro}</p>
        <div className="showcase-actions"><a href={`mailto:${portfolio.email}`}>Get in touch <ArrowUpRight size={15}/></a><a href="https://github.com/haisam10" target="_blank" rel="noreferrer">View GitHub <ExternalLink size={13}/></a></div>
        <div className="showcase-hero-stamp"><span>MH</span><small>DESIGN<br/>DEVELOP<br/>SECURE</small></div>
      </section>
      <section className="showcase-about" id="showcase-about">
        <div><p className="showcase-overline">01 / ABOUT</p><h2>A little about<br/>what I do.</h2></div>
        <p>{portfolio.about}</p>
      </section>
      <section className="showcase-services" id="showcase-services">
        <p className="showcase-overline">02 / WHAT I DO</p><h2>Services & expertise</h2>
        <div className="showcase-chip-list">{portfolio.services.map((service) => <span key={service}>{service}</span>)}</div>
        <div className="showcase-skills"><p className="showcase-overline">TOOLS I WORK WITH</p>{portfolio.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
      </section>
      <section className="showcase-work" id="showcase-work">
        <div className="showcase-work-heading"><div><p className="showcase-overline">03 / SELECTED WORK</p><h2>Things I've built.</h2></div><span>2023 — 2026</span></div>
        <div className="showcase-projects">{portfolio.projects.map((project, index) => <article key={project.name}><small>0{index + 1}</small><div><h3>{project.name}</h3><p>{project.desc}</p><span>{project.type}</span></div><ArrowUpRight size={18}/></article>)}</div>
      </section>
      <footer className="showcase-footer"><div><p className="showcase-overline">HAVE A PROJECT IN MIND?</p><h2>Let's make it<br/>work beautifully.</h2></div><a href={`mailto:${portfolio.email}`}>{portfolio.email} <ArrowUpRight size={16}/></a><small>© 2026 {portfolio.name} · {portfolio.location}</small></footer>
    </div>
  );
}

export default function DesignShowcase() {
  const [selected, setSelected] = useState<string | null>(null);
  const active = designs.find((design) => design.id === selected);

  return (
    <main className="design-showcase min-h-screen">
      <div className="showcase-index-head">
        <a href="/freelancer/" className="showcase-back"><ArrowLeft size={16}/> Back to portfolio</a>
        <p className="showcase-index-eyebrow"><Layers3 size={15}/> PORTFOLIO DESIGN LAB / 2026</p>
        <h1>One story.<br/><span>Five visual directions.</span></h1>
        <p className="showcase-index-copy">The same portfolio content, explored through five distinct website design systems. Choose a direction to open its full-page preview.</p>
        <div className="showcase-index-meta"><span>05 CONCEPTS</span><span>01 CONTENT SYSTEM</span><span>RESPONSIVE PREVIEWS</span></div>
      </div>

      <section className="showcase-grid" aria-label="Five portfolio design concepts">
        {designs.map((design) => (
          <article className="showcase-card" key={design.id}>
            <div className="showcase-card-top"><span>{design.number} / 05</span><span>DESIGN CONCEPT</span></div>
            <button className="showcase-preview-button" onClick={() => setSelected(design.id)} aria-label={`Open ${design.name} preview`}>
              <PortfolioDesign variant={design.id} compact />
              <span className="showcase-preview-overlay">Open full preview <ArrowUpRight size={17}/></span>
            </button>
            <div className="showcase-card-info"><div><h2>{design.name}</h2><p>{design.mood}</p></div><button onClick={() => setSelected(design.id)} className="showcase-open-button">Explore <ArrowUpRight size={15}/></button></div>
            <p className="showcase-card-desc">{design.description}</p>
            <div className="showcase-card-tags">{design.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>
        ))}
      </section>
      <div className="showcase-index-foot"><span>MD HAISAM HOQUE / DESIGN EXPLORATION</span><span>ONE CONTENT SYSTEM · FIVE DESIGN DIRECTIONS</span></div>

      {active && (
        <div className="showcase-modal" role="dialog" aria-modal="true" aria-label={`${active.name} full page preview`}>
          <div className="showcase-modal-bar"><button onClick={() => setSelected(null)}><X size={17}/> Close preview</button><span>{active.number} / {active.name}</span><a href={`mailto:${portfolio.email}`}>Contact <ArrowUpRight size={14}/></a></div>
          <div className="showcase-modal-scroll"><PortfolioDesign variant={active.id}/></div>
        </div>
      )}
    </main>
  );
}
