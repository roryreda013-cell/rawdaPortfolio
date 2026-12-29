/* كود عرض الموقع. غالباً مش هتحتاجي تعدلي فيه: المحتوى كله في data.js */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const params = new URLSearchParams(location.search);
const slot = (text) => (SITE.showPlaceholders ? `<p class="slot">To be added: ${esc(text)}</p>` : "");
const link = (slug) => `project.html?id=${encodeURIComponent(slug)}`;
const fileUrl = (slug, name) => encodeURIComponent(name); // all files sit next to index.html
const chips = (list) => `<ul class="chips">${list.map((t) => `<li class="chip">${esc(t)}</li>`).join("")}</ul>`;
const heading = (eyebrow, title, text, tag = "h2") =>
  `<p class="eyebrow">${eyebrow}</p><${tag}>${title}</${tag}>${text ? `<p>${text}</p>` : ""}`;

function socials() {
  const l = SITE.links;
  return `<div class="row">${[["Email", l.email && "mailto:" + l.email], ["LinkedIn", l.linkedin], ["GitHub", l.github], ["Freelance profile", l.freelance]]
    .map(([name, href]) => href
      ? `<a class="btn" href="${esc(href)}" target="_blank" rel="noreferrer">${name}</a>`
      : SITE.showPlaceholders ? `<span class="slot">${name}: link to be added</span>` : "").join("")}</div>`;
}

/* ---------- drawings used until a project has a thumbnail ---------- */
function motif(kind) {
  const r = (i) => Math.abs((Math.sin(i * 12.9898) * 43758.5453) % 1);
  const dots = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
  const art = {
    embedding: () => dots(54, (i) => `<circle cx="${60 + (i % 3) * 100 + (r(i) - .5) * 80}" cy="${[60, 110, 70][i % 3] + (r(i + 99) - .5) * 80}" r="5" fill="${["#a99bcb", "#d48baa", "#f8f7fa"][i % 3]}"/>`),
    bands: () => dots(13, (i) => `<rect x="${50 + i * 11}" y="${22 + i * 4}" width="110" height="90" rx="6" fill="#8578c4" fill-opacity=".2" stroke="#fff" stroke-opacity=".45"/>`),
    bars: () => [50, 74, 62, 98, 86, 120, 138].map((h, i) => `<rect x="${40 + i * 36}" y="${160 - h}" width="24" height="${h}" rx="4" fill="${i === 6 ? "#d48baa" : "#a99bcb"}"/>`).join(""),
    scatter: () => dots(70, (i) => `<circle cx="${30 + r(i) * 260}" cy="${155 - r(i) * 80 - r(i + 7) * 60}" r="${2 + r(i + 3) * 5}" fill="${i % 3 ? "#a99bcb" : "#d48baa"}"/>`),
    schema: () => `<g fill="none" stroke="#a99bcb" stroke-width="2"><path d="M120 60H190M120 75C160 75 150 135 190 135"/><rect x="40" y="40" width="80" height="60" rx="6"/><rect x="190" y="30" width="80" height="60" rx="6"/><rect x="190" y="105" width="80" height="60" rx="6"/></g>`,
    maze: () => `<g fill="none" stroke-width="6" stroke-linecap="round"><path stroke="#a99bcb" d="M60 30H260V150H60ZM100 30V110M140 70V150M140 70H220M180 110H260M220 30V70"/><path stroke="#d48baa" d="M78 45V130H120V50H200V92H160V130H242"/></g>`,
  };
  return `<svg class="cover" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${(art[kind] || art.scatter)()}</svg>`;
}
const cover = (p) => (p.thumbnail ? `<img class="cover" src="${fileUrl(p.slug, p.thumbnail)}" alt="">` : motif(p.motif));
const card = (p) => `<article class="card lift project">${cover(p)}<div class="body">
  <p class="eyebrow">${esc(p.categories[0])}</p><h3><a href="${link(p.slug)}">${esc(p.title)}</a></h3>
  <p>${esc(p.summary)}</p><p class="why"><b>Why it matters:</b> ${esc(p.whyItMatters)}</p>${chips(p.technologies.slice(0, 5))}</div></article>`;

