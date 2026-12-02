import { useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Monitor, Smartphone, Globe2 } from "lucide-react";
import Reveal, { SectionTag } from "./Reveal";

const eras = [
  {
    year: "2004",
    name: "The early web",
    label: "TABLES · FIXED WIDTH · GIFS",
    description: "A snapshot of the early personal web: compact fixed-width pages, dense navigation, image buttons, visible borders and simple two-column layouts.",
    features: ["Table-based page structure", "Fixed-width layouts", "Image buttons & GIF details", "Dense navigation and link lists"],
    palette: ["#e8e0c9", "#173d69", "#8c2d20"],
    style: "classic",
  },
  {
    year: "2010",
    name: "Web 2.0 grows up",
    label: "GRADIENTS · BLOGS · EARLY MOBILE",
    description: "Websites became more polished and content-driven, with glossy gradients, rounded corners, sidebars and the first wave of mobile-friendly layouts.",
    features: ["Glossy gradients & soft shadows", "Two-column blog layouts", "Rounded buttons and icons", "Early responsive techniques"],
    palette: ["#edf1f5", "#28618c", "#e28b36"],
    style: "web2",
  },
  {
    year: "2015",
    name: "Flat & material",
    label: "CARDS · FLAT UI · RESPONSIVE",
    description: "Flat and Material Design brought clearer hierarchy, bold colour, card-based interfaces and responsive grids to everyday websites.",
    features: ["Flat & Material-inspired UI", "Card-based content blocks", "Responsive grid systems", "Clear typography hierarchy"],
    palette: ["#f4f5f7", "#263b58", "#e64a45"],
    style: "flat",
  },
  {
    year: "2020",
    name: "Minimal & immersive",
    label: "MINIMALISM · DARK MODE · MOTION",
    description: "Minimal layouts, generous whitespace, dark mode, subtle motion and richer visual storytelling became common across digital products.",
    features: ["Minimalist compositions", "Dark and light themes", "Micro-interactions & motion", "Large type and visual storytelling"],
    palette: ["#151a24", "#d9e2f1", "#a6c8ff"],
    style: "modern",
  },
  {
    year: "2026",
    name: "Intelligent experiences",
    label: "AI · BENTO · ACCESSIBILITY",
    description: "Today's interfaces increasingly combine AI-assisted features, modular bento layouts, expressive motion and adaptive, accessible experiences.",
    features: ["AI-assisted product experiences", "Bento and modular layouts", "Personalised, adaptive interfaces", "Accessibility & performance by design"],
    palette: ["#101827", "#d8e6ff", "#b7f397"],
    style: "future",
  },
];

function MiniBrowser({ era }: { era: (typeof eras)[number] }) {
  return (
    <div className={`evo-browser evo-${era.style}`} style={{ "--evo-paper": era.palette[0], "--evo-primary": era.palette[1], "--evo-accent": era.palette[2] } as CSSProperties}>
      <div className="evo-browserbar">
        <span /><span /><span />
        <div>www.haisam-portfolio.com</div>
      </div>
      {era.style === "classic" && (
        <div className="evo-page evo-classic-page">
          <div className="evo-classic-head">HAISAM'S WEB PAGE</div>
          <div className="evo-classic-nav">HOME　 ABOUT　 LINKS　 CONTACT</div>
          <div className="evo-classic-body"><aside>LINKS<br/>GUESTBOOK<br/>WEB RING</aside><article><b>Welcome to my homepage!</b><p>Thanks for visiting my corner of the web. Explore my work and learn more about me.</p><button>ENTER SITE »</button></article></div>
          <small>Best viewed on a desktop monitor · © 2004</small>
        </div>
      )}
      {era.style === "web2" && (
        <div className="evo-page evo-web2-page">
          <header><b>Haisam<span>.</span></b><nav>Home　 About　 Portfolio　 Blog</nav></header>
          <div className="evo-web2-hero"><small>WELCOME TO MY WEBSITE</small><h3>Ideas into<br/>digital reality.</h3><button>Explore my work</button></div>
          <div className="evo-web2-columns"><div>ABOUT ME<p>A developer creating for the connected world.</p></div><div>FEATURED WORK<p>Websites · Apps · Creative</p></div></div>
        </div>
      )}
      {era.style === "flat" && (
        <div className="evo-page evo-flat-page">
          <header><b>HAISAM</b><nav>ABOUT　 WORK　 CONTACT</nav></header>
          <div className="evo-flat-hero"><small>DESIGN · DEVELOP · SECURE</small><h3>Build something<br/><em>meaningful.</em></h3><p>Digital experiences with purpose.</p></div>
          <div className="evo-flat-cards"><div>01<br/><b>Web design</b></div><div>02<br/><b>Development</b></div><div>03<br/><b>Security</b></div></div>
        </div>
      )}
      {era.style === "modern" && (
        <div className="evo-page evo-modern-page">
          <header><b>H<span>.</span></b><nav>About　 Work　 Contact</nav><button>Let's talk ↗</button></header>
          <div className="evo-modern-hero"><small>INDEPENDENT DEVELOPER</small><h3>Digital craft.<br/><i>Human impact.</i></h3><p>Thoughtful websites, useful apps and secure systems.</p></div>
          <div className="evo-modern-foot"><span>SELECTED WORK</span><span>SCROLL TO EXPLORE ↓</span></div>
        </div>
      )}
      {era.style === "future" && (
        <div className="evo-page evo-future-page">
          <header><b>haisam<span>✳</span></b><nav>Studio　 Intelligence　 Work</nav><button>Explore ↗</button></header>
          <div className="evo-future-hero"><small>DESIGNING THE NEXT INTERFACE</small><h3>Make the web<br/><i>feel alive.</i></h3><p>Adaptive by nature. Accessible by default.</p></div>
          <div className="evo-future-grid"><div>✳<b>AI-native</b><small>Helpful intelligence</small></div><div>◫<b>Modular</b><small>Flexible systems</small></div><div>◎<b>Human-first</b><small>Inclusive by design</small></div></div>
        </div>
      )}
    </div>
  );
}

