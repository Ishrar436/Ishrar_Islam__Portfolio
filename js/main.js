{
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const byName = n => PROJECTS.find(p => p.name === n);
const pic = (p, lazy = true) => p.img
  ? `<img src="assets/img/${p.img}" alt=""${lazy ? ' loading="lazy"' : ''}>`
  : `<div class="noimg"><span>${esc(p.name)}</span><i>${esc(p.name.split(' ').map(w => w[0]).join(''))}</i></div>`;

// ---------- links ----------
document.querySelectorAll('[data-link]').forEach(a => {
  const k = a.dataset.link, v = LINKS[k];
  a.href = k === 'email' ? `mailto:${v}` : k === 'phone' ? `tel:${v}` : v;
  if (k === 'email' || k === 'phone') a.textContent = v;
  else { a.target = '_blank'; a.rel = 'noopener'; }
});

// ---------- name: letters widen near the pointer ----------
const letters = [];
document.querySelectorAll('#name span').forEach(s => {
  s.innerHTML = [...s.textContent].map(c => `<i aria-hidden="true">${c}</i>`).join('');
  letters.push([...s.children]);
});
const relax = () => letters.flat().forEach(l => l.style.fontStretch = '');
if (!calm) {
  $('#name').addEventListener('pointermove', e => {
    letters.forEach(row => {
      const r = row[0].parentNode.getBoundingClientRect();
      const near = Math.max(0, 1 - Math.abs(e.clientY - (r.top + r.height / 2)) / r.height);
      row.forEach(l => {
        const b = l.getBoundingClientRect(), d = Math.abs(e.clientX - (b.left + b.width / 2)) / r.height;
        l.style.fontStretch = Math.round(100 + near * (d < 1 ? 25 - 45 * d : -20)) + '%';
      });
    });
  });
  $('#name').addEventListener('pointerleave', relax);
}

// ---------- photo detector: x, y, w, h in % of the photo ----------
const SPOTS = [
  { at: [34.6, 36.8, 17.6, 5.6], label: 'Glasses: computer vision', href: '#all', go: () => filter('ml') },
  { at: [51.4, 54.8, 11, 8.4], label: 'Pocket: my CV', href: LINKS.cv, out: true },
  { at: [64.6, 65.2, 8, 4.6], label: 'Watch: forecasting', href: '#research' },
  { at: [34.2, 69.8, 16.6, 6.4], label: 'Hand: play a game', href: '#play' },
];
const place = ([x, y, w, h]) => `left:${x}%;top:${y}%;width:${w}%;height:${h}%`;
$('#spots').innerHTML = SPOTS.map((s, i) =>
  `<a href="${esc(s.href)}" data-i="${i}" aria-label="${esc(s.label)}" style="${place(s.at)}"${s.out ? ' target="_blank" rel="noopener"' : ''}></a>`).join('');
const spots = [...$('#spots').children], box = $('#box');
let cur = 0;
const aim = i => {
  cur = i; box.style.cssText = place(SPOTS[i].at) + ';opacity:1';
  box.firstChild.textContent = SPOTS[i].label;
};
aim(0);
let tour = calm ? 0 : setInterval(() => document.hidden || aim((cur + 1) % SPOTS.length), 2600);
const stopTour = () => { clearInterval(tour); tour = 0; };
$('#photo').addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return;
  stopTour();
  let best = 0, min = Infinity;
  spots.forEach((s, i) => {
    const r = s.getBoundingClientRect(), d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2);
    if (d < min) { min = d; best = i; }
  });
  if (best !== cur) aim(best);
});
spots.forEach((s, i) => {
  s.addEventListener('focus', () => { stopTour(); aim(i); });
  s.addEventListener('click', () => { stopTour(); aim(i); SPOTS[i].go?.(); });
});

