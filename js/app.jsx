const { useState, useEffect, useRef } = React;

function openLink(url) {
  window.open(url, "_blank", "noopener,noreferrer");
}

const PROFILE_PHOTO = "assets/images/profile.jpg";

// Turns a project name into the filename Claude/you should use for its
// screenshot, e.g. "Tempest Car Wash" -> "tempest-car-wash.jpg"
function slugify(name) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
function projectImagePath(name) {
  return `assets/images/projects/${slugify(name)}.jpg`;
}

const PAGES = [
  { key: "home", label: "Home" },
  { key: "about", label: "About" },
  { key: "education", label: "Education" },
  { key: "projects", label: "Projects" },
  { key: "publications", label: "Publications" },
  { key: "contact", label: "Contact" },
];

// deterministic pastel-ish gradient pairs per category, for placeholder art
const CAT_COLORS = {
  csharp: ["#2C2140", "#151022"],
  dotnet: ["#132B3A", "#0C1A22"],
  fullstack: ["#2A1F14", "#181005"],
  games: ["#2A1420", "#160A0F"],
  ml: ["#12301F", "#0A1C13"],
  others: ["#1E1E2E", "#101018"],
};

// one bright accent color per category, used for card borders / titles / tags
const CAT_ACCENT = {
  csharp: "var(--violet)",
  dotnet: "var(--teal)",
  fullstack: "var(--gold)",
  games: "var(--pink)",
  ml: "var(--teal)",
  others: "var(--violet)",
};

function Nav({ page, setPage }) {
  const [open, setOpen] = useState(false);
  const go = (p) => { setPage(p); setOpen(false); window.scrollTo({top:0, behavior:"instant" in window ? "instant" : "auto"}); };
  return (
    <nav className="nav">
      <div className="nav-inner">
        <div className="brand" onClick={() => go("home")} style={{cursor:"pointer"}}>
          <span className="brand-mark">II</span>
          Ishrar Islam
        </div>
        <ul className="nav-links">
          {PAGES.map(p => (
            <li key={p.key}>
              <button className={page === p.key ? "active" : ""} onClick={() => go(p.key)}>{p.label}</button>
            </li>
          ))}
        </ul>
        <div className="nav-cta" style={{display:"flex"}}>
          <a className="icon-btn-sm" href={SOCIALS.github} target="_blank" rel="noopener noreferrer" title="GitHub">
            <i className="fa-brands fa-github"></i>
          </a>
          <a className="icon-btn-sm" href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer" title="LinkedIn">
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <button className="btn btn-primary btn-sm" onClick={() => openLink(PROFILE.cv)} style={{display: window.innerWidth < 560 ? "none" : "inline-flex"}}>
            Resume
          </button>
          <button className="nav-toggle" onClick={() => setOpen(!open)} aria-label="Menu">
            <i className={open ? "fa-solid fa-xmark" : "fa-solid fa-bars"}></i>
          </button>
        </div>
      </div>
      {open && (
        <div className="mobile-menu">
          {PAGES.map(p => (
            <button key={p.key} className={page === p.key ? "active" : ""} onClick={() => go(p.key)}>{p.label}</button>
          ))}
        </div>
      )}
    </nav>
  );
}

function TiltPhoto() {
  const ref = useRef(null);
  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)"; };
  return (
    <div className="hero-photo-wrap">
      <div
        className="hero-photo-frame tick-frame"
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        style={{transition:"transform 0.25s ease"}}
      >
        <img src={PROFILE_PHOTO} alt="Ishrar Islam" />
        <div className="hero-photo-scan"></div>
      </div>
    </div>
  );
}

function Hero({ setPage }) {
  return (
    <section className="hero">
      <div className="wrap hero-grid hero-load">
        <div>
          <div className="hero-kicker">
            <span className="dot"></span>
            <span className="eyebrow-mono">Mirpur, Dhaka — Bangladesh</span>
          </div>
          <h1 className="serif">
            Building systems that hold up under <em>real load</em>.
          </h1>
          <div className="hero-role">Software Engineer / Full-Stack Developer / ML &amp; Vision</div>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => setPage("projects")}>
              <i className="fa-solid fa-diagram-project"></i> View Projects
            </button>
            <button className="btn btn-ghost" onClick={() => setPage("contact")}>
              <i className="fa-regular fa-paper-plane"></i> Get in Touch
            </button>
          </div>
          <div className="hero-meta">
            <div className="hero-meta-item">
              <span className="n">{PROJECTS.length}+</span>
              <span className="l">PROJECTS SHIPPED</span>
            </div>
            <div className="hero-meta-item">
              <span className="n">6</span>
              <span className="l">DISCIPLINES COVERED</span>
            </div>
            <div className="hero-meta-item">
              <span className="n">1</span>
              <span className="l">IEEE PUBLICATION</span>
            </div>
          </div>
        </div>
        <TiltPhoto />
      </div>
    </section>
  );
}

