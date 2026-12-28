import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Atom,
  BarChart3,
  Bus,
  CheckCircle2,
  GraduationCap,
  Hand,
  Lightbulb,
  Mail,
  MapPin,
  PenLine,
  Phone,
  Pill,
  Rocket,
  Search,
  SearchX,
  Send,
  ShoppingCart,
  Smartphone,
  Target,
} from "lucide-react";
import { GithubIcon, InstagramIcon, LinkedinIcon, WhatsappIcon } from "./BrandIcons.jsx";
import "./App.css";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const categories = ["Wote", "Web", "Mobile", "Backend"];

const skills = [
  { name: "HTML & CSS", level: 95 },
  { name: "JavaScript", level: 90 },
  { name: "React", level: 88 },
  { name: "React Native", level: 85 },
  { name: "Node.js", level: 80 },
  { name: "Flutter", level: 78 },
  { name: "PHP & Laravel", level: 75 },
  { name: "Firebase & APIs", level: 85 },
];

const projects = [
  {
    title: "Duka Online",
    desc: "E-commerce platform yenye malipo ya M-Pesa, cart na admin dashboard.",
    tags: ["React", "Node.js", "M-Pesa API"],
    icon: ShoppingCart,
    cover: "emerald",
    ratio: "4 / 3",
    cat: "Web",
  },
  {
    title: "Safiri App",
    desc: "App ya mobile ya kuweka nafasi za mabasi na kufuatilia safari moja kwa moja.",
    tags: ["React Native", "Firebase", "Maps API"],
    icon: Bus,
    cover: "teal",
    ratio: "3 / 4",
    cat: "Mobile",
  },
  {
    title: "ShuleSoft",
    desc: "Mfumo wa kusimamia shule: wanafunzi, matokeo, ada na mawasiliano ya wazazi.",
    tags: ["Laravel", "MySQL", "Vue"],
    icon: GraduationCap,
    cover: "dark",
    ratio: "4 / 3",
    cat: "Backend",
  },
  {
    title: "Afya Check",
    desc: "App ya afya ya kukumbusha dawa, kufuatilia mazoezi na kuungana na daktari.",
    tags: ["Flutter", "REST API", "SQLite"],
    icon: Pill,
    cover: "rose",
    ratio: "3 / 4",
    cat: "Mobile",
  },
  {
    title: "DSN Blog",
    desc: "Blog ya kisasa yenye CMS, usajili wa wanachama na sehemu ya maoni.",
    tags: ["Next.js", "MongoDB", "Auth"],
    icon: PenLine,
    cover: "sand",
    ratio: "4 / 3",
    cat: "Web",
  },
  {
    title: "LipaLite",
    desc: "Dashboard ya biashara ndogo za kuona mauzo, malipo na taarifa za kila siku.",
    tags: ["React", "Chart.js", "Express"],
    icon: BarChart3,
    cover: "lime",
    ratio: "1 / 1",
    cat: "Web",
  },
];