/* ---------- sections ---------- */
const hero = () => `<section class="paper"><div class="wrap two"><div>
  <div class="row">${SITE.photo ? `<img class="avatar" src="${esc(SITE.photo)}" alt="${esc(SITE.name)}">` : `<span class="avatar" role="img" aria-label="Photo placeholder">RM</span>`}
    <div><b>${esc(SITE.name)}</b><br>${esc(SITE.location)}</div></div>
  <p class="eyebrow">${esc(SITE.title)}</p><h1>${esc(SITE.heroHeading)}</h1><p>${esc(SITE.heroText)}</p>
  <div class="row"><a class="btn primary" href="projects.html">Explore My Work</a><a class="btn" href="contact.html">Let's Work Together</a>
  ${SITE.cv ? `<a class="btn" href="${esc(SITE.cv)}" download>Download CV</a>` : `<a class="btn" href="cv.html">Download CV</a>`}</div></div>
  <figure class="lab" id="lab"></figure></div></section>`;

const about = () => `<section id="about"><div class="wrap">${heading("About me", "Statistics first, then code.")}
  ${SITE.about.map((t) => `<p>${esc(t)}</p>`).join("")}<p><b>Career direction:</b> ${SITE.path.map(esc).join(" → ")}</p>${chips(SITE.interests)}
  <div class="grid">${SITE.principles.map((p, i) => `<div class="card lift"><p class="eyebrow">0${i + 1}</p><h3>${esc(p.title)}</h3><p>${esc(p.text)}</p></div>`).join("")}</div></div></section>`;

const services = () => `<section id="services"><div class="wrap">${heading("Work with me", "Have a Data Challenge? Let's Solve It.", "Freelance help for businesses and teams.")}
  <div class="grid">${SERVICES.map((s) => `<div class="card lift"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><p><b>Value:</b> ${esc(s.value)}</p><a href="contact.html?type=${encodeURIComponent(s.title)}">Request this</a></div>`).join("")}</div></div></section>`;

const skillsSection = () => `<section id="skills" class="dark"><div class="wrap">${heading("Technical skills", "A toolkit you can trace to real work.", "Select a skill to see which projects use it.")}
  <div class="grid">${SKILLS.map((g) => `<div class="group"><h3>${esc(g.group)}</h3><div class="row">${g.items.map((s) => `<button class="skill" aria-pressed="false">${esc(s)}</button>`).join("")}</div></div>`).join("")}</div>
  <div class="card" id="applied" aria-live="polite" style="margin-top:1rem"></div></div></section>`;

const journeySection = () => `<section id="journey"><div class="wrap">${heading("Experience & development", "Learning, Building &amp; Growing")}
  <ol class="timeline">${JOURNEY.map((e) => `<li><p class="eyebrow">${esc(e.type)} · ${esc(e.when)}</p><h3>${esc(e.title)}</h3><p>${esc(e.text)}</p></li>`).join("")}</ol></div></section>`;

const certs = () => `<section id="credentials"><div class="wrap">${heading("Certifications & achievements", "Credentials")}
  <div class="grid">${CERTIFICATIONS.map((c) => `<div class="card lift"><p class="eyebrow">${esc(c.issuer)}</p><h3>${esc(c.name)}</h3>
  ${[["Issued", c.date], ["Credential ID", c.credentialId]].map(([k, v]) => v ? `<p><b>${k}:</b> ${esc(v)}</p>` : SITE.showPlaceholders ? `<p><b>${k}:</b> to be added</p>` : "").join("")}
  <div class="row">${c.verifyUrl ? `<a class="btn primary" href="${esc(c.verifyUrl)}" target="_blank" rel="noreferrer">Verify</a>` : ""}${c.file ? `<a class="btn" href="${encodeURIComponent(c.file)}" target="_blank">View certificate</a>` : ""}</div></div>`).join("")}</div></div></section>`;