function HomeTeaser({ setPage }) {
  return (
    <section className="section tight">
      <div className="wrap about-grid">
        <div>
          <div className="section-head" style={{marginBottom:20}}>
            <div>
              <span className="section-head-idx eyebrow-mono">01 — About</span>
              <h2 className="section-title">A short introduction</h2>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <p>{PROFILE.bio2}</p>
          <button className="btn btn-ghost btn-sm" onClick={() => setPage("about")}>
            More about me <i className="fa-solid fa-arrow-right-long" style={{fontSize:11}}></i>
          </button>
        </div>
      </div>
    </section>
  );
}

function Page({ children }) {
  return <div className="page-enter">{children}</div>;
}

function AboutPage() {
  return (
    <Page>
      <section className="section" style={{borderTop:"none", paddingTop:56}}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="idx">01 / About</span>
              <h2 className="section-title">Who I am</h2>
            </div>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>{PROFILE.bio}</p>
              <p>{PROFILE.bio2}</p>
              <div className="lang-row">
                {LANGUAGES.map(l => (
                  <div className="lang-item" key={l.name}>
                    <span className="name">{l.name}</span>
                    <div className="lang-bar"><span style={{width: l.level + "%"}}></span></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="skills-block">
              {SKILLS.map(s => (
                <div className="skills-group" key={s.group}>
                  <h4>{s.group}</h4>
                  <div className="chip-row">
                    {s.items.map(it => <span className="chip" key={it}>{it}</span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </Page>
  );
}

function EducationPage() {
  return (
    <Page>
      <section className="section" style={{borderTop:"none", paddingTop:56}}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="idx">02 / Education</span>
              <h2 className="section-title">Academic record</h2>
              <p className="section-sub">Three institutions, one continuous thread — from secondary school through to an ongoing CSE degree at AIUB.</p>
            </div>
          </div>
          <div className="timeline">
            {EDUCATION.map((e) => (
              <div className="tl-item" key={e.institution}>
                <div className="tl-logo" onClick={() => openLink(e.link)} title={`Visit ${e.short}`}>
                  <img src={e.logo} alt={e.short} />
                </div>
                <div className="tl-card">
                  <div className="tl-top">
                    <div>
                      <div className="tl-degree serif">{e.degree}</div>
                      <button className="tl-inst" onClick={() => openLink(e.link)}>
                        {e.institution} <i className="fa-solid fa-arrow-up-right-from-square" style={{fontSize:10}}></i>
                      </button>
                    </div>
                    <div className="tl-dur">{e.duration}</div>
                  </div>
                  <div className="tl-meta-row">
                    <span className="tl-meta">{e.major}</span>
                    <span className="tl-meta"><b>{e.score}</b></span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

function ProjectCard({ p }) {
  const [c1, c2] = CAT_COLORS[p.cat] || ["#16223A", "#0D1626"];
  const accent = CAT_ACCENT[p.cat] || "var(--teal)";
  const [imgFailed, setImgFailed] = useState(false);
  const imgPath = projectImagePath(p.name);
  return (
    <div className="pcard" style={{"--pcolor1": c1, "--pcolor2": c2, "--accent": accent}}>
      <div
        className="pcard-media"
        onClick={() => openLink(p.link)}
      >
        {!imgFailed && (
          <img
            src={imgPath}
            alt={p.name}
            onError={() => setImgFailed(true)}
          />
        )}
        {imgFailed && <i className={`fa-solid ${p.icon} glyph`}></i>}
        <div className="view-overlay">
          <i className="fa-brands fa-github"></i> View repository
        </div>
      </div>
      <div className="pcard-body">
        <div className="pcard-title" style={{color: accent}}>{p.name}</div>
        <div className="pcard-desc">{p.blurb}</div>
        <div className="pcard-tags">
          {p.tech.map(t => <span className="tag-sm" key={t} style={{color: accent, borderColor: accent}}>{t}</span>)}
        </div>
        <div className="pcard-foot">
          <button className="pcard-link" onClick={() => openLink(p.link)}>
            <i className="fa-brands fa-github"></i> View on GitHub
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectsPage() {
  const [cat, setCat] = useState("csharp");
  const filtered = PROJECTS.filter(p => p.cat === cat);
  return (
    <Page>
      <section className="section" style={{borderTop:"none", paddingTop:56}}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="idx">03 / Projects</span>
              <h2 className="section-title">Selected work, by category</h2>
              <p className="section-sub">Each repository is a self-contained build — pick a category to browse.</p>
            </div>
          </div>
          <div className="cat-tabs">
            {CATEGORIES.map(c => {
              const count = PROJECTS.filter(p => p.cat === c.key).length;
              return (
                <button key={c.key} className={"cat-tab" + (cat === c.key ? " active" : "")} onClick={() => setCat(c.key)}>
                  <i className={`fa-solid ${c.icon}`}></i> {c.label} <span className="ct-count">{count}</span>
                </button>
              );
            })}
          </div>
          <div className="project-grid" key={cat}>
            {filtered.map(p => <ProjectCard p={p} key={p.name} />)}
          </div>
        </div>
      </section>
    </Page>
  );
}

function PublicationsPage() {
  return (
    <Page>
      <section className="section" style={{borderTop:"none", paddingTop:56}}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="idx">04 / Publications</span>
              <h2 className="section-title">Research</h2>
              <p className="section-sub">Work spanning ensemble learning, computer vision, and applied prediction problems.</p>
            </div>
          </div>
          <div className="pub-list">
            {PUBLICATIONS.map((p, i) => (
              <div className="pub-item" key={i}>
                <span className={"pub-status " + p.status}>{p.statusLabel}</span>
                <div>
                  <div className="pub-title serif">{p.title}</div>
                  <div className="pub-venue">{p.venue}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Page>
  );
}

function ContactPage() {
  const cards = [
    { l: "Email", v: PROFILE.email, ic: "fa-regular fa-envelope", color: "var(--teal)", act: () => window.location.href = "mailto:" + PROFILE.email },
    { l: "Phone", v: PROFILE.phone, ic: "fa-solid fa-phone", color: "var(--violet)", act: () => window.location.href = "tel:" + PROFILE.phone },
    { l: "Address", v: PROFILE.location, ic: "fa-solid fa-location-dot", color: "var(--pink)", act: null },
    { l: "GitHub", v: "Ishrar436", ic: "fa-brands fa-github", color: "var(--gold)", act: () => openLink(SOCIALS.github) },
    { l: "LinkedIn", v: "ishrar-islam", ic: "fa-brands fa-linkedin-in", color: "var(--teal)", act: () => openLink(SOCIALS.linkedin) },
    { l: "Discord", v: "ishrarisl", ic: "fa-brands fa-discord", color: "var(--violet)", act: () => openLink(SOCIALS.discord) },
    { l: "Facebook", v: "Ishrar Islam", ic: "fa-brands fa-facebook-f", color: "var(--pink)", act: () => openLink(SOCIALS.facebook) },
    { l: "Resume", v: "Download CV (PDF)", ic: "fa-regular fa-file-lines", color: "var(--gold)", act: () => openLink(PROFILE.cv) },
  ];
  return (
    <Page>
      <section className="section" style={{borderTop:"none", paddingTop:56}}>
        <div className="wrap">
          <div className="section-head">
            <div>
              <span className="idx">05 / Contact</span>
              <h2 className="section-title">Let's talk</h2>
              <p className="section-sub">Reach out directly, or find me on any of the platforms below.</p>
            </div>
          </div>
          <div className="contact-grid">
            {cards.map(c => (
              <div className={"contact-card" + (c.act ? " clickable" : "")} key={c.l} onClick={c.act || undefined} style={{"--accent": c.color}}>
                <div className="contact-ic" style={{color: c.color, borderColor: c.color}}><i className={c.ic}></i></div>
                <div className="contact-txt">
                  <div className="l">{c.l}</div>
                  <div className="v">{c.v}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="cta-panel">
            <div>
              <h3 className="serif">Have something worth building? I'd like to hear about it.</h3>
              <p>Usually replies within a day or two.</p>
            </div>
            <button className="btn btn-primary" onClick={() => window.location.href = "mailto:" + PROFILE.email}>
              <i className="fa-regular fa-paper-plane"></i> Email me
            </button>
          </div>
        </div>
      </section>
    </Page>
  );
}

function Footer({ page, setPage }) {
  return (
    <footer>
      <div className="wrap foot-row">
        <span className="foot-note">© {new Date().getFullYear()} Ishrar Islam — built with React</span>
        <div className="foot-links">
          <a href={SOCIALS.github} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-github"></i></a>
          <a href={SOCIALS.linkedin} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-linkedin-in"></i></a>
          <a href={SOCIALS.discord} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-discord"></i></a>
          <a href={SOCIALS.facebook} target="_blank" rel="noopener noreferrer"><i className="fa-brands fa-facebook-f"></i></a>
        </div>
      </div>
    </footer>
  );
}

function App() {
  const [page, setPage] = useState("home");
  useEffect(() => { document.body.scrollTo && document.body.scrollTo(0,0); window.scrollTo(0,0); }, [page]);

  return (
    <>
      <div className="sky"></div>
      <div className="aurora">
        <span className="a1"></span>
        <span className="a2"></span>
        <span className="a3"></span>
      </div>
      <div className="stars"></div>
      <div className="grain"></div>
      <Nav page={page} setPage={setPage} />
      {page === "home" && (
        <Page>
          <Hero setPage={setPage} />
          <HomeTeaser setPage={setPage} />
        </Page>
      )}
      {page === "about" && <AboutPage />}
      {page === "education" && <EducationPage />}
      {page === "projects" && <ProjectsPage />}
      {page === "publications" && <PublicationsPage />}
      {page === "contact" && <ContactPage />}
      <Footer page={page} setPage={setPage} />
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);