function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("visible");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function Navbar({ query, onSearch }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`navbar ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-inner">
        <a href="#home" className="logo">
          DSN<span>TECH</span>
        </a>
        <label className="nav-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Tafuta miradi..."
            value={query}
            onChange={(e) => onSearch(e.target.value)}
          />
        </label>
        <nav className={open ? "nav-links open" : "nav-links"}>
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
          <a href="#contact" className="btn btn-primary nav-cta" onClick={() => setOpen(false)}>
            Hire Me
          </a>
        </nav>
        <button
          className="hamburger"
          aria-label="Menu"
          onClick={() => setOpen(!open)}
        >
          <span className={open ? "bar open" : "bar"} />
          <span className={open ? "bar open" : "bar"} />
          <span className={open ? "bar open" : "bar"} />
        </button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="hero-greeting">
            <Hand size={18} strokeWidth={2.4} /> Habari, mimi ni
          </p>
          <h1 className="hero-name">
            Danieli <span className="gradient-text">(DSNTECH)</span>
          </h1>
          <h2 className="hero-role">
            Web &amp; App Developer
          </h2>
          <p className="hero-desc">
            Ninatengeneza websites na mobile apps za kisasa, haraka na salama.
            Kutoka idea hadi bidhaa kamili — web, Android na iOS.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn btn-primary">
              Tazama Kazi Zangu
            </a>
            <a href="#contact" className="btn btn-outline">
              Wasiliana Nami
            </a>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <strong>3+</strong>
              <span>Miaka ya Uzoefu</span>
            </div>
            <div className="stat">
              <strong>20+</strong>
              <span>Miradi Imekamilika</span>
            </div>
            <div className="stat">
              <strong>15+</strong>
              <span>Wateja Wanaoridhika</span>
            </div>
          </div>
        </div>
        <div className="hero-visual">
          <div className="avatar-ring">
            <div className="avatar">D</div>
          </div>
          <div className="float-chip chip-1"><Atom size={16} /> React</div>
          <div className="float-chip chip-2"><Smartphone size={16} /> Mobile Apps</div>
          <div className="float-chip chip-3"><Rocket size={16} /> Fast Delivery</div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about">
      <div className="container">
        <span className="section-tag">Kuhusu Mimi</span>
        <h2 className="section-title">
          Kujenga <span className="gradient-text">Digital Solutions</span> kwa Ajili Yako
        </h2>
        <div className="about-grid">
          <p className="about-text">
            Mimi ni Danieli, developer mwenye shauku ya kutatua matatizo halisi
            kwa teknolojia. Nina uzoefu wa kutengeneza responsive websites,
            mobile applications na backend systems. Ninapenda kufanya kazi na
            wateja wangu kuanzia hatua ya kwanza hadi mradi ukamilike.
          </p>
          <div className="about-cards">
            <div className="about-card reveal">
              <h3><Target size={20} /> Dhamira Yangu</h3>
              <p>Kutoa solutions za teknolojia zinazowafikia watu wengi zaidi kwa gharama nafuu.</p>
            </div>
            <div className="about-card reveal">
              <h3><Lightbulb size={20} /> Thamani Yangu</h3>
              <p>Ubora, uaminifu na mawasiliano ya wazi katika kila mradi.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <span className="section-tag">Ujuzi Wangu</span>
        <h2 className="section-title">
          Skills &amp; <span className="gradient-text">Technologies</span>
        </h2>
        <p className="section-sub">
          Zana na teknolojia ninazotumia kila siku kutengeneza bidhaa bora za digital.
        </p>
        <div className="skills-grid">
          {skills.map((s) => (
            <div className="skill reveal" key={s.name}>
              <div className="skill-head">
                <span>{s.name}</span>
                <span className="skill-pct">{s.level}%</span>
              </div>
              <div className="skill-bar">
                <div className="skill-fill" style={{ "--w": `${s.level}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects({ query }) {
  const [activeCat, setActiveCat] = useState("Wote");

  const filtered = projects.filter((p) => {
    const matchesCat = activeCat === "Wote" || p.cat === activeCat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.desc.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesCat && matchesQuery;
  });

  return (
    <section id="projects">
      <div className="container">
        <span className="section-tag">Kazi Zangu</span>
        <h2 className="section-title">
          Miradi <span className="gradient-text">Niliyofanya</span>
        </h2>
        <p className="section-sub">
          Mifano ya miradi ya web na mobile niliyotengeneza kwa wateja mbalimbali.
        </p>
        <div className="chip-row">
          {categories.map((c) => (
            <button
              key={c}
              className={activeCat === c ? "chip active" : "chip"}
              onClick={() => setActiveCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? (
          <div className="no-results">
            <SearchX size={44} strokeWidth={1.5} />
            <p>Hakuna mradi unaoendana na utafutaji wako.</p>
          </div>
        ) : (
          <div className="masonry">
            {filtered.map((p) => (
              <article className="pin" key={`${p.title}-${activeCat}-${query}`}>
                <div className={`pin-cover cover-${p.cover}`} style={{ aspectRatio: p.ratio }}>
                  <p.icon size={56} strokeWidth={1.4} />
                  <a href="#contact" className="pin-save" aria-label={`Tazama ${p.title}`}>
                    <ArrowUpRight size={20} />
                  </a>
                </div>
                <div className="pin-body">
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                  <div className="project-tags">
                    {p.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSent(true);
    e.target.reset();
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <span className="section-tag">Wasiliana Nami</span>
        <h2 className="section-title">
          Tuweze <span className="gradient-text">Kufanya Kazi Pamoja</span>
        </h2>
        <p className="section-sub">
          Una idea au mradi? Tuma ujumbe na nitakujibu haraka iwezekanavyo.
        </p>
        <div className="contact-grid">
          <div className="contact-info">
            <div className="contact-item">
              <span className="contact-icon"><Mail size={22} /></span>
              <div>
                <h4>Email</h4>
                <p>dsntech@gmail.com</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><Phone size={22} /></span>
              <div>
                <h4>Simu / WhatsApp</h4>
                <p>+255 700 000 000</p>
              </div>
            </div>
            <div className="contact-item">
              <span className="contact-icon"><MapPin size={22} /></span>
              <div>
                <h4>Mahali</h4>
                <p>Dar es Salaam, Tanzania</p>
              </div>
            </div>
            <div className="contact-socials">
              <a href="#" aria-label="GitHub"><GithubIcon size={22} /></a>
              <a href="#" aria-label="LinkedIn"><LinkedinIcon size={22} /></a>
              <a href="#" aria-label="Instagram"><InstagramIcon size={22} /></a>
              <a href="#" aria-label="WhatsApp"><WhatsappIcon size={22} /></a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <input type="text" placeholder="Jina lako" required />
              <input type="email" placeholder="Email yako" required />
            </div>
            <input type="text" placeholder="Kichwa cha habari" required />
            <textarea rows="5" placeholder="Ujumbe wako..." required />
            <button type="submit" className="btn btn-primary">
              Tuma Ujumbe <Send size={18} />
            </button>
            {sent && (
              <p className="form-success">
                <CheckCircle2 size={18} /> Asante! Ujumbe wako umetumwa.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

const currentYear = new Date().getFullYear();

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <a href="#home" className="logo">
          DSN<span>TECH</span>
        </a>
        <p>© {currentYear} DSNTECH — Danieli. Haki zote zimehifadhiwa.</p>
        <a href="#home" className="back-top">↑</a>
      </div>
    </footer>
  );
}

export default function App() {
  useReveal();
  const [query, setQuery] = useState("");

  return (
    <>
      <Navbar query={query} onSearch={setQuery} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects query={query} />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
