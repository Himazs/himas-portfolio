"use strict";
/* ===== Edit your content here ===== */
const SITE = {
  email: "himasmohommad@gmail.com",
  timezone: "Asia/Colombo",
  // Optional: paste a Formspree URL (https://formspree.io/f/xxxxxx) to send the form directly.
  // If empty, the form opens a prepared email draft instead.
  formEndpoint: ""
};
const FILTERS = [{id:"all",label:"All work"},{id:"web",label:"Web"},{id:"mobile",label:"Mobile"},{id:"ai",label:"AI & data"}];
const PROJECTS = [
  {title:"EMCC School Website",kind:"School website",category:"web",summary:"The official website of Ethungahakotuwa Muslim Central College, built for students, parents and the community.",
   story:"A multi-page website for Ethungahakotuwa Muslim Central College in Kuliyapitiya. It covers the school’s story, academics, school life, sports, achievements, news, a photo gallery and the AURA 2027 anniversary countdown, with an assistant that answers common questions about the school. Designed and built by Axyntra Digital Solutions.",
   gallery:[["work/emcc.webp","Homepage"]],stack:["HTML","CSS","JavaScript"],
   live:"https://www.emcc.lk/",accent:"#CC5500"},
  {title:"FarmCare Poultry Pharmacy",kind:"Pharmacy management system",category:"web",summary:"Inventory, billing, credit and reports for a poultry pharmacy, with owner and cashier logins.",
   story:"A management system for a poultry pharmacy. It tracks products and batch stock with expiry blocking, handles billing with cash, card and credit sales, manages customers, suppliers, cheques and returns, and produces printable receipts and reports. Owner and cashier accounts have separate access, with salted password hashing and session timeouts. Currently a working pilot.",
   gallery:[["work/farmcare.webp","Login screen"]],stack:["React","TypeScript","Cloudflare Workers","D1 (SQL)"],
   live:"https://farmcare-system.hello-farmcare.workers.dev/",github:"https://github.com/Himazs/FarmCare-System",accent:"#CC5500"},
  {title:"Masjidul Hassaniya",kind:"Community website",category:"web",summary:"A website that makes a local mosque’s information easy to find and manage.",
   story:"A purposeful website for a local mosque. The goal was simple: put community information where people look for it first, and make it manageable by the people who run it.",
   gallery:[["work/masjid.webp","Homepage"]],stack:["PHP","HTML","CSS","JavaScript"],
   live:"https://www.masjidulhassaniya.lk/",github:"https://github.com/Himazs/masjidul_hasaniya_jumma_mosque",accent:"#CC5500"},
  {title:"Smart Flood",kind:"Mobile & web early-warning system",category:"mobile",summary:"Flood information shared with the public and officials, on mobile and the web.",
   story:"An early-warning concept designed to share flood-related information with public and official users, delivered as a mobile app with a companion web interface.",
   gallery:[["work/flood.webp","Mobile app"],["work/floodweb.webp","Web interface"]],stack:["Dart","PHP","Python","JavaScript"],
   github:"https://github.com/Himazs/Smart_Flood",accent:"#CC5500"},
  {title:"Insurance Premium Predictor",kind:"Machine learning",category:"ai",summary:"Compares predictive models and turns them into a simple premium estimate.",
   story:"A machine-learning prototype that compares several predictive models and presents premium estimates in a clean web interface anyone can use.",
   gallery:[["work/insurance.webp","Estimator interface"]],stack:["Python","Jupyter","HTML","JavaScript"],
   live:"https://himazs.github.io/Insurance_Amount_Prediction/",github:"https://github.com/Himazs/Insurance_Amount_Prediction",accent:"#CC5500"},
  {title:"Hitec Shoes",kind:"Product showcase",category:"web",summary:"A footwear showcase that helps visitors explore the brand online.",
   story:"A footwear showcase that puts products first and makes browsing the range quick and clear on any screen.",
   gallery:[["work/hitec.webp","Homepage"]],stack:["PHP","HTML","CSS","JavaScript"],
   live:"https://himazs.github.io/Hitec-Shoes/",github:"https://github.com/Himazs/Hitec-Shoes",accent:"#CC5500"},
  {title:"Victoria Shoes",kind:"Brand website",category:"web",summary:"A responsive business site built around the company’s brand and services.",
   story:"A responsive business website built around the company’s identity, services and work.",
   gallery:[["work/victoria.webp","Homepage"]],stack:["HTML","CSS","JavaScript"],
   live:"https://himazs.github.io/Victoria_Shoes/",github:"https://github.com/Himazs/Victoria_Shoes",accent:"#CC5500"},
  {title:"Mega City Cab",kind:"Java application",category:"web",summary:"A cab-service booking application built as a software engineering degree project.",
   story:"A cab-service application developed as a software engineering degree project, covering booking and management flows.",
   gallery:[["work/cab.webp","Application overview"],["work/cab-book.webp","Booking"]],stack:["Java","MySQL"],
   github:"https://github.com/Himazs/MegacitycabService",accent:"#CC5500"}
];
const SERVICES = [
  {icon:"🌐",title:"Full-stack web development",text:"Business sites, e-commerce and custom web apps that load fast, rank well and are easy to maintain.",points:["Next.js, React, PHP, Node.js","Databases & APIs","SEO & accessibility built in"]},
  {icon:"📱",title:"Mobile app development",text:"Cross-platform apps with a native feel, from a first prototype to something people use daily.",points:["Flutter / Dart","Backend & notifications","Store-ready delivery"]},
  {icon:"✨",title:"AI integration",text:"Practical AI added to real workflows: predictions, assistants and automation that save time.",points:["Machine-learning prototypes","LLM & API integration","Data-driven web interfaces"]},
  {icon:"✏️",title:"UI/UX design",text:"Interfaces designed around what your visitors want to do, with a clear path to the next step.",points:["Wireframes & prototypes","Design systems","Responsive, accessible layouts"]},
  {icon:"🧩",title:"Digital solutions",text:"Through Axyntra, a joined-up approach for brands that need strategy, design and build together.",points:["Process & tooling review","Custom internal tools","Launch and handover support"]}
];
const PROCESS = [
  ["Discover","Your goals, audience, constraints and what success looks like."],
  ["Plan","Scope, visual direction and a realistic delivery plan you agree to."],
  ["Build","Design, development and testing with regular, clear updates."],
  ["Launch","Final review, go-live, handover and optional improvements."]
];
const STACK = [
  ["Frontend",[["HTML5","core"],["CSS3","core"],["JavaScript","core"],["React","working"],["Next.js","working"],["TypeScript","working"],["Tailwind CSS","working"]]],
  ["Backend & data",[["PHP","core"],["MySQL","core"],["Java","core"],["Node.js","working"],["Python","working"]]],
  ["Mobile & AI",[["Dart","working"],["Flutter","working"],["Machine learning","working"],["LLM APIs","exploring"]]],
  ["Workflow",[["Git & GitHub","core"],["Figma","working"],["SEO","working"],["Accessibility","working"]]]
];
const JOURNEY = [
  ["ICBT Campus","Higher Diploma in Computing & Software Engineering","Built the foundations: programming, databases and how real software gets designed and tested."],
  ["ICBT Campus","BSc (Hons) Software Engineering","Shipped degree projects such as Mega City Cab and Smart Flood, and started building sites for real clients."],
  ["Sri Lanka","Founded Axyntra Digital Solutions","Started a digital-solutions business to take on wider web, mobile and design projects with a team approach."],
  ["Independent & Axyntra","Today: web, mobile and AI","Building full-stack products, designing the interfaces and adding AI where it genuinely helps."]
];
const TYPES = ["Website","E-commerce","Web app","Mobile app","AI integration","UI/UX design","Not sure yet"];
const BUDGETS = ["Not decided yet","Under $500","$500 – $1,500","$1,500 – $5,000","Above $5,000"];