const contact = (tag) => `<section id="contact" class="paper"><div class="wrap two" style="align-items:start"><div>
  ${heading("Contact", "Let's talk about your data.", "Tell me what you are trying to decide, what data you have and when you need an answer.", tag)}<p><b>${esc(SITE.location)}</b></p>${socials()}</div>
  <form class="card" id="form"><label>Your name<input name="name" required></label><label>Email<input name="email" type="email" required></label>
  <label>Project type<select name="project_type" required><option value="">Choose one</option>${[...SERVICES.map((s) => s.title), "Job or internship opportunity", "Something else"].map((t) => `<option>${esc(t)}</option>`).join("")}</select></label>
  <label>Budget (optional)<input name="budget"></label><label class="full">Project description<textarea name="message" rows="6" required minlength="10"></textarea></label>
  <div class="full"><button class="btn primary">Send message</button><p id="status" role="status"></p></div></form></div></section>`;

/* ---------- pages ---------- */
function projectPage() {
  const p = PROJECTS.find((x) => x.slug === params.get("id"));
  if (!p) return `<section><div class="wrap"><h1>Project not found</h1><a class="btn primary" href="projects.html">All projects</a></div></section>`;
  document.title = `${p.title} — ${SITE.name}`;
  const block = (title, value, empty) => {
    const has = value && value.length;
    if (!has && !SITE.showPlaceholders) return "";
    const body = !has ? slot(empty) : Array.isArray(value) ? `<ul>${value.map((v) => `<li>${esc(v)}</li>`).join("")}</ul>` : `<p>${esc(value)}</p>`;
    return `<h2 style="margin-top:2.5rem">${title}</h2>${body}`;
  };
  const short = (n) => n.split("--").pop();
  const images = (title, list) => !list.length ? "" : `<h2 style="margin-top:2.5rem">${title}</h2><div class="grid gallery">${list.map((n) =>
    `<figure class="card"><a href="${fileUrl(p.slug, n)}" target="_blank"><img src="${fileUrl(p.slug, n)}" alt="${esc(n)}" loading="lazy"></a><figcaption>${esc(short(n).replace(/\.[^.]+$/, "").replace(/[-_]+/g, " "))}</figcaption></figure>`).join("")}</div>`;
  const shots = p.screenshots || [];
  const l = p.links || {};
  const yt = (l.video || "").match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/);
  const video = !l.video ? slot("demo video") : yt ? `<iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="Demo video" allowfullscreen></iframe>`
    : /\.(mp4|webm)$/i.test(l.video) ? `<video controls src="${/^https?:/.test(l.video) ? esc(l.video) : fileUrl(p.slug, l.video)}"></video>`
    : `<a class="btn primary" href="${esc(l.video)}" target="_blank" rel="noreferrer">Watch the demo</a>`;
  const buttons = [["GitHub repository", l.github], ["Live demo", l.demo], ["Notebook", l.notebook], ["Dataset source", l.dataset]]
    .filter(([, h]) => h).map(([n, h]) => `<a class="btn" href="${esc(h)}" target="_blank" rel="noreferrer">${n} ↗</a>`).join("");
  const files = (p.files || []).map((f) => `<a class="btn primary" href="${fileUrl(p.slug, f)}" download>Download ${esc(f.split("--").pop())}</a>`).join("");
  return `<section class="paper"><div class="wrap two"><div><a href="projects.html">← All projects</a><p class="eyebrow">${p.categories.map(esc).join(" · ")}</p>
    <h1>${esc(p.title)}</h1><p>${esc(p.summary)}</p>${chips(p.technologies)}</div><div class="card" style="padding:0">${cover(p)}</div></div></section>
    <section><div class="wrap"><div class="card dark"><b>Why it matters.</b> ${esc(p.whyItMatters)}</div>
    ${p.stats ? `<div class="grid">${p.stats.map((s) => `<div class="card stat"><b>${esc(s.value)}</b>${esc(s.label)}</div>`).join("")}</div>` : ""}
    ${block("Project overview", p.overview, "overview")}${block("Business problem", p.businessProblem, "business problem")}${block("Objectives", p.objectives, "objectives")}
    ${block("Dataset", p.dataset, "dataset description")}${block("Data preprocessing", p.preprocessing, "preprocessing steps")}${block("Exploratory data analysis", p.eda, "EDA findings")}
    ${block("Methodology", p.methodology, "methodology")}${block("Algorithms and models", p.models, "models")}${block("Evaluation metrics", p.metrics, "metrics")}
    ${block("Results", p.results, "measured results")}${block("Business insights", p.insights, "insights")}${block("Business impact", p.businessImpact, "business impact")}${block("My contribution", p.contribution, "your contribution")}
    ${(p.codeExamples || []).map((c) => `<h2>${esc(c.title)}</h2><pre><code>${esc(c.code)}</code></pre>`).join("")}
    ${p.motif === "maze" ? `<h2 style="margin-top:2.5rem">Try pathfinding</h2><p>A website illustration of breadth-first search, not the project's own code. Tap cells to edit walls.</p><div id="maze"></div>` : ""}
    ${images("Screenshots", shots.filter((n) => !/^dashboard/i.test(short(n))))}${images("Dashboard previews", shots.filter((n) => /^dashboard/i.test(short(n))))}
    ${!shots.length ? block("Screenshots", "", (p.wanted || ["screenshots"]).join(", ")) : ""}
    ${l.video || SITE.showPlaceholders ? `<h2 style="margin-top:2.5rem">Demo video</h2>${video}` : ""}
    <h2 style="margin-top:2.5rem">Files and links</h2><div class="row">${buttons}${files}</div>${buttons || files ? "" : slot("GitHub link, notebook, documentation and dataset") || "<p>Available on request.</p>"}
    <div class="row" style="margin-top:3rem"><a class="btn primary" href="contact.html">Let's Work Together</a></div></div></section>`;
}

