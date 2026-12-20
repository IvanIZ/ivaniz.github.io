/*!
 * Orbit / homepage robot vacuum for Ninghan Zhong
 * Adapted from the standalone "Pip and Orbit" demo: about half the size, no face.
 * It roams the side margins and now and then drives over to circle the cursor.
 * Original SVG artwork, zero dependencies. Homepage (.nz-home) only.
 * It is drawn behind the page content, so it never covers text or takes clicks.
 */
(() => {
  "use strict";

  const home = document.querySelector(".nz-home");
  if (!home || document.getElementById("nz-orbit")) return;

  const SETTINGS = {
    size: 0.525, // 1 = the size in the original demo
    minRadius: 21, // px; with less margin than this needs, the robot hides
    firstVisit: 5, // seconds before it may first visit the cursor
    visitEvery: [9, 18], // seconds between visits, picked at random
    stayOnSide: 0.7, // chance that a trip stays in the same margin
  };
  const REACH = 1.27; // body plus side brush, in body radii

  const style = document.createElement("style");
  style.id = "nz-orbit-style";
  style.textContent = `
    #nz-orbit {position:fixed; inset:0; z-index:-1; overflow:hidden; pointer-events:none; user-select:none;}
    #nz-orbit svg {position:absolute; left:0; top:0; width:268px; height:268px; max-width:none;
      display:block; transform-origin:0 0; will-change:transform; transition:opacity .35s ease;}
    #nz-orbit .orbit-ground {fill:#e8e6e4; opacity:.84;}
    #nz-orbit .orbit-brush {fill:#5e6060;}
    #nz-orbit .orbit-shell {fill:#d8ccb6;}
    #nz-orbit .orbit-lid {fill:#f4ecdc;}
    #nz-orbit .orbit-switch {fill:#9b1c31;}
    html[data-theme="dark"] #nz-orbit .orbit-ground {fill:#0c0b0b;}
    html[data-theme="dark"] #nz-orbit .orbit-brush {fill:#929091;}
    html[data-theme="dark"] #nz-orbit .orbit-shell {fill:#b9ad98;}
    html[data-theme="dark"] #nz-orbit .orbit-lid {fill:#ece3d2;}
    /* Dark mode has light text, so dim the cream body while it passes behind the content. */
    html[data-theme="dark"] #nz-orbit[data-over="true"] svg {opacity:.35;}
    @media print {#nz-orbit {display:none;}}
  `;
  document.head.appendChild(style);

  const blade = (turn) => `<rect x="-7" y="-8" rx="7" width="50" height="16" transform="rotate(${turn})"/>`;
  const host = document.createElement("div");
  host.id = "nz-orbit";
  host.setAttribute("aria-hidden", "true");
  host.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-134 -134 268 268" focusable="false">
      <ellipse class="orbit-ground" cy="48" rx="120" ry="25"/>
      <g transform="translate(77 41) scale(1 .6)">
        <g class="orbit-brush">${blade(0)}${blade(120)}${blade(240)}</g>
      </g>
      <path class="orbit-shell" d="M-100-19H100V19A100 37 0 0 1-100 19Z"/>
      <ellipse class="orbit-lid" cy="-19" rx="100" ry="37"/>
      <ellipse class="orbit-switch" cy="-19" rx="16" ry="6.5"/>
    </svg>`;
  document.body.appendChild(host);

  const svg = host.querySelector("svg");
  const brush = host.querySelector(".orbit-brush");

  const { PI, sin, cos, atan2, hypot } = Math;
  const TAU = PI * 2;
  const clamp = (n, a, b) => Math.max(a, Math.min(n, b));
  const rand = (a, b) => a + Math.random() * (b - a);
  const dist = (a, b) => hypot(a.x - b.x, a.y - b.y);
  const add = (p, a, d) => ({ x: p.x + cos(a) * d, y: p.y + sin(a) * d });
  const wrap = (a) => atan2(sin(a), cos(a));
  const fmt = (v) => Math.round(100 * v) / 100;
  const safe = (p) => ({ x: clamp(p.x, box.l, box.r), y: clamp(p.y, box.t, box.b) });

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");

  let w, h, R, box, lanes, edges, cruise; // layout: body radius, travel bounds, the two margins, content edges, base speed
  let visible = false;
  let time = 0;
  let frame = 0;
  let last = 0;
  let pos = null;
  let angle = -PI * 0.5;
  let speed = 0;
  let spin = -36;
  let phase = "rest"; // rest, roam, approach, orbit
  let path = null;
  let circle = null;
  let turn = 1;
  let startAt = 1.25;
  let visitAfter = SETTINGS.firstVisit;
  let cursor = null; // last mouse position; "fresh" until the robot has visited it

  const setPhase = (name) => {
    phase = name;
    host.dataset.phase = name;
  };

  function layout() {
    const oldW = w;
    const oldH = h;
    w = document.documentElement.clientWidth;
    h = window.innerHeight;
    const content = home.getBoundingClientRect();
    const margin = Math.min(content.left, w - content.right);
    const nav = document.getElementById("navbar");
    const top = nav ? nav.offsetHeight : 0;

    // The demo showed the robot in half of the window's width and 88% of its height.
    const demoSize = clamp(Math.min(w * 0.165, h * 0.22), 106, 232);
    R = Math.min((demoSize * SETTINGS.size) / 2, (margin - 10) / (2 * REACH));
    visible = mouse.matches && R >= SETTINGS.minRadius && h - top > R * 6;
    host.style.display = visible ? "block" : "none";
    if (!visible) {
      pos = path = circle = null;
      return;
    }

    const pad = R * REACH + 5;
    box = { l: pad, r: w - pad, t: top + pad, b: h - pad };
    lanes = [
      [pad, content.left - pad],
      [content.right + pad, w - pad],
    ];
    edges = [content.left, content.right];
    cruise = clamp(Math.min(w, h) * 0.153, 74, 185) * 0.8;
    // Start bottom left: the robot arm stands at the bottom right.
    pos = pos ? safe({ x: (pos.x * w) / oldW, y: (pos.y * h) / oldH }) : { x: lanes[0][0], y: box.b };
    path = circle = null;
    speed = 0;
    startAt = time + (oldW ? 0.28 : 1.25);
    setPhase("rest");
    render(0);
  }

  // Arc-length lookup on a cubic keeps travel even through bends. Every
  // control point is inside the padded window, so the curve is too.
  function drive(end, endAngle, velocity, name) {
    const D = dist(pos, end);
    const handle = Math.min(D * 0.42, R * 1.65);
    const a = { ...pos };
    const b = safe(add(pos, angle, handle));
    const d = safe(end);
    const c = safe(add(d, endAngle, -Math.min(handle, D * 0.36)));
    const at = (t) => {
      const u = 1 - t;
      const [A, B, C, E] = [u * u * u, 3 * u * u * t, 3 * u * t * t, t * t * t];
      return { x: A * a.x + B * b.x + C * c.x + E * d.x, y: A * a.y + B * b.y + C * c.y + E * d.y };
    };
    const table = [0];
    let prev = a;
    for (let i = 1; i <= 48; i++) {
      const sample = at(i / 48);
      table.push(table[i - 1] + dist(prev, sample));
      prev = sample;
    }
    path = { at, table, walked: 0, index: 1, velocity, endAngle };
    setPhase(name);
  }

  // Pick a far, easy-to-reach spot in one of the margins.
  function roam() {
    circle = null;
    const side = pos.x < w / 2 ? 0 : 1;
    const lane = Math.random() < SETTINGS.stayOnSide ? side : 1 - side;
    const footer = document.querySelector("footer");
    const floor = Math.max(box.t, Math.min(box.b, (footer ? footer.getBoundingClientRect().top : h) - R * REACH));
    const arm = document.getElementById("nz-yam-scene");
    const armBox = arm && arm.getBoundingClientRect(); // empty while the arm is hidden
    const ceiling = armBox && armBox.width ? clamp(armBox.top, box.t, floor) : floor;

    let dest;
    let best = -Infinity;
    for (let i = 0; i < 12; i++) {
      const p = { x: rand(...lanes[lane]), y: rand(box.t, lane ? ceiling : floor) };
      const d = dist(pos, p);
      const bend = Math.abs(wrap(atan2(p.y - pos.y, p.x - pos.x) - angle));
      const score = Math.min(d, Math.min(w, h) * 0.64) - bend * R * 0.82 + rand(0, R);
      if (score > best) {
        best = score;
        dest = p;
      }
    }
    drive(dest, atan2(dest.y - pos.y, dest.x - pos.x) + rand(-0.7, 0.7), cruise, "roam");
  }

  // A video or photo under the cursor would hide the robot, so wait for a better moment.
  const overMedia = () => {
    const el = document.elementFromPoint(cursor.x, cursor.y);
    return !!(el && el.closest("video, img"));
  };

  const centerFor = (p, r) => ({ x: clamp(p.x, box.l + r, box.r - r), y: clamp(p.y, box.t + r, box.b - r) });

  // Join a circle around the cursor on whichever side needs the gentlest turn.
  function visitCursor() {
    const max = Math.min(box.r - box.l, box.b - box.t) / 2;
    const room = Math.min(cursor.x - box.l, box.r - cursor.x, cursor.y - box.t, box.b - cursor.y);
    const base = Math.min(max, clamp(R * 1.87, 66, 140));
    // Near an edge, tighten the circle first, then move it inward only as far as necessary.
    const r = Math.min(base, Math.max(Math.min(max, R * REACH), room));
    const center = centerFor(cursor, r);
    const d = dist(pos, center);
    const away = atan2(pos.y - center.y, pos.x - center.x);
    let choice;
    for (const sign of [-1, 1]) {
      const a = d > r + 0.1 ? away + sign * Math.acos(r / d) : d < r * 0.42 ? angle - sign * 0.5 : away + sign * 1.08;
      const entry = add(center, a, r);
      const tangent = a + sign * PI * 0.5;
      const heading = atan2(entry.y - pos.y, entry.x - pos.x);
      const score = Math.abs(wrap(heading - angle)) + 0.3 * Math.abs(wrap(tangent - heading)) + (sign === turn ? 0 : 0.06);
      if (!choice || score < choice.score) choice = { a, sign, score, tangent, entry };
    }
    turn = choice.sign;
    const quick = Math.max(cruise * 1.85, dist(pos, choice.entry) / 2.16, circle ? circle.quick : 0);
    circle = {
      ...choice,
      center,
      r,
      quick,
      swept: 0,
      velocity: (TAU * r) / clamp((TAU * r) / Math.max(cruise * 2.05, 135), 2.7, 4.65),
      focus: { x: cursor.x, y: cursor.y },
      planned: time,
      since: circle ? circle.since : time,
    };
    drive(choice.entry, choice.tangent, quick, "approach");
  }

  function endVisit(wait) {
    visitAfter = time + wait;
    if (cursor) cursor.fresh = false;
    roam();
  }

  const easeSpeed = (target, dt) => {
    speed += (target - speed) * (1 - Math.exp(-dt * 7));
    return speed * dt;
  };

  function move(dt) {
    if (!circle && cursor && cursor.fresh && time >= visitAfter) {
      if (overMedia()) visitAfter = time + 0.5;
      else visitCursor();
    }

    if (phase === "rest") {
      if (time >= startAt) roam();
      return;
    }

    if (phase === "orbit") {
      const c = circle;
      if (cursor) {
        // Drift along with a slow cursor; lose interest in one that darts away.
        const goal = centerFor(cursor, c.r);
        const gap = dist(goal, c.center);
        if (gap > c.r * 2.2) return endVisit(rand(3, 6));
        const drift = Math.min(gap * (1 - Math.exp(-dt * 3)), cruise * 1.6 * dt);
        if (gap > 0.01) c.center = add(c.center, atan2(goal.y - c.center.y, goal.x - c.center.x), drift);
      }
      c.swept = Math.min(TAU, c.swept + easeSpeed(c.velocity, dt) / c.r);
      const a = c.a + c.sign * c.swept;
      pos = safe(add(c.center, a, c.r));
      angle += wrap(a + (c.sign * PI) / 2 - angle) * (1 - Math.exp(-dt * 19));
      if (c.swept >= TAU) endVisit(rand(...SETTINGS.visitEvery));
      return;
    }

    if (phase === "approach") {
      if (!cursor || time - circle.since > 6) return endVisit(rand(3, 6));
      if (dist(cursor, circle.focus) > 20 && time - circle.planned > 0.12) visitCursor();
    }

    const q = path;
    const length = q.table[48];
    q.walked = Math.min(length, q.walked + easeSpeed(q.velocity, dt));
    while (q.index < 48 && q.table[q.index] < q.walked) q.index++;
    const before = q.table[q.index - 1];
    const part = (q.walked - before) / Math.max(0.0001, q.table[q.index] - before);
    const t = (q.index - 1 + part) / 48;
    const next = q.at(t);
    const ahead = q.at(Math.min(1, t + 0.035));
    const heading = t > 0.998 ? q.endAngle : atan2(ahead.y - next.y, ahead.x - next.x);
    angle += wrap(heading - angle) * (1 - Math.exp(-dt * 12));
    pos = next;
    if (q.walked >= length) {
      path = null;
      if (circle) setPhase("orbit");
      else {
        speed = 0;
        startAt = time + rand(0.13, 0.46);
        setPhase("rest");
      }
    }
  }

  // The vacuum stays level on the floor. Only the side brush spins.
  function render(dt) {
    const scale = R / 100;
    svg.style.transform = `translate3d(${fmt(pos.x - 134 * scale)}px,${fmt(pos.y - 134 * scale)}px,0) scale(${scale})`;
    host.dataset.over = pos.x + R * REACH > edges[0] && pos.x - R * REACH < edges[1];
    if (phase !== "rest") spin = (spin + dt * 246) % 360;
    brush.setAttribute("transform", `rotate(${fmt(spin)})`);
  }

  const schedule = () => {
    if (!frame && visible && !reduce.matches && !document.hidden) frame = requestAnimationFrame(tick);
  };
  function tick(now) {
    frame = 0;
    if (!visible || reduce.matches || document.hidden) {
      last = 0;
      return;
    }
    const dt = last ? clamp((now - last) / 1000, 0, 0.05) : 1 / 60;
    last = now;
    time += dt;
    move(dt);
    render(dt);
    schedule();
  }

  const refresh = () => {
    layout();
    schedule();
  };
  const forget = () => {
    cursor = null;
  };
  document.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || e.isPrimary === false) return;
      const moved = !cursor || hypot(e.clientX - cursor.x, e.clientY - cursor.y) > 0;
      cursor = { x: e.clientX, y: e.clientY, fresh: moved || cursor.fresh };
    },
    { passive: true }
  );
  document.documentElement.addEventListener("pointerleave", forget, { passive: true });
  window.addEventListener("blur", forget);
  window.addEventListener("resize", refresh, { passive: true });
  document.addEventListener("visibilitychange", () => {
    last = 0;
    schedule();
  });
  reduce.addEventListener("change", schedule);
  mouse.addEventListener("change", refresh);

  refresh();
})();