/* ===== Helpers ===== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

/* ===== Render ===== */
$("#year").textContent = new Date().getFullYear();

$("#filters").innerHTML = FILTERS.map((f,i) => `<button type="button" data-f="${f.id}" aria-pressed="${i===0}">${f.label}</button>`).join("");

function renderProjects(filter = "all") {
  const list = PROJECTS.map((p,i) => ({p,i})).filter(({p}) => filter === "all" || p.category === filter);
  $("#projects").innerHTML = list.map(({p,i}) => `
    <button type="button" class="glass project" data-i="${i}" style="--accent-c:${p.accent}" aria-label="Open ${esc(p.title)} details">
      <div class="shot"><img src="${p.gallery[0][0]}" alt="${esc(p.title)} screenshot" loading="lazy"></div>
      <div class="info"><span class="kind">${esc(p.kind)}</span><h3>${esc(p.title)}</h3><p>${esc(p.summary)}</p>
      <div class="tags">${p.stack.map(t => `<span>${t}</span>`).join("")}</div></div>
    </button>`).join("");
}
renderProjects();

$("#services-grid").innerHTML = SERVICES.map(s => `
  <article class="glass card reveal"><div class="ico" aria-hidden="true">${s.icon}</div><h3>${s.title}</h3><p>${s.text}</p>
  <ul>${s.points.map(x => `<li>${x}</li>`).join("")}</ul></article>`).join("");