// ---------- project card ----------
const card = $('#card');
const open = p => {
  card.innerHTML = `<div class="pic">${pic(p, false)}</div><div class="body"><h2 id="cardname">${esc(p.name)}</h2>
    <p class="tech">${p.tech.map(esc).join(', ')}</p><p>${esc(p.blurb)}</p>
    <p class="acts">${p.live ? `<a class="btn" href="${esc(p.live)}" target="_blank" rel="noopener">Open it live</a>` : ''}
    <a class="btn${p.live ? ' line' : ''}" href="${esc(p.link)}" target="_blank" rel="noopener">See the code</a>
    <button class="btn line" type="button" data-close>Close</button></p></div>`;
  card.showModal(); card.scrollTop = 0;
};
card.addEventListener('click', e => { if (e.target === card || e.target.closest('[data-close]')) card.close(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) open(PROJECTS[b.dataset.p]); });
const ref = p => `data-p="${PROJECTS.indexOf(p)}"`;

// ---------- selected work ----------
$('#picks').innerHTML = ['The Girl Who Kept the Light', 'Food Price Ensemble', 'Road Sign Detection (YOLO)', 'Guardian of Milkyway'].map(byName)
  .map(p => `<button class="pick" type="button" ${ref(p)}><div class="pic">${pic(p)}</div><strong>${esc(p.name)}</strong><span>${esc(p.blurb)}</span></button>`).join('');