const pages = {
  home: () => hero() + `<section id="projects"><div class="wrap">${heading("Featured projects", "Work that turns data into answers.")}
    <div class="grid">${PROJECTS.filter((p) => p.featured).map(card).join("")}</div><div class="row"><a class="btn primary" href="projects.html">See all projects</a></div></div></section>`
    + services() + skillsSection() + about() + journeySection() + certs() + contact("h2"),
  projects: () => `<section><div class="wrap">${heading("Portfolio", "Projects", "", "h1")}
    <div class="filters"><label>Search projects<input type="search" id="q" placeholder="Try CLIP or SQL"></label>
    <label>Technology<select id="tech"><option value="">All technologies</option>${[...new Set(PROJECTS.flatMap((p) => p.technologies))].sort().map((t) => `<option>${esc(t)}</option>`).join("")}</select></label></div>
    <div class="row">${["All", ...CATEGORIES].map((c, i) => `<button class="btn filter" aria-pressed="${!i}">${esc(c)}</button>`).join("")}</div>
    <p id="count" role="status"></p><div class="grid" id="list"></div></div></section>`,
  project: projectPage,
  contact: () => contact("h1") + services(),
  cv: () => `<section><div class="wrap" style="max-width:780px"><div class="row no-print">${SITE.cv ? `<a class="btn primary" href="${esc(SITE.cv)}" download>Download CV</a>` : `<button class="btn primary" onclick="print()">Save as PDF</button>`}</div>
    <div class="card" style="margin-top:1rem"><h1>${esc(SITE.name)}</h1><p><b>${esc(SITE.title)}</b></p><p>${[SITE.location, SITE.links.email, SITE.links.linkedin, SITE.links.github].filter(Boolean).map(esc).join(" · ")}</p>
    <h3>Profile</h3><p>${esc(SITE.positioning)}</p><h3>Education</h3><p>Faculty of Science, Alexandria University — Statistics and Computer Science (expected 2028)</p>
    <h3>Skills</h3>${SKILLS.map((g) => `<p><b>${esc(g.group)}:</b> ${g.items.map(esc).join(", ")}</p>`).join("")}
    <h3>Projects</h3>${PROJECTS.map((p) => `<p><b>${esc(p.title)}.</b> ${esc(p.summary)}</p>`).join("")}
    <h3>Certifications</h3>${CERTIFICATIONS.map((c) => `<p>${esc(c.issuer)} — ${esc(c.name)}</p>`).join("")}</div></div></section>`,
  missing: () => `<section class="paper"><div class="wrap"><p class="eyebrow">Error 404</p><h1>This page is an outlier.</h1><a class="btn primary" href="index.html">Back home</a></div></section>`,
};

