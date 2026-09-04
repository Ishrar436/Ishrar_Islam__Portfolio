// ---------- Custom cursor (dot only) + hero spotlight + particle trail ----------
// Self-contained: reads/writes only its own DOM nodes, safe to include on any page.
(function () {
  function isTouch() {
    return window.matchMedia("(max-width:860px)").matches || "ontouchstart" in window;
  }
  if (isTouch()) return;

  const colors = ["#2dd4bf", "#a78bfa", "#f472b6", "#eef0ff"];

  // just the small dot -- no trailing ring
  const dot = document.createElement("div");
  dot.className = "cursor-dot";
  document.body.appendChild(dot);

  // soft glow that follows the mouse while it's over the hero section
  const spotlight = document.createElement("div");
  spotlight.className = "hero-spotlight";
  document.body.appendChild(spotlight);

  let mx = window.innerWidth / 2,
    my = window.innerHeight / 2;
  let lastParticle = 0;
  let burst = false;

  function spawnParticle(x, y) {
    const p = document.createElement("div");
    p.className = "cursor-particle";
    const size = 3 + Math.random() * 5;
    const color = colors[Math.floor(Math.random() * colors.length)];
    p.style.width = size + "px";
    p.style.height = size + "px";
    p.style.background = color;
    p.style.boxShadow = `0 0 ${size * 2}px ${color}`;
    p.style.left = x + "px";
    p.style.top = y + "px";
    document.body.appendChild(p);

    const angle = Math.random() * Math.PI * 2;
    const dist = 16 + Math.random() * 34;
    const dx = Math.cos(angle) * dist;
    const dy = Math.sin(angle) * dist - 16;

    const anim = p.animate(
      [
        { transform: "translate(-50%,-50%) scale(1)", opacity: 0.85 },
        { transform: `translate(${dx - size / 2}px, ${dy - size / 2}px) scale(0.2)`, opacity: 0 },
      ],
      { duration: 750 + Math.random() * 350, easing: "cubic-bezier(.2,.7,.3,1)" }
    );
    anim.onfinish = () => p.remove();
  }

  window.addEventListener("mousemove", (e) => {
    mx = e.clientX;
    my = e.clientY;
    dot.style.left = mx + "px";
    dot.style.top = my + "px";

    const now = performance.now();
    if (now - lastParticle > (burst ? 16 : 55)) {
      lastParticle = now;
      spawnParticle(mx, my);
    }

    document.querySelectorAll(".btn, .chip, .cat-tab").forEach((el) => {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", e.clientX - r.left + "px");
      el.style.setProperty("--my", e.clientY - r.top + "px");
    });

    const hero = document.querySelector(".hero");
    if (hero) {
      const r = hero.getBoundingClientRect();
      const inside = e.clientY >= r.top && e.clientY <= r.bottom;
      spotlight.style.opacity = inside ? "1" : "0";
      if (inside) {
        spotlight.style.left = e.clientX + "px";
        spotlight.style.top = e.clientY + "px";
      }
    }
  });

  window.addEventListener("mousedown", (e) => {
    burst = true;
    for (let i = 0; i < 10; i++) spawnParticle(e.clientX, e.clientY);
    dot.style.transform = "translate(-50%,-50%) scale(0.6)";
    setTimeout(() => {
      dot.style.transform = "translate(-50%,-50%) scale(1)";
      burst = false;
    }, 180);
  });
})();