$("#process").innerHTML = PROCESS.map(([t,x]) => `<li class="reveal"><h3>${t}</h3><p>${x}</p></li>`).join("");

const techCount = new Set(STACK.flatMap(g => g[1].map(i => i[0]))).size;
$("#stats").innerHTML = [[PROJECTS.length,"Projects built"],[PROJECTS.filter(p => p.live).length,"Live sites"],[techCount,"Technologies"]]
  .map(([n,l]) => `<div><dt data-count="${n}">0</dt><dd>${l}</dd></div>`).join("");

$("#stack-grid").innerHTML = STACK.map(([g,items]) => `
  <article class="glass card reveal"><h3>${g}</h3><div class="chips2">${items.map(([n,t]) => `<span class="chip ${t}">${n}</span>`).join("")}</div></article>`).join("");
/* chips inherit tier colour from the .core/.working/.exploring classes */

$("#timeline").innerHTML = JOURNEY.map(([w,t,x]) => `<li class="reveal"><small>${w}</small><h3>${t}</h3><p>${x}</p></li>`).join("");

$("#types").innerHTML = TYPES.map((t,i) => `<label><input type="radio" name="type" value="${t}" ${i===0?"checked":""}><span>${t}</span></label>`).join("");
$("#budget").innerHTML = BUDGETS.map(b => `<option>${b}</option>`).join("");

/* ===== Filters ===== */
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  $$("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  renderProjects(b.dataset.f);
});