/* ---------- render ---------- */
$("#header").innerHTML = `<nav class="wrap main" aria-label="Main"><a class="brand" href="index.html">${esc(SITE.name)}</a>
  <button class="btn" id="menu-btn" aria-expanded="false">Menu</button><ul>${[["index.html#about", "About"], ["projects.html", "Projects"], ["index.html#skills", "Skills"], ["index.html#credentials", "Credentials"], ["index.html#services", "Services"], ["contact.html", "Contact"]].map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></nav>`;
$("#main").innerHTML = pages[document.body.dataset.page]();
$("#footer").innerHTML = `<div class="wrap"><p class="slogan">${esc(SITE.closing)}</p>${socials()}<p>© ${new Date().getFullYear()} ${esc(SITE.name)} · ${esc(SITE.location)}</p></div>`;

const menu = $("#menu-btn");
menu.onclick = () => menu.setAttribute("aria-expanded", $("nav.main ul").classList.toggle("open"));
$$("nav.main ul a").forEach((a) => (a.onclick = () => $("nav.main ul").classList.remove("open")));
// sections are created by this script, so jump to the #anchor afterwards
if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();

/* search and filters */
if ($("#list")) {
  let category = "All";
  const draw = () => {
    const q = $("#q").value.trim().toLowerCase(), tech = $("#tech").value;
    const found = PROJECTS.filter((p) => (category === "All" || p.categories.includes(category)) && (!tech || p.technologies.includes(tech))
      && [p.title, p.summary, ...p.technologies, ...p.categories].join(" ").toLowerCase().includes(q));
    $("#count").textContent = `${found.length} of ${PROJECTS.length} projects`;
    $("#list").innerHTML = found.map(card).join("") || `<p>No projects match these filters.</p>`;
  };
  $("#q").oninput = $("#tech").onchange = draw;
  $$(".filter").forEach((b) => (b.onclick = () => { category = b.textContent; $$(".filter").forEach((x) => x.setAttribute("aria-pressed", x === b)); draw(); }));
  draw();
}

/* skills */
if ($("#applied")) {
  const pick = (name) => {
    $$(".skill").forEach((b) => b.setAttribute("aria-pressed", b.textContent === name));
    const used = PROJECTS.filter((p) => EVIDENCE[name]?.includes(p.slug));
    $("#applied").innerHTML = `<h3>${esc(name)}</h3>` + (used.length ? used.map((p) => `<p><a href="${link(p.slug)}">${esc(p.title)}</a></p>`).join("") : "<p>No project on this site features it yet.</p>");
  };
  $$(".skill").forEach((b) => (b.onclick = () => pick(b.textContent)));
  pick("Python");
}