// ---------- every project ----------
const CATS = { all: 'All', ml: 'Machine learning', web: 'Web', dotnet: 'C#, .NET and Java', games: 'Games and graphics' };
const inCat = c => PROJECTS.filter(p => c === 'all' || p.cat === c);
$('#chips').innerHTML = Object.entries(CATS).map(([k, v]) => `<button type="button" data-c="${k}">${v} (${inCat(k).length})</button>`).join('');
const peek = b => {
  $('#list .cur')?.classList.remove('cur'); b.classList.add('cur');
  $('#peek').innerHTML = pic(PROJECTS[b.dataset.p], false);
};
function filter(c) {
  document.querySelectorAll('#chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === c));
  $('#list').innerHTML = inCat(c).map(p => `<li><button type="button" ${ref(p)}>${pic(p)}<b>${esc(p.name)}</b><span>${p.tech.map(esc).join(', ')}</span></button></li>`).join('');
  peek($('#list button'));
}
$('#chips').addEventListener('click', e => { const b = e.target.closest('button'); if (b) filter(b.dataset.c); });
for (const ev of ['pointerover', 'focusin']) $('#list').addEventListener(ev, e => {
  const b = e.target.closest('button'); if (b && !b.classList.contains('cur')) peek(b);
});
filter('all');

// ---------- job match ----------
// Each skill, and the other ways a job post may write it.
const ALIAS = {
  'C++': ['c++', 'cpp'], 'C#': ['c#', 'c sharp', 'csharp'], 'ASP.NET Core': ['asp.net core', 'asp.net', '.net core', '.net', 'dotnet'],
  'JavaScript': ['javascript', 'js', 'es6'], 'TypeScript': ['typescript', 'ts'], 'Python': ['python'], 'Java': ['java'], 'PHP': ['php'], 'R': ['r'],
  'SQL': ['sql', 'relational database', 'relational databases', 'rdbms'], 'HTML/CSS': ['html/css', 'html', 'html5', 'css', 'css3'],
  'React': ['react', 'react.js', 'reactjs'], 'Next.js': ['next.js', 'nextjs'], 'Node.js': ['node.js', 'nodejs', 'node'], 'Django': ['django'], 'FastAPI': ['fastapi'],
  'Tailwind CSS': ['tailwind css', 'tailwind'], 'three.js': ['three.js', 'threejs', 'webgl'], 'RESTful APIs': ['rest api', 'rest apis', 'restful', 'restful api', 'restful apis', 'web api', 'web apis'],
  'MVC Architecture': ['mvc'], 'MySQL': ['mysql'], 'SQL Server': ['sql server', 'mssql', 'ms sql'], 'Entity Framework': ['entity framework', 'ef core'], 'JWT': ['jwt'],
  'Git': ['git', 'github', 'version control'], 'Database Normalization': ['database normalization', 'normalization', 'normalisation'],
  'Relational Schema Design': ['schema design', 'database design', 'data modeling', 'data modelling'], 'OOP': ['oop', 'object oriented', 'object-oriented'],
  'PyTorch': ['pytorch'], 'OpenCV': ['opencv', 'computer vision', 'image processing'], 'YOLO': ['yolo', 'object detection'], 'CNN': ['cnn', 'cnns', 'convolutional'],
  'Deep Learning': ['deep learning', 'neural network', 'neural networks'], 'Machine learning': ['machine learning', 'ml'], 'Time-Series Forecasting': ['time series', 'time-series', 'forecasting'],
  'Scikit-Learn': ['scikit-learn', 'sklearn', 'scikit learn'], 'XGBoost': ['xgboost'], 'LSTM': ['lstm'], 'OpenGL': ['opengl'], 'Gemini API': ['gemini', 'llm', 'llms', 'chatbot'],
};
// Tools a job post may ask for that are not on my list, so the answer stays honest.
const OTHER = ['Docker', 'Kubernetes', 'AWS', 'Azure', 'GCP', 'Angular', 'Vue', 'Svelte', 'MongoDB', 'PostgreSQL', 'Redis', 'GraphQL', 'Golang', 'Rust', 'Kotlin', 'Swift', 'Flutter', 'React Native', 'Laravel', 'Spring Boot', 'Ruby', 'TensorFlow', 'Terraform', 'Jenkins', 'Kafka', 'Unity', 'Figma', 'Spark', 'Power BI', 'Tableau'];
// These are also everyday words, so they only count with a capital letter.
const WORDS = ['Swift', 'Spark', 'Rust', 'Unity', 'Ruby'];
// Which project tags prove a skill, when the tag is written differently.
const PROOF = {
  'RESTful APIs': ['REST API', 'API', 'FastAPI'], 'ASP.NET Core': ['ASP.NET Core', '.NET'], 'HTML/CSS': ['HTML', 'CSS'], 'SQL': ['SQL', 'SQL Server'],
  'React': ['React', 'Next.js'], 'Deep Learning': ['Deep Learning', 'CNN', 'YOLO', 'LSTM'], 'OpenCV': ['OpenCV', 'YOLO'], 'OOP': ['OOP', 'C#', 'Java', 'C++'],
  'Machine learning': ['ML', 'XGBoost', 'Scikit-Learn', 'Deep Learning', 'CNN', 'Jupyter'],
};
const has = (text, w) => new RegExp(`(^|[^a-z0-9+#.])${w.replace(/[.*+?^${}()|[\]\\/]/g, '\\$&')}(?![a-z0-9+#])`).test(text);
function match(raw) {
  let text = raw.toLowerCase();
  const missing = OTHER.filter(o => has(text, o.toLowerCase()) && (!WORDS.includes(o) || raw.includes(o)));
  missing.forEach(o => text = text.replaceAll(o.toLowerCase(), ' ; '));   // so "React Native" is not read as React
  const found = Object.keys(ALIAS).filter(k => k === 'R'
    ? /(^|[\s,;/(])R(?=$|[\s,;/).])(?!&)/.test(raw) || raw.trim() === 'r'
    : ALIAS[k].some(a => has(text, a)) || (k === 'RESTful APIs' && /\bREST\b/.test(raw)));
  return { missing, found: found.map(k => ({ k, by: PROJECTS.filter(p => p.tech.some(t => (PROOF[k] || [k]).includes(t))) })) };
}
const words = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a.at(-1);
function show() {
  const raw = $('#job').value, out = $('#result');
  if (!raw.trim()) { out.innerHTML = ''; return; }
  const { found, missing } = match(raw), all = found.length + missing.length;
  if (!all) { out.innerHTML = `<h3>I don't see a skill I know in that yet.</h3><p>Name a tool or language, such as Python or React, or <a href="mailto:${LINKS.email}">email me</a> and ask.</p>`; return; }
  const title = !missing.length ? `I've used ${all === 1 ? 'that' : all === 2 ? 'both' : `all ${all}`}.`
    : found.length ? `I've used ${found.length} of the ${all} skills I can see there.` : `Not yet. ${words(missing)} ${missing.length > 1 ? "aren't" : "isn't"} on my list.`;
  out.innerHTML = `<h3>${title}</h3>` + (found.length ? `<ul class="ev">${found.map(({ k, by }) =>
    `<li><b>${esc(k)}</b><div>${by.slice(0, 3).map(p => `<button type="button" ${ref(p)}>${esc(p.name)}</button>`).join('') || 'On my skills list'}${by.length > 3 ? `and ${by.length - 3} more` : ''}</div></li>`).join('')}</ul>` : '')
    + (missing.length && found.length ? `<p>Not on my list yet: ${words(missing)}.</p>` : '');
}
let wait; $('#job').addEventListener('input', () => { clearTimeout(wait); wait = setTimeout(show, 200); });
const TRIES = { '.NET developer': 'C#, ASP.NET Core, Entity Framework, SQL Server, REST APIs, Docker', 'Front-end developer': 'React, TypeScript, Next.js, Tailwind CSS, HTML and CSS', 'ML engineer': 'Python, PyTorch, object detection, time-series forecasting, AWS' };
$('#tries').insertAdjacentHTML('beforeend', Object.keys(TRIES).map(t => `<button type="button">${t}</button>`).join(''));
$('#tries').addEventListener('click', e => { if (e.target.matches('button')) { $('#job').value = TRIES[e.target.textContent]; show(); } });
$('#job').value = TRIES['.NET developer']; show();

// ---------- research, skills, education ----------
$('#papers').innerHTML = PAPERS.map(p => `<li><em>${esc(p.status)}</em><div><h3>${esc(p.title)}</h3><p>${esc(p.venue)}</p>${p.project ? `<button type="button" ${ref(byName(p.project))}>See the related project</button>` : ''}</div></li>`).join('');
$('#skills').innerHTML = SKILLS.map(s => `<div><dt>${esc(s.group)}</dt><dd>${s.items.map(esc).join(', ')}</dd></div>`).join('');
$('#edu').innerHTML = EDUCATION.map(e => `<li><img src="${e.logo}" alt="" loading="lazy"><strong>${esc(e.score)}</strong><h3>${esc(e.degree)}, ${esc(e.major)}</h3><p><a href="${esc(e.link)}" target="_blank" rel="noopener">${esc(e.place)}</a></p><p>${esc(e.years)}</p></li>`).join('');

// ---------- contact ----------
$('#copy').addEventListener('click', async e => {
  const b = e.currentTarget;
  try { await navigator.clipboard.writeText(LINKS.email); b.textContent = 'Email copied'; } catch { b.textContent = 'Copy it from above'; }
  setTimeout(() => b.textContent = 'Copy email', 2000);
});
const clock = () => $('#clock').textContent = `It's ${new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dhaka', hour: 'numeric', minute: '2-digit', hour12: true })} here in Dhaka.`;
clock(); setInterval(clock, 15000);

// ---------- navigation ----------
const nav = $('.nav'), tabs = [...document.querySelectorAll('.nav nav a')];
const onScroll = () => {
  nav.classList.toggle('on', scrollY > innerHeight * .5);
  let now = null;
  tabs.forEach(a => { if ($(a.hash).getBoundingClientRect().top < innerHeight * .4) now = a; });
  tabs.forEach(a => a === now ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
};
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// ---------- snake ----------
const W = 20, H = 14, C = 32, cv = $('#snake'), g = cv.getContext('2d');
const ratio = Math.min(2, devicePixelRatio || 1);
cv.width = W * C * ratio; cv.height = H * C * ratio; g.scale(ratio, ratio);
let snake, dir, turns, food, score, mine = false, over = false, seen = false, timer;
let best = 0; try { best = +localStorage.snakeBest || 0; } catch {}
$('#best').textContent = best;
const hit = (x, y, body = snake) => x < 0 || y < 0 || x >= W || y >= H || body.some(s => s[0] === x && s[1] === y);
const feed = () => { do food = [Math.random() * W | 0, Math.random() * H | 0]; while (hit(...food)); };
function reset() { snake = [[6, 7], [5, 7], [4, 7], [3, 7]]; dir = [1, 0]; turns = []; score = 0; over = false; feed(); $('#score').textContent = 0; }
function room(x, y) {             // open squares reachable from here, so the autopilot avoids dead ends
  const done = new Set([x + y * W]), q = [[x, y]];
  while (q.length && done.size < snake.length + 8) { const [a, b] = q.pop();
    for (const [i, j] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = a + i, Y = b + j, k = X + Y * W; if (!done.has(k) && !hit(X, Y)) { done.add(k); q.push([X, Y]); } } }
  return done.size;
}
function pilot() {
  const [x, y] = snake[0];
  const ways = [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => !hit(x + a, y + b))
    .map(d => ({ d, s: Math.min(room(x + d[0], y + d[1]), snake.length + 8) * 100 - Math.abs(food[0] - x - d[0]) - Math.abs(food[1] - y - d[1]) }));
  if (ways.length) dir = ways.sort((a, b) => b.s - a.s)[0].d;
}
function draw() {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { g.fillStyle = (x + y) % 2 ? '#1a2938' : '#0f1a26'; g.fillRect(x * C, y * C, C, C); }
  g.fillStyle = '#ffcf33'; g.beginPath(); g.arc(food[0] * C + C / 2, food[1] * C + C / 2, C * .34, 0, 7); g.fill();
  snake.forEach(([x, y], i) => { g.fillStyle = i ? '#95bede' : '#fff'; g.fillRect(x * C + 2, y * C + 2, C - 4, C - 4); });
  const [x, y] = snake[0]; g.fillStyle = '#0f1a26';
  for (const s of [-1, 1]) g.fillRect(x * C + C / 2 + dir[0] * 6 + dir[1] * s * 7 - 2.5, y * C + C / 2 + dir[1] * 6 + dir[0] * s * 7 - 2.5, 5, 5);
  if (over) { g.fillStyle = '#0f1a26cc'; g.fillRect(0, 0, W * C, H * C); g.fillStyle = '#fff'; g.textAlign = 'center'; g.font = '700 46px Archivo, sans-serif'; g.fillText(`You scored ${score}`, W * C / 2, H * C / 2 + 14); }
}
function end() {
  if (!mine) return reset();
  over = true; mine = false; cv.classList.remove('live'); $('#start').textContent = 'Play again';
  if (score > best) { best = score; $('#best').textContent = best; try { localStorage.snakeBest = best; } catch {} }
}
function step() {
  if (mine) { while (turns.length) { const t = turns.shift(); if (t[0] !== -dir[0] || t[1] !== -dir[1]) { dir = t; break; } } } else pilot();
  const h = [snake[0][0] + dir[0], snake[0][1] + dir[1]], eat = h[0] === food[0] && h[1] === food[1];
  if (hit(...h, eat ? snake : snake.slice(0, -1))) end();
  else { snake.unshift(h); if (eat) { score++; $('#score').textContent = score; if (snake.length === W * H) end(); else feed(); } else snake.pop(); }
  draw();
}
const run = () => { clearInterval(timer); if (seen && !over && !document.hidden && (mine || !calm)) timer = setInterval(() => { step(); if (over) clearInterval(timer); }, 120); };
const steer = (x, y) => { if (mine && turns.length < 3) turns.push([x, y]); };
$('#start').addEventListener('click', () => { reset(); mine = true; seen = true; $('#start').textContent = 'Restart'; cv.classList.add('live'); cv.focus({ preventScroll: true }); cv.scrollIntoView({ block: 'nearest' }); draw(); run(); });
const KEYS = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0], KeyW: [0, -1], KeyS: [0, 1], KeyA: [-1, 0], KeyD: [1, 0] };
addEventListener('keydown', e => { const k = KEYS[e.code]; if (!k || !mine || !seen || card.open || e.ctrlKey || e.metaKey || e.target.matches('textarea')) return; e.preventDefault(); steer(...k); });
let from = null;
cv.addEventListener('pointerdown', e => { from = [e.clientX, e.clientY]; });
cv.addEventListener('pointermove', e => {
  if (!from || !mine) return;
  const x = e.clientX - from[0], y = e.clientY - from[1];
  if (Math.hypot(x, y) < 22) return;
  Math.abs(x) > Math.abs(y) ? steer(Math.sign(x), 0) : steer(0, Math.sign(y)); from = [e.clientX, e.clientY];
});
addEventListener('pointerup', () => from = null);
const look = () => { const r = cv.getBoundingClientRect(), now = r.top < innerHeight && r.bottom > 0; if (now !== seen) { seen = now; run(); } };
addEventListener('scroll', look, { passive: true }); addEventListener('resize', look);
document.addEventListener('visibilitychange', run);
reset(); draw(); look();
}
