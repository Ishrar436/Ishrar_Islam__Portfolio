// The 3D background of the whole page, and the project network in the hero.
// Each dot in the network is a project from data.js. A line means two projects share technology.
// main.js calls Scene.start(canvas, options) and gets back { light(category), links(project) }.
const Scene = { start(canvas, { onPick, onHover, colors, calm }) {
  const T = THREE, hero = document.querySelector('.hero');
  const gl = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  gl.autoClear = false;
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(40, 1, .1, 200); cam.position.z = 30;
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647, span = (a, b) => a + rnd() * (b - a);
  const U = { t: { value: 0 }, s: { value: 0 }, spin: { value: 0 }, tilt: { value: .3 }, c0: { value: new T.Vector3(8, 0, 0) }, k0: { value: 1 }, fit: { value: 1 }, mouse: { value: new T.Vector2(9, 9) }, asp: { value: 1 }, px: { value: 1 }, dim: { value: 1 } };

  // ----- moving colour, different in every section -----
  const GLOW = [['#1450c8', '#0a7f8e'], ['#0b6f86', '#1a3fae'], ['#2a3bb8', '#0c6a9c'], ['#0a7a74', '#15479f'], ['#3340c4', '#0b7f94'], ['#0b7f78', '#1a48b4'], ['#1a5be0', '#0c8f8a']];
  const cA = GLOW.map(g => new T.Color(g[0]).convertLinearToSRGB()), cB = GLOW.map(g => new T.Color(g[1]).convertLinearToSRGB());
  const back = new T.Mesh(new T.PlaneGeometry(2, 2), new T.ShaderMaterial({
    depthTest: false, depthWrite: false, uniforms: { t: U.t, asp: U.asp, a: { value: new T.Color() }, b: { value: new T.Color() }, s: U.s },
    vertexShader: 'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
    fragmentShader: `varying vec2 v;uniform float t,asp,s;uniform vec3 a,b;
      float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){vec2 p=vec2(v.x*asp,v.y)*1.15+vec2(s*.55,-s*.4);
        vec2 w=vec2(n(p*1.3+t*.05),n(p*1.3+vec2(5.2,1.3)-t*.04));
        float f=n(p*1.1+w*2.2+t*.03),g=n(p*1.5-w*1.9+vec2(3.,7.)-t*.035);
        vec3 c=vec3(.02,.032,.066);
        c=mix(c,a,smoothstep(.42,.95,f)*.62);c=mix(c,b,smoothstep(.45,.98,g)*.6);
        c+=a*pow(max(0.,1.-abs(f-g)*7.),3.)*.11;
        c+=(h(gl_FragCoord.xy+fract(t))-.5)/110.;
        gl_FragColor=vec4(c,1.);}` }));
  back.frustumCulled = false; back.renderOrder = -2; scene.add(back);

  // ----- one cloud of points that takes a new shape in each section -----
  const N = 9000, shape = f => { const a = new Float32Array(N * 3); for (let i = 0; i < N; i++) a.set(f(i), i * 3); return a; };
  const layers = [5, 8, 10, 8, 4].map((n, i) => [...Array(n)].map((_, j) => [-20 + i * 10, (j - (n - 1) / 2) * 2.25, -5 + ((j * 7 + i * 3) % 5 - 2) * 1.3]));
  const wires = layers.slice(0, -1).flatMap((l, i) => l.flatMap((a, j) => [0, 1, 2].map(k => [a, layers[i + 1][(j * 2 + k * 3 + i) % layers[i + 1].length]])));
  const glyph = (() => { const c = document.createElement('canvas'); c.width = 360; c.height = 180; const g = c.getContext('2d', { willReadFrequently: true }); g.font = '700 170px Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('</>', 180, 92);
    const d = g.getImageData(0, 0, 360, 180).data, o = []; for (let y = 0; y < 180; y += 2) for (let x = 0; x < 360; x += 2) if (d[(y * 360 + x) * 4 + 3] > 120) o.push([x, y]); return o; })();
  const shapes = [
    i => { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), a = i * 2.39996, R = i % 9 ? 5 : span(5.2, 6.6); return [Math.cos(a) * r * R, y * R, Math.sin(a) * r * R]; },
    i => { if (i % 3 === 0) { const q = layers[i % 5][rnd() * layers[i % 5].length | 0], a = span(0, 6.283), z = span(-1, 1), r = Math.sqrt(1 - z * z) * .42; return [q[0] + Math.cos(a) * r, q[1] + Math.sin(a) * r, q[2] + z * .42]; } const [A, B] = wires[i % wires.length], t = rnd(); return A.map((v, k) => v + (B[k] - v) * t); },
    i => [(i % 120 - 59.5) * .62, -7.5, 14 - (i / 120 | 0) * .75],
    i => [(i % 24 - 11.5) * 2.5, ((i / 24 | 0) % 15 - 7) * 2.1, 8 - (i / 360 | 0) * 2.3],
    i => { const x = (i % 120 - 59.5) * .46, z = 14 - (i / 120 | 0) * .52, k = z + 4, e = (a, b, w) => Math.exp(-((x - a) ** 2 + (k - b) ** 2) / w); return [x, -5.5 + .011 * (x * x + k * k) - 7 * e(9, 0, 22) - 4.5 * e(-9, -4, 16) + 3.2 * e(-1, -8, 26) + Math.sin(x * .5) * .35, z - 4]; },
    i => { const t = i / N * 6.2832, r = 9 + 3.4 * Math.cos(3 * t), a = span(0, 6.283), d = .75 * Math.sqrt(rnd()); return [r * Math.cos(2 * t) + Math.cos(a) * d, r * Math.sin(2 * t) * .8 + Math.sin(a) * d, 3.4 * Math.sin(3 * t) - 7 + span(-.6, .6)]; },
    i => { const [x, y] = glyph[rnd() * glyph.length | 0]; return [(x - 180) * .066 + 9.5, (90 - y) * .066 - 4.6, span(-.9, .9)]; },
  ];
  const geo = new T.BufferGeometry();
  shapes.forEach((f, i) => geo.setAttribute(i ? 'p' + i : 'position', new T.BufferAttribute(shape(f), 3)));
  geo.setAttribute('r', new T.BufferAttribute(new Float32Array(N).map(rnd), 1));
  const cloud = new T.Points(geo, new T.ShaderMaterial({
    transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: U,
    vertexShader: `attribute vec3 p1,p2,p3,p4,p5,p6;attribute float r;uniform float t,s,spin,tilt,k0,fit,asp,px;uniform vec3 c0;uniform vec2 mouse;varying float a,c;
      float w(float i){return smoothstep(0.,1.,clamp((s-i)*1.7-r*.7,0.,1.));}
      vec3 turn(vec3 p,float y,float x){p=vec3(p.x*cos(y)+p.z*sin(y),p.y,-p.x*sin(y)+p.z*cos(y));return vec3(p.x,p.y*cos(x)-p.z*sin(x),p.y*sin(x)+p.z*cos(x));}
      void main(){
        vec3 q=turn(position*(1.+.025*sin(t*1.3+position.y*1.6)),spin,tilt)*k0+c0;
        vec3 b=p2;b.y+=sin(b.x*.32+t*.7)*1.1+cos(b.z*.42+t*.55)*1.2;
        vec3 e=turn(p5+vec3(0,0,7),t*.12,.25)-vec3(0,0,7);
        vec3 f=vec3(fit,1.,1.);
        q=mix(q,p1*f,w(0.));q=mix(q,b,w(1.));q=mix(q,turn(p3,sin(t*.1)*.12+.2,.12),w(2.));q=mix(q,p4*f,w(3.));q=mix(q,e*mix(1.,fit,.5),w(4.));q=mix(q,turn(p6-vec3(9.5,-4.6,0.),sin(t*.4)*.25,0.)*(fit<.6?.36:mix(1.,fit,.75))+(fit<.6?vec3(2.3,-9.,0.):vec3(9.5*fit,-4.6,0.)),w(5.));
        q+=vec3(sin(t*.6+r*50.),cos(t*.5+r*70.),sin(t*.4+r*90.))*.05;
        vec4 m=modelViewMatrix*vec4(q,1.);gl_Position=projectionMatrix*m;
        vec2 d=(gl_Position.xy/gl_Position.w-mouse)*vec2(asp,1.);float l=length(d);
        gl_Position.xy+=normalize(d+1e-4)/vec2(asp,1.)*smoothstep(.26,0.,l)*.055*gl_Position.w;
        gl_PointSize=(r>.97?4.6:2.)*(1.+.45*clamp(s,0.,1.))*px*clamp(26./-m.z,.5,2.6);
        a=clamp(1.35+m.z*.021,.12,1.)*(.45+.55*r)+smoothstep(.26,0.,l)*.35;c=r;}`,
    fragmentShader: `uniform float dim;varying float a,c;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;
      vec3 k=c<.55?vec3(.36,.62,1.):c<.85?vec3(.36,.9,.84):vec3(.95,.97,1.);gl_FragColor=vec4(k,smoothstep(.5,.12,d)*a*dim);}` }));
  cloud.frustumCulled = false; scene.add(cloud);

  // ----- the network: projects, and what they share -----
  const net = new T.Group(); scene.add(net);
  const count = {}; PROJECTS.forEach(p => p.tech.forEach(t => count[t] = (count[t] || 0) + 1));
  const common = (a, b) => PROJECTS[a].tech.filter(t => PROJECTS[b].tech.includes(t));
  const order = PROJECTS.map((_, i) => i).sort((a, b) => Object.keys(colors).indexOf(PROJECTS[a].cat) - Object.keys(colors).indexOf(PROJECTS[b].cat));
  const near = PROJECTS.map(() => new Set()), pairs = [];
  const join = (i, j) => { if (!near[i].has(j)) { near[i].add(j); near[j].add(i); pairs.push([i, j]); } };
  PROJECTS.forEach((_, i) => PROJECTS.map((_, j) => [j, i === j ? 0 : common(i, j).reduce((s, t) => s + 1 / count[t], 0)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 3).forEach(([j]) => join(i, j)));
  const R = 8.3, nodes = [];
  order.forEach((i, k) => {
    const y = 1 - 2 * (k + .5) / order.length, r = Math.sqrt(1 - y * y), a = k * 2.39996 * .5, col = new T.Color(colors[PROJECTS[i].cat]);
    const pos = new T.Vector3(Math.cos(a) * r, y * .94, Math.sin(a) * r).multiplyScalar(R + span(-.7, .7)), size = .2 + Math.min(near[i].size, 8) * .026;
    const mat = new T.MeshPhysicalMaterial({ color: col, roughness: .22, metalness: .1, clearcoat: 1, emissive: col, emissiveIntensity: .35, transparent: true });
    const m = new T.Mesh(new T.SphereGeometry(size, 24, 16), mat), ring = new T.Mesh(new T.RingGeometry(size * 1.75, size * 1.95, 40), new T.MeshBasicMaterial({ color: col, transparent: true, opacity: .4, depthWrite: false, side: T.DoubleSide }));
    m.position.copy(pos); ring.position.copy(pos); net.add(m, ring); nodes[i] = { i, pos, m, ring, a: 1, at: new T.Vector3() };
  });
  scene.add(new T.HemisphereLight(0xcfe0ff, 0x10204a, 1.6)); const key = new T.DirectionalLight(0xffffff, 3); key.position.set(-10, 14, 18); scene.add(key);
  const STEP = 18, lp = [], lc = [], curves = pairs.map(([i, j]) => { const a = nodes[i].pos, b = nodes[j].pos, m = a.clone().add(b).multiplyScalar(.5); m.setLength(Math.max(m.length(), 5.4) * 1.12); return new T.QuadraticBezierCurve3(a, m, b); });
  curves.forEach(c => { const q = c.getPoints(STEP); for (let k = 0; k < STEP; k++) { lp.push(...q[k].toArray(), ...q[k + 1].toArray()); lc.push(0, 0, 0, 0, 0, 0); } });
  const lg = new T.BufferGeometry(); lg.setAttribute('position', new T.Float32BufferAttribute(lp, 3)); lg.setAttribute('color', new T.Float32BufferAttribute(lc, 3));
  const lines = new T.LineSegments(lg, new T.LineBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); net.add(lines);
  const pg = new T.BufferGeometry(); pg.setAttribute('position', new T.Float32BufferAttribute(new Float32Array(pairs.length * 3), 3));
  const pulses = new T.Points(pg, new T.PointsMaterial({ color: 0xdff3ff, size: .17, transparent: true, opacity: .9, depthWrite: false, blending: T.AdditiveBlending })); net.add(pulses);
  let hot = -1, lit = null;
  const on = i => hot >= 0 ? i === hot || near[hot].has(i) : !lit || PROJECTS[i].cat === lit;
  function paint() {
    const c = lg.attributes.color, a = new T.Color(), b = new T.Color(), o = new T.Color();
    pairs.forEach(([i, j], n) => { const hit = hot >= 0 ? i === hot || j === hot : on(i) && on(j), v = hit ? (hot >= 0 || lit ? 1 : .42) : .05; a.set(colors[PROJECTS[i].cat]); b.set(colors[PROJECTS[j].cat]);
      for (let k = 0; k < STEP; k++) for (const e of [0, 1]) { o.lerpColors(a, b, (k + e) / STEP).multiplyScalar(v); c.setXYZ((n * STEP + k) * 2 + e, o.r, o.g, o.b); } });
    c.needsUpdate = true;
  }
  paint();

  // ----- names beside a few projects, so the network reads at a glance -----
  const tags = ['Road Sign Detection (YOLO)', 'Food Price Ensemble', 'Dhaka Tesla Pool', 'Counselor Hub', 'The Girl Who Kept the Light', 'Aether Vanguard', 'Pac AI Chatbot', 'ZeroHunger'].map(n => PROJECTS.findIndex(p => p.name === n)).filter(i => i >= 0)
    .map(i => { const el = document.createElement('span'); el.className = 'tag'; el.textContent = PROJECTS[i].name; hero.append(el); return { i, el }; });

  // ----- view -----
  let W = 1, H = 1, wide = true, spin = -.4, tilt = .3, vel = 0, mx = 0, my = 0, sx = 0, sy = 0, drag = null, moved = 0, last = 0, sharp = 1.5, slow = 0, seen = 0, stops = [], home = new T.Vector3();
  const SECTIONS = ['.hero', '#about', '#work', '#all', '#research', '#play', '#contact'].map(s => document.querySelector(s));
  const measure = () => { stops = SECTIONS.map(e => { const r = e.getBoundingClientRect(), top = r.top + scrollY; return [top - H * .35, top + Math.max(0, r.height - H * .75)]; });
    const z = stops.length - 1, end = document.documentElement.scrollHeight - H * 1.12; if (stops[z][0] > end) { stops[z][0] = end; stops[z - 1][1] = Math.min(stops[z - 1][1], end - H * .3); } };
  const size = () => {
    W = document.documentElement.clientWidth; H = innerHeight; wide = W > 860;
    const pr = Math.min(devicePixelRatio || 1, sharp); gl.setPixelRatio(pr); gl.setSize(W, H, false); U.px.value = pr; U.asp.value = cam.aspect = W / H; cam.updateProjectionMatrix();
    const half = 10.92, hw = half * W / H; U.fit.value = Math.min(1, hw / 19);
    if (wide) { home.set(hw * .405, .3, 0); U.k0.value = Math.min(1, hw * .5 / 9); }
    else {   // fit the network between the introduction and the note under it
      const box = hero.getBoundingClientRect().top, a = hero.querySelector('.acts').getBoundingClientRect().bottom - box, b = hero.querySelector('.legend').getBoundingClientRect().top - box, u = half * 2 / H;
      home.set(0, half - (a + b) / 2 * u, 0); U.k0.value = Math.max(.25, Math.min(hw * .85, (b - a) / 2 * u * 1.02) / 9.2);
    }
    measure();
  };
  const where = () => { let v = 0; for (let i = 1; i < stops.length; i++) { const a = stops[i - 1][1], b = Math.max(a + 1, stops[i][0] + H * .1); v += Math.min(1, Math.max(0, (scrollY - a) / (b - a))); } return v; };
  const pick = e => { let best = -1, d = e.pointerType === 'touch' ? 34 : 24; const y = e.clientY; nodes.forEach(n => { const k = Math.hypot(n.at.x - e.clientX, n.at.y - y) + (n.at.z > home.z ? 0 : 8); if (k < d) { d = k; best = n.i; } }); return best; };
  const free = e => hero.contains(e.target) && !e.target.closest('a,button') && scrollY < H * .8;
  const hover = i => { if (i === hot) return; hot = i; hero.style.cursor = i < 0 ? '' : 'pointer'; if (i < 0) onHover(null); paint(); };
  hero.addEventListener('pointerdown', e => { if (!free(e)) return; drag = [e.clientX, e.clientY]; moved = 0; });
  addEventListener('pointermove', e => {
    if (e.pointerType !== 'touch') { mx = e.clientX / W * 2 - 1; my = 1 - e.clientY / H * 2; U.mouse.value.set(mx, my); }
    if (drag) { const dx = e.clientX - drag[0], dy = e.clientY - drag[1]; moved += Math.abs(dx) + Math.abs(dy); vel = dx * .005; spin += vel; if (e.pointerType !== 'touch') tilt = Math.max(-.7, Math.min(.9, tilt + dy * .004)); drag = [e.clientX, e.clientY]; }
    else if (e.pointerType !== 'touch') hover(free(e) ? pick(e) : -1);
  });
  addEventListener('pointerup', e => { if (drag && moved < 8) { const i = pick(e); if (i >= 0) onPick(PROJECTS[i]); } drag = null; });
  addEventListener('pointercancel', () => drag = null);
  document.documentElement.addEventListener('pointerleave', () => { U.mouse.value.set(9, 9); mx = my = 0; hover(-1); });

  const v3 = new T.Vector3(), DIM = [1, .5, 1.25, 1.05, 1.3, 1.1, 1.3];
  const blend = (arr, s) => { const i = Math.min(arr.length - 1, Math.floor(s)), j = Math.min(arr.length - 1, i + 1); return [arr[i], arr[j], s - i]; };
  function frame(now = 0) {
    const dt = Math.min(.05, Math.max(0, (now - last) / 1000)); last = now; if (!calm) U.t.value += dt;
    if (!drag) { vel *= .94; spin += vel + (calm || hot >= 0 ? 0 : dt * .07); }
    const goal = where(); U.s.value += (goal - U.s.value) * (calm || !dt ? 1 : 1 - Math.exp(-dt * 5)); const s = U.s.value;
    sx += (mx - sx) * .04; sy += (my - sy) * .04; if (!calm) { cam.position.x = sx * 1.1; cam.position.y = sy * .7; cam.lookAt(0, 0, 0); }
    let [a, b, k] = blend(cA, s); back.material.uniforms.a.value.lerpColors(a, b, k); [a, b, k] = blend(cB, s); back.material.uniforms.b.value.lerpColors(a, b, k);
    [a, b, k] = blend(DIM, s); U.dim.value = (a + (b - a) * k) * (wide ? 1 : 1 - .45 * Math.min(1, s));
    U.spin.value = spin; U.tilt.value = tilt;
    const up = scrollY / H * 21.84; U.c0.value.set(home.x, home.y + up, 0);
    net.visible = scrollY < H * 1.1;
    if (net.visible) {
      net.position.copy(U.c0.value); net.rotation.set(tilt, spin, 0); net.scale.setScalar(U.k0.value); net.updateMatrixWorld(); cam.updateMatrixWorld();
      nodes.forEach(n => {
        v3.copy(n.pos).applyMatrix4(net.matrixWorld); const z = v3.z; v3.project(cam); n.at.set((v3.x + 1) / 2 * W, (1 - v3.y) / 2 * H, z);
        const front = .55 + .45 * Math.max(-1, Math.min(1, z / 6)), want = on(n.i) ? Math.max(.22, front) : .1; n.a += (want - n.a) * .15; n.m.material.opacity = n.a;
        const big = n.i === hot ? 1.7 : 1; n.m.scale.setScalar(n.m.scale.x + (big - n.m.scale.x) * .2); n.ring.scale.copy(n.m.scale); n.ring.material.opacity = n.a * .5; n.ring.quaternion.copy(net.quaternion).invert().multiply(cam.quaternion);
      });
      const pp = pg.attributes.position; curves.forEach((c, i) => { const [x, y] = pairs[i]; if (hot >= 0 ? x !== hot && y !== hot : !(on(x) && on(y))) { pp.setXYZ(i, 0, 0, 0); return; } c.getPoint((U.t.value * .16 + i * .37) % 1, v3); pp.setXYZ(i, v3.x, v3.y, v3.z); }); pp.needsUpdate = true;
      tags.forEach(({ i, el }) => { const n = nodes[i]; el.style.translate = `${n.at.x + 24}px ${n.at.y + scrollY - 12}px`; el.style.opacity = hot >= 0 || !on(i) ? 0 : Math.max(0, Math.min(1, (n.at.z - 1.5) / 3)); });
      if (hot >= 0) onHover(PROJECTS[hot], nodes[hot].at.x, nodes[hot].at.y + scrollY, near[hot].size);
    }
    gl.clear(); gl.render(scene, cam);
  }
  // On a slow device, draw fewer pixels.
  let live = false;
  const loop = now => { if (!live) return; const gap = now - last; if (gap < 250) { seen++; if (gap > 26) slow++; } if (seen >= 60) { if (slow > 35 && sharp > .8) { sharp -= .35; size(); } seen = slow = 0; } frame(now); requestAnimationFrame(loop); };
  const wake = () => { if (document.hidden) live = false; else if (!live) { live = true; last = performance.now(); requestAnimationFrame(loop); } };
  size(); U.s.value = where(); frame(last); wake();
  addEventListener('resize', () => { size(); frame(last); }); document.addEventListener('visibilitychange', wake); document.fonts?.ready.then(size);
  new ResizeObserver(measure).observe(document.body);
  return { light: c => { lit = c; paint(); }, gl, frame };
} };
