(() => {
  const { useState, useEffect, useRef } = React;
  function openLink(url) {
    window.open(url, "_blank", "noopener,noreferrer");
  }
  const PROFILE_PHOTO = "assets/images/profile.jpg";
  function slugify(name) {
    return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }
  function projectImagePath(p) {
    if (p.image) return `assets/images/projects/${p.image}`;
    return `assets/images/projects/${slugify(p.name)}.jpg`;
  }
  const PAGES = [
    { key: "home", label: "Home" },
    { key: "about", label: "About" },
    { key: "education", label: "Education" },
    { key: "projects", label: "Projects" },
    { key: "publications", label: "Publications" },
    { key: "contact", label: "Contact" }
  ];
  const CAT_COLORS = {
    csharp: ["#2C2140", "#151022"],
    dotnet: ["#132B3A", "#0C1A22"],
    fullstack: ["#2A1F14", "#181005"],
    games: ["#2A1420", "#160A0F"],
    ml: ["#12301F", "#0A1C13"],
    others: ["#1E1E2E", "#101018"]
  };
  const CAT_ACCENT = {
    csharp: "var(--violet)",
    dotnet: "var(--teal)",
    fullstack: "var(--gold)",
    games: "var(--pink)",
    ml: "var(--teal)",
    others: "var(--violet)"
  };
  function Nav({ page, setPage }) {
    const [open, setOpen] = useState(false);
    const go = (p) => {
      setPage(p);
      setOpen(false);
      window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
    };
    return /* @__PURE__ */ React.createElement("nav", { className: "nav" }, /* @__PURE__ */ React.createElement("div", { className: "nav-inner" }, /* @__PURE__ */ React.createElement("div", { className: "brand", onClick: () => go("home"), style: { cursor: "pointer" } }, /* @__PURE__ */ React.createElement("span", { className: "brand-mark" }, "II"), "Ishrar Islam"), /* @__PURE__ */ React.createElement("ul", { className: "nav-links" }, PAGES.map((p) => /* @__PURE__ */ React.createElement("li", { key: p.key }, /* @__PURE__ */ React.createElement("button", { className: page === p.key ? "active" : "", onClick: () => go(p.key) }, p.label)))), /* @__PURE__ */ React.createElement("div", { className: "nav-cta", style: { display: "flex" } }, /* @__PURE__ */ React.createElement("a", { className: "icon-btn-sm", href: SOCIALS.github, target: "_blank", rel: "noopener noreferrer", title: "GitHub" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-github" })), /* @__PURE__ */ React.createElement("a", { className: "icon-btn-sm", href: SOCIALS.linkedin, target: "_blank", rel: "noopener noreferrer", title: "LinkedIn" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-linkedin-in" })), /* @__PURE__ */ React.createElement("button", { className: "btn btn-primary btn-sm", onClick: () => openLink(PROFILE.cv), style: { display: window.innerWidth < 560 ? "none" : "inline-flex" } }, "Resume"), /* @__PURE__ */ React.createElement("button", { className: "nav-toggle", onClick: () => setOpen(!open), "aria-label": "Menu" }, /* @__PURE__ */ React.createElement("i", { className: open ? "fa-solid fa-xmark" : "fa-solid fa-bars" })))), open && /* @__PURE__ */ React.createElement("div", { className: "mobile-menu" }, PAGES.map((p) => /* @__PURE__ */ React.createElement("button", { key: p.key, className: page === p.key ? "active" : "", onClick: () => go(p.key) }, p.label))));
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
    const onLeave = () => {
      if (ref.current) ref.current.style.transform = "perspective(800px) rotateY(0deg) rotateX(0deg)";
    };
    return /* @__PURE__ */ React.createElement("div", { className: "hero-photo-wrap" }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "hero-photo-frame tick-frame",
        ref,
        onMouseMove: onMove,
        onMouseLeave: onLeave,
        style: { transition: "transform 0.25s ease" }
      },
      /* @__PURE__ */ React.createElement("img", { src: PROFILE_PHOTO, alt: "Ishrar Islam" }),
      /* @__PURE__ */ React.createElement("div", { className: "hero-photo-scan" })
    ));
  }
  function Hero({ setPage }) {
    return /* @__PURE__ */ React.createElement("section", { className: "hero" }, /* @__PURE__ */ React.createElement("div", { className: "wrap hero-grid hero-load" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "hero-kicker" }, /* @__PURE__ */ React.createElement("span", { className: "dot" }), /* @__PURE__ */ React.createElement("span", { className: "eyebrow-mono" }, "Mirpur, Dhaka \u2014 Bangladesh")), /* @__PURE__ */ React.createElement("h1", { className: "serif" }, "Building systems that hold up under ", /* @__PURE__ */ React.createElement("em", null, "real load"), "."), /* @__PURE__ */ React.createElement("div", { className: "hero-role" }, "Software Engineer / Full-Stack Developer / ML & Vision"), /* @__PURE__ */ React.createElement("div", { className: "hero-actions" }, /* @__PURE__ */ React.createElement("button", { className: "btn btn-primary", onClick: () => setPage("projects") }, /* @__PURE__ */ React.createElement("i", { className: "fa-solid fa-diagram-project" }), " View Projects"), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost", onClick: () => setPage("contact") }, /* @__PURE__ */ React.createElement("i", { className: "fa-regular fa-paper-plane" }), " Get in Touch")), /* @__PURE__ */ React.createElement("div", { className: "hero-meta" }, /* @__PURE__ */ React.createElement("div", { className: "hero-meta-item" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, PROJECTS.length, "+"), /* @__PURE__ */ React.createElement("span", { className: "l" }, "PROJECTS SHIPPED")), /* @__PURE__ */ React.createElement("div", { className: "hero-meta-item" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, "6"), /* @__PURE__ */ React.createElement("span", { className: "l" }, "DISCIPLINES COVERED")), /* @__PURE__ */ React.createElement("div", { className: "hero-meta-item" }, /* @__PURE__ */ React.createElement("span", { className: "n" }, "1"), /* @__PURE__ */ React.createElement("span", { className: "l" }, "IEEE PUBLICATION")))), /* @__PURE__ */ React.createElement(TiltPhoto, null)));
  }
  function HomeTeaser({ setPage }) {
    return /* @__PURE__ */ React.createElement("section", { className: "section tight" }, /* @__PURE__ */ React.createElement("div", { className: "wrap about-grid" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "section-head", style: { marginBottom: 20 } }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "section-head-idx eyebrow-mono" }, "01 \u2014 About"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "A short introduction")))), /* @__PURE__ */ React.createElement("div", { className: "about-copy" }, /* @__PURE__ */ React.createElement("p", null, PROFILE.bio2), /* @__PURE__ */ React.createElement("button", { className: "btn btn-ghost btn-sm", onClick: () => setPage("about") }, "More about me ", /* @__PURE__ */ React.createElement("i", { className: "fa-solid fa-arrow-right-long", style: { fontSize: 11 } })))));
  }
  function Page({ children }) {
    return /* @__PURE__ */ React.createElement("div", { className: "page-enter" }, children);
  }
  function AboutPage() {
    return /* @__PURE__ */ React.createElement(Page, null, /* @__PURE__ */ React.createElement("section", { className: "section", style: { borderTop: "none", paddingTop: 56 } }, /* @__PURE__ */ React.createElement("div", { className: "wrap" }, /* @__PURE__ */ React.createElement("div", { className: "section-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "idx" }, "01 / About"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "Who I am"))), /* @__PURE__ */ React.createElement("div", { className: "about-grid" }, /* @__PURE__ */ React.createElement("div", { className: "about-copy" }, /* @__PURE__ */ React.createElement("p", null, PROFILE.bio), /* @__PURE__ */ React.createElement("p", null, PROFILE.bio2), /* @__PURE__ */ React.createElement("div", { className: "lang-row" }, LANGUAGES.map((l) => /* @__PURE__ */ React.createElement("div", { className: "lang-item", key: l.name }, /* @__PURE__ */ React.createElement("span", { className: "name" }, l.name), /* @__PURE__ */ React.createElement("div", { className: "lang-bar" }, /* @__PURE__ */ React.createElement("span", { style: { width: l.level + "%" } })))))), /* @__PURE__ */ React.createElement("div", { className: "skills-block" }, SKILLS.map((s) => /* @__PURE__ */ React.createElement("div", { className: "skills-group", key: s.group }, /* @__PURE__ */ React.createElement("h4", null, s.group), /* @__PURE__ */ React.createElement("div", { className: "chip-row" }, s.items.map((it) => /* @__PURE__ */ React.createElement("span", { className: "chip", key: it }, it))))))))));
  }
  function EducationPage() {
    return /* @__PURE__ */ React.createElement(Page, null, /* @__PURE__ */ React.createElement("section", { className: "section", style: { borderTop: "none", paddingTop: 56 } }, /* @__PURE__ */ React.createElement("div", { className: "wrap" }, /* @__PURE__ */ React.createElement("div", { className: "section-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "idx" }, "02 / Education"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "Academic record"), /* @__PURE__ */ React.createElement("p", { className: "section-sub" }, "Three institutions, one continuous thread \u2014 from secondary school through to an ongoing CSE degree at AIUB."))), /* @__PURE__ */ React.createElement("div", { className: "timeline" }, EDUCATION.map((e) => /* @__PURE__ */ React.createElement("div", { className: "tl-item", key: e.institution }, /* @__PURE__ */ React.createElement("div", { className: "tl-logo", onClick: () => openLink(e.link), title: `Visit ${e.short}` }, /* @__PURE__ */ React.createElement("img", { src: e.logo, alt: e.short })), /* @__PURE__ */ React.createElement("div", { className: "tl-card" }, /* @__PURE__ */ React.createElement("div", { className: "tl-top" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "tl-degree serif" }, e.degree), /* @__PURE__ */ React.createElement("button", { className: "tl-inst", onClick: () => openLink(e.link) }, e.institution, " ", /* @__PURE__ */ React.createElement("i", { className: "fa-solid fa-arrow-up-right-from-square", style: { fontSize: 10 } }))), /* @__PURE__ */ React.createElement("div", { className: "tl-dur" }, e.duration)), /* @__PURE__ */ React.createElement("div", { className: "tl-meta-row" }, /* @__PURE__ */ React.createElement("span", { className: "tl-meta" }, e.major), /* @__PURE__ */ React.createElement("span", { className: "tl-meta" }, /* @__PURE__ */ React.createElement("b", null, e.score))))))))));
  }
  function ProjectCard({ p }) {
    const [c1, c2] = CAT_COLORS[p.cat] || ["#16223A", "#0D1626"];
    const accent = CAT_ACCENT[p.cat] || "var(--teal)";
    const [imgFailed, setImgFailed] = useState(false);
    const imgPath = projectImagePath(p);
    return /* @__PURE__ */ React.createElement("div", { className: "pcard", style: { "--pcolor1": c1, "--pcolor2": c2, "--accent": accent } }, /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "pcard-media",
        onClick: () => openLink(p.link)
      },
      !imgFailed && /* @__PURE__ */ React.createElement(
        "img",
        {
          src: imgPath,
          alt: p.name,
          onError: () => setImgFailed(true)
        }
      ),
      imgFailed && /* @__PURE__ */ React.createElement("i", { className: `fa-solid ${p.icon} glyph` }),
      /* @__PURE__ */ React.createElement("div", { className: "view-overlay" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-github" }), " View repository")
    ), /* @__PURE__ */ React.createElement("div", { className: "pcard-body" }, /* @__PURE__ */ React.createElement("div", { className: "pcard-title", style: { color: accent } }, p.name), /* @__PURE__ */ React.createElement("div", { className: "pcard-desc" }, p.blurb), /* @__PURE__ */ React.createElement("div", { className: "pcard-tags" }, p.tech.map((t) => /* @__PURE__ */ React.createElement("span", { className: "tag-sm", key: t, style: { color: accent, borderColor: accent } }, t))), /* @__PURE__ */ React.createElement("div", { className: "pcard-foot" }, /* @__PURE__ */ React.createElement("button", { className: "pcard-link", onClick: () => openLink(p.link) }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-github" }), " View on GitHub"))));
  }
  function ProjectsPage() {
    const [cat, setCat] = useState("csharp");
    const filtered = PROJECTS.filter((p) => p.cat === cat);
    return /* @__PURE__ */ React.createElement(Page, null, /* @__PURE__ */ React.createElement("section", { className: "section", style: { borderTop: "none", paddingTop: 56 } }, /* @__PURE__ */ React.createElement("div", { className: "wrap" }, /* @__PURE__ */ React.createElement("div", { className: "section-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "idx" }, "03 / Projects"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "Selected work, by category"), /* @__PURE__ */ React.createElement("p", { className: "section-sub" }, "Each repository is a self-contained build \u2014 pick a category to browse."))), /* @__PURE__ */ React.createElement("div", { className: "cat-tabs" }, CATEGORIES.map((c) => {
      const count = PROJECTS.filter((p) => p.cat === c.key).length;
      return /* @__PURE__ */ React.createElement("button", { key: c.key, className: "cat-tab" + (cat === c.key ? " active" : ""), onClick: () => setCat(c.key) }, /* @__PURE__ */ React.createElement("i", { className: `fa-solid ${c.icon}` }), " ", c.label, " ", /* @__PURE__ */ React.createElement("span", { className: "ct-count" }, count));
    })), /* @__PURE__ */ React.createElement("div", { className: "project-grid", key: cat }, filtered.map((p) => /* @__PURE__ */ React.createElement(ProjectCard, { p, key: p.name }))))));
  }
  function PublicationsPage() {
    return /* @__PURE__ */ React.createElement(Page, null, /* @__PURE__ */ React.createElement("section", { className: "section", style: { borderTop: "none", paddingTop: 56 } }, /* @__PURE__ */ React.createElement("div", { className: "wrap" }, /* @__PURE__ */ React.createElement("div", { className: "section-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "idx" }, "04 / Publications"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "Research"), /* @__PURE__ */ React.createElement("p", { className: "section-sub" }, "Work spanning ensemble learning, computer vision, and applied prediction problems."))), /* @__PURE__ */ React.createElement("div", { className: "pub-list" }, PUBLICATIONS.map((p, i) => /* @__PURE__ */ React.createElement("div", { className: "pub-item", key: i }, /* @__PURE__ */ React.createElement("span", { className: "pub-status " + p.status }, p.statusLabel), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "pub-title serif" }, p.title), /* @__PURE__ */ React.createElement("div", { className: "pub-venue" }, p.venue))))))));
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
      { l: "Resume", v: "Download CV (PDF)", ic: "fa-regular fa-file-lines", color: "var(--gold)", act: () => openLink(PROFILE.cv) }
    ];
    return /* @__PURE__ */ React.createElement(Page, null, /* @__PURE__ */ React.createElement("section", { className: "section", style: { borderTop: "none", paddingTop: 56 } }, /* @__PURE__ */ React.createElement("div", { className: "wrap" }, /* @__PURE__ */ React.createElement("div", { className: "section-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("span", { className: "idx" }, "05 / Contact"), /* @__PURE__ */ React.createElement("h2", { className: "section-title" }, "Let's talk"), /* @__PURE__ */ React.createElement("p", { className: "section-sub" }, "Reach out directly, or find me on any of the platforms below."))), /* @__PURE__ */ React.createElement("div", { className: "contact-grid" }, cards.map((c) => /* @__PURE__ */ React.createElement("div", { className: "contact-card" + (c.act ? " clickable" : ""), key: c.l, onClick: c.act || void 0, style: { "--accent": c.color } }, /* @__PURE__ */ React.createElement("div", { className: "contact-ic", style: { color: c.color, borderColor: c.color } }, /* @__PURE__ */ React.createElement("i", { className: c.ic })), /* @__PURE__ */ React.createElement("div", { className: "contact-txt" }, /* @__PURE__ */ React.createElement("div", { className: "l" }, c.l), /* @__PURE__ */ React.createElement("div", { className: "v" }, c.v))))), /* @__PURE__ */ React.createElement("div", { className: "cta-panel" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h3", { className: "serif" }, "Have something worth building? I'd like to hear about it."), /* @__PURE__ */ React.createElement("p", null, "Usually replies within a day or two.")), /* @__PURE__ */ React.createElement("button", { className: "btn btn-primary", onClick: () => window.location.href = "mailto:" + PROFILE.email }, /* @__PURE__ */ React.createElement("i", { className: "fa-regular fa-paper-plane" }), " Email me")))));
  }
  function Footer({ page, setPage }) {
    return /* @__PURE__ */ React.createElement("footer", null, /* @__PURE__ */ React.createElement("div", { className: "wrap foot-row" }, /* @__PURE__ */ React.createElement("span", { className: "foot-note" }, "\xA9 ", (/* @__PURE__ */ new Date()).getFullYear(), " Ishrar Islam \u2014 built with React"), /* @__PURE__ */ React.createElement("div", { className: "foot-links" }, /* @__PURE__ */ React.createElement("a", { href: SOCIALS.github, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-github" })), /* @__PURE__ */ React.createElement("a", { href: SOCIALS.linkedin, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-linkedin-in" })), /* @__PURE__ */ React.createElement("a", { href: SOCIALS.discord, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-discord" })), /* @__PURE__ */ React.createElement("a", { href: SOCIALS.facebook, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement("i", { className: "fa-brands fa-facebook-f" })))));
  }
  function App() {
    const [page, setPage] = useState("home");
    useEffect(() => {
      document.body.scrollTo && document.body.scrollTo(0, 0);
      window.scrollTo(0, 0);
    }, [page]);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "sky" }), /* @__PURE__ */ React.createElement("div", { className: "aurora" }, /* @__PURE__ */ React.createElement("span", { className: "a1" }), /* @__PURE__ */ React.createElement("span", { className: "a2" }), /* @__PURE__ */ React.createElement("span", { className: "a3" })), /* @__PURE__ */ React.createElement("div", { className: "stars" }), /* @__PURE__ */ React.createElement("div", { className: "grain" }), /* @__PURE__ */ React.createElement(Nav, { page, setPage }), page === "home" && /* @__PURE__ */ React.createElement(Page, null, /* @__PURE__ */ React.createElement(Hero, { setPage }), /* @__PURE__ */ React.createElement(HomeTeaser, { setPage })), page === "about" && /* @__PURE__ */ React.createElement(AboutPage, null), page === "education" && /* @__PURE__ */ React.createElement(EducationPage, null), page === "projects" && /* @__PURE__ */ React.createElement(ProjectsPage, null), page === "publications" && /* @__PURE__ */ React.createElement(PublicationsPage, null), page === "contact" && /* @__PURE__ */ React.createElement(ContactPage, null), /* @__PURE__ */ React.createElement(Footer, { page, setPage }));
  }
  const root = ReactDOM.createRoot(document.getElementById("root"));
  root.render(/* @__PURE__ */ React.createElement(App, null));
})();