/* ===== Project modal ===== */
const modal = $("#modal"); let lastFocus = null;
function openModal(i) {
  const p = PROJECTS[i]; lastFocus = document.activeElement;
  $("#m-body").innerHTML = `
    <img id="m-main" src="${p.gallery[0][0]}" alt="${esc(p.gallery[0][1])}">
    ${p.gallery.length > 1 ? `<div class="thumbs">${p.gallery.map((g,k) => `<button type="button" data-k="${k}" aria-current="${k===0}" aria-label="${esc(g[1])}"><img src="${g[0]}" alt=""></button>`).join("")}</div>` : ""}
    <div class="m-text" style="--accent-c:${p.accent}"><span class="kind">${esc(p.kind)}</span><h3 id="m-title">${esc(p.title)}</h3><p>${esc(p.story)}</p>
      <div class="tags">${p.stack.map(t => `<span>${t}</span>`).join("")}</div>
      <div class="m-links">${p.live ? `<a class="btn" href="${p.live}" target="_blank" rel="noopener">Visit live site ↗</a>` : ""}${p.github ? `<a class="btn btn-glass" href="${p.github}" target="_blank" rel="noopener">View on GitHub ↗</a>` : ""}</div></div>`;
  $$(".thumbs button").forEach(b => b.onclick = () => {
    const g = p.gallery[b.dataset.k]; $("#m-main").src = g[0]; $("#m-main").alt = g[1];
    $$(".thumbs button").forEach(x => x.setAttribute("aria-current", x === b));
  });
  modal.hidden = false; document.body.classList.add("lock"); $(".x").focus();
}
function closeModal() { modal.hidden = true; document.body.classList.remove("lock"); lastFocus && lastFocus.focus(); }
$("#projects").addEventListener("click", e => { const c = e.target.closest(".project"); if (c) openModal(+c.dataset.i); });
modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
document.addEventListener("keydown", e => {
  if (modal.hidden) return;
  if (e.key === "Escape") closeModal();
  if (e.key === "Tab") { // simple focus trap
    const f = $$("button, a[href]", modal).filter(x => x.offsetParent !== null);
    const first = f[0], last = f[f.length-1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* ===== Nav, progress, clock ===== */
const nav = $("#nav"), prog = $("#progress"), burger = $("#burger"), menu = $("#menu");
function onScroll() {
  nav.classList.toggle("stuck", scrollY > 20);
  const h = document.documentElement.scrollHeight - innerHeight;
  prog.style.width = (h > 0 ? scrollY / h * 100 : 0) + "%";
}
addEventListener("scroll", onScroll, {passive:true}); onScroll();
burger.addEventListener("click", () => {
  const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o);
});
$$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); }));
const spy = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) $$("#menu a").forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + e.target.id));
}), {rootMargin:"-45% 0px -50% 0px"});
$$("main section[id]").forEach(s => spy.observe(s));
function tick() {
  $("#clock").textContent = new Intl.DateTimeFormat("en-GB", {hour:"2-digit",minute:"2-digit",timeZone:SITE.timezone}).format(new Date());
}
tick(); setInterval(tick, 20000);

/* ===== Reveal on scroll + counters ===== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
function count(el) {
  const to = +el.dataset.count; if (reduce) { el.textContent = to; return; }
  const t0 = performance.now();
  (function step(t) { const k = Math.min((t - t0) / 1200, 1); el.textContent = Math.round(to * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(step); })(t0);
}
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  $$("[data-count]", e.target).forEach(count);
  io.unobserve(e.target);
}), {threshold:.12});
$$(".reveal").forEach((el,i) => { el.style.transitionDelay = Math.min(i % 4, 3) * 80 + "ms"; io.observe(el); });
$$("[data-count]").forEach(el => { const o = new IntersectionObserver(es => { if (es[0].isIntersecting) { count(el); o.disconnect(); } }); o.observe(el); });

/* ===== Contact form ===== */
$("#form").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, st = $("#status");
  if (!f.reportValidity()) return;
  const d = Object.fromEntries(new FormData(f));
  if (d._gotcha) return;
  if (SITE.formEndpoint) {
    st.textContent = "Sending…";
    try {
      const r = await fetch(SITE.formEndpoint, {method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(d)});
      if (!r.ok) throw 0;
      st.textContent = "Thanks! Your enquiry was sent. I’ll reply soon."; f.reset();
    } catch { st.textContent = "Something went wrong. Please email " + SITE.email + " directly."; }
    return;
  }
  const subject = `Project enquiry: ${d.type} (${d.name})`;
  const body = `Hi Himas,\n\nName: ${d.name}\nEmail: ${d.email}\nProject type: ${d.type}\nBudget: ${d.budget}\n\n${d.details}\n`;
  st.textContent = "Opening your email app with the message ready to send…";
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