export default function Evolution() {
  const [active, setActive] = useState("2026");
  const era = eras.find((item) => item.year === active) ?? eras[4];

  return (
    <section id="evolution" className="relative overflow-hidden bg-[#f5f4f1] py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal><SectionTag index="06" label="A short history of the web" /></Reveal>
        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.5rem,7vw,6.5rem)] uppercase leading-[0.88] tracking-tight">The evolution<br/>of <span className="text-red">web design.</span></h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4">
            <p className="max-w-md text-base leading-relaxed text-ink/60">From fixed-width pages to intelligent interfaces — explore how visual language and web technology have changed across five milestones.</p>
          </Reveal>
        </div>

        <div className="mt-12 flex flex-wrap gap-2" role="tablist" aria-label="Web design era">
          {eras.map((item) => (
            <button key={item.year} role="tab" aria-selected={active === item.year} onClick={() => setActive(item.year)} className={`rounded-full border px-5 py-3 font-mono text-sm font-bold transition-all duration-300 ${active === item.year ? "border-ink bg-ink text-white shadow-[4px_4px_0_#d21404]" : "border-ink/15 bg-white text-ink/60 hover:border-red hover:text-red"}`}>
              {item.year}
            </button>
          ))}
        </div>

        <div className="mt-7 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div key={era.year} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.35 }}>
                <MiniBrowser era={era} />
              </motion.div>
            </AnimatePresence>
            <div className="mt-3 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.18em] text-ink/35"><span><Monitor size={13} className="mr-1 inline"/> Desktop preview</span><span><Smartphone size={13} className="mr-1 inline"/> Responsive concept</span></div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={era.year + "-copy"} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }} transition={{ duration: 0.3 }} className="flex flex-col justify-center lg:col-span-5">
              <div className="font-anton text-6xl leading-none text-red md:text-7xl">{era.year}</div>
              <p className="mt-3 font-mono text-[10px] font-bold tracking-[0.16em] text-ink/40">{era.label}</p>
              <h3 className="mt-4 font-display text-3xl uppercase leading-tight md:text-4xl">{era.name}</h3>
              <p className="mt-4 text-base leading-relaxed text-ink/60">{era.description}</p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                {era.features.map((feature, index) => <div key={feature} className="flex items-start gap-3 border-t border-ink/10 pt-3 text-sm font-semibold text-ink/75"><span className="font-mono text-xs text-red">0{index + 1}</span>{feature}</div>)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-ink/35"><Globe2 size={13} className="mr-1 inline"/> Educational interpretation, not a claim that every website in a given year looked the same. Each preview is an original illustrative recreation of common design patterns from that era.</p>
        <div className="mt-8 border-t border-ink/10 pt-6">
          <p className="mb-3 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink/40">Further reading & references</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            <a href="https://www.webdesignmuseum.org/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-red">Web Design Museum <ArrowUpRight size={15}/></a>
            <a href="https://alistapart.com/article/responsive-web-design/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-red">Responsive Web Design · A List Apart <ArrowUpRight size={15}/></a>
            <a href="https://www.canva.com/learn/web-design-history/" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-red">Web Design History · Canva <ArrowUpRight size={15}/></a>
            <a href="https://www.netguru.com/blog/modern-web-design-trends" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-sm font-bold text-ink transition-colors hover:text-red">2026 Design Trends · Netguru <ArrowUpRight size={15}/></a>
          </div>
        </div>
      </div>
    </section>
  );
}