/* contact form */
if ($("#form")) {
  const form = $("#form"), status = $("#status");
  form.project_type.value = params.get("type") || "";
  form.onsubmit = async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    const subject = `Portfolio enquiry: ${d.project_type} — ${d.name}`;
    const body = `Name: ${d.name}\nEmail: ${d.email}\nBudget: ${d.budget || "not given"}\n\n${d.message}`;
    const key = SITE.contactForm.web3formsKey;
    if (key) {
      status.textContent = "Sending…";
      try {
        const res = await fetch("https://api.web3forms.com/submit", { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ ...d, subject, access_key: key }) });
        if (!(await res.json()).success) throw new Error();
        form.reset();
        status.textContent = "Thank you. Your message has been sent.";
      } catch { status.textContent = "The message could not be sent. Please try again."; }
    } else if (SITE.links.email) {
      location.href = `mailto:${SITE.links.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      status.textContent = "Your email app should open. Press send there to deliver the message.";
    } else {
      status.textContent = "Online sending is not set up yet, so nothing was sent.";
    }
  };
}

/* interactive regression plot (illustrative data) */
if ($("#lab")) {
  const start = [[8, 18], [14, 30], [21, 24], [27, 38], [33, 33], [38, 49], [46, 44], [51, 58], [58, 52], [63, 68], [71, 62], [77, 75], [84, 72], [91, 86]];
  let pts = [...start];
  const draw = () => {
    const n = pts.length, mx = pts.reduce((s, p) => s + p[0], 0) / n, my = pts.reduce((s, p) => s + p[1], 0) / n;
    let xx = 0, yy = 0, xy = 0;
    pts.forEach(([x, y]) => { xx += (x - mx) ** 2; yy += (y - my) ** 2; xy += (x - mx) * (y - my); });
    const b = xx ? xy / xx : 0, a = my - b * mx, r2 = xx && yy ? (xy * xy) / (xx * yy) : 0;
    $("#lab").innerHTML = `<svg viewBox="0 0 100 100" role="img" aria-label="Scatter plot with regression line"><line x1="0" y1="${100 - a}" x2="100" y2="${100 - a - 100 * b}" stroke="#a99bcb" stroke-width=".9"/>
      ${pts.map(([x, y]) => `<line x1="${x}" x2="${x}" y1="${100 - y}" y2="${100 - a - b * x}" stroke="#d48baa" stroke-width=".4" stroke-dasharray="1 1"/><circle cx="${x}" cy="${100 - y}" r="1.6" fill="#fff"/>`).join("")}</svg>
      <figcaption><code>ŷ = ${a.toFixed(1)} ${b < 0 ? "−" : "+"} ${Math.abs(b).toFixed(2)}x · R² = ${r2.toFixed(2)} · n = ${n}</code><p>Click the plot to add a point. Illustrative data.</p>
      <div class="row"><button class="btn light" id="outlier">Add an outlier</button><button class="btn" id="reset">Reset</button></div></figcaption>`;
    $("#lab svg").onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); pts.push([((e.clientX - r.left) / r.width) * 100, 100 - ((e.clientY - r.top) / r.height) * 100]); draw(); };
    $("#outlier").onclick = () => { pts.push([10 + Math.random() * 80, Math.random() * 100]); draw(); };
    $("#reset").onclick = () => { pts = [...start]; draw(); };
  };
  draw();
}

/* maze demo (breadth-first search) */
if ($("#maze")) {
  const rows = ["S....#.......", ".###.#.#####.", ".#...#.....#.", ".#.#######.#.", ".#.....#...#.", ".#####.#.###.", ".....#...#...", "####.#####.#.", "...........#G"];
  const W = rows[0].length, N = W * rows.length;
  const walls = new Set([...rows.join("")].flatMap((c, i) => (c === "#" ? [i] : [])));
  $("#maze").innerHTML = `<div class="maze" style="grid-template-columns:repeat(${W},1fr)">${Array.from({ length: N }, (_, i) => `<button aria-label="Cell ${i + 1}" class="${walls.has(i) ? "wall" : ""}">${i === 0 ? "S" : i === N - 1 ? "G" : ""}</button>`).join("")}</div>
    <div class="row"><button class="btn primary" id="run">Run search</button><span id="result" role="status"></span></div>`;
  const cells = $$(".maze button");
  let timer;
  const clear = () => { clearInterval(timer); cells.forEach((c) => c.classList.remove("seen", "path")); $("#result").textContent = ""; };
  cells.forEach((c, i) => (c.onclick = () => { if (i && i !== N - 1) { clear(); walls.has(i) ? walls.delete(i) : walls.add(i); c.classList.toggle("wall"); } }));
  $("#run").onclick = () => {
    clear();
    const from = new Map([[0, -1]]), queue = [0], order = [];
    while (queue.length) {
      const c = queue.shift(); order.push(c);
      if (c === N - 1) break;
      const x = c % W;
      for (const n of [x < W - 1 ? c + 1 : -1, x > 0 ? c - 1 : -1, c + W, c - W])
        if (n >= 0 && n < N && !walls.has(n) && !from.has(n)) { from.set(n, c); queue.push(n); }
    }
    const path = [];
    if (from.has(N - 1)) for (let c = N - 1; c >= 0; c = from.get(c)) path.push(c);
    let k = 0;
    timer = setInterval(() => {
      if (k < order.length) return cells[order[k++]].classList.add("seen");
      clearInterval(timer);
      path.forEach((i) => cells[i].classList.add("path"));
      $("#result").textContent = path.length ? `Shortest path: ${path.length - 1} moves.` : "No path: the goal is blocked.";
    }, 30);
  };
}
