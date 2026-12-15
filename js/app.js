/* ==========================================================================
   APP.JS  -  the dashboard shell. It does three things:
     1. keeps a list of projects (each tool registers itself with Dune.register)
     2. builds the menu + home cards from that list
     3. switches views with the URL hash (#/home-loan) - no page reloads
   You normally never need to edit this file to add a project.

   Extras a project can use when it registers:
     group:  "Games"   -> shows in a dropdown in the menu under that name
     onShow: function  -> runs each time the project's page is opened
     onHide: function  -> runs when the visitor leaves the project's page
     fullscreen: true  -> the page fills the whole window under the menu (no heading, no margins)
   ========================================================================== */
const Dune = (function () {
  const projects = [];
  const mounted = {};
  let current = null;

  const grid  = document.getElementById("grid");
  const menu  = document.getElementById("menu");
  const toggle = document.getElementById("toggle");
  const home  = document.getElementById("view-home");
  const tool  = document.getElementById("view-tool");
  const toolBody = document.getElementById("tool-body");
  const q = document.getElementById("q");

  /* Called by each tool file:  Dune.register({ id, title, desc, tag, mount }) */
  function register(p) { projects.push(p); }

  function closeSubmenus(except) {
    menu.querySelectorAll(".has-sub").forEach(li => {
      if (li === except) return;
      li.classList.remove("open");
      li.querySelector(".sub-toggle").setAttribute("aria-expanded", "false");
    });
  }

  function buildMenu() {
    menu.innerHTML = "";
    const groups = {};
    const link = p => {
      const a = document.createElement("a");
      a.href = "#/" + p.id;
      a.textContent = p.title;
      a.dataset.id = p.id;
      return a;
    };
    const items = [{ id: "", title: "Dashboard" }].concat(projects);
    items.forEach(p => {
      if (p.group) {                              // goes inside a dropdown
        let sub = groups[p.group];
        if (!sub) {
          const gli = document.createElement("li");
          gli.className = "has-sub";
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "sub-toggle";
          btn.setAttribute("aria-haspopup", "true");
          btn.setAttribute("aria-expanded", "false");
          btn.innerHTML = '<span></span><span class="caret" aria-hidden="true">▾</span>';
          btn.firstChild.textContent = p.group;
          sub = document.createElement("ul");
          sub.className = "submenu";
          btn.addEventListener("click", e => {
            e.stopPropagation();
            const open = !gli.classList.contains("open");
            closeSubmenus(gli);
            gli.classList.toggle("open", open);
            btn.setAttribute("aria-expanded", String(open));
          });
          gli.append(btn, sub);
          menu.appendChild(gli);
          groups[p.group] = sub;
        }
        const li = document.createElement("li");
        li.appendChild(link(p));
        sub.appendChild(li);
        return;
      }
      const li = document.createElement("li");
      li.appendChild(link(p));
      menu.appendChild(li);
    });
  }

  function renderCards(list) {
    list = list.filter(p => !p.system);          // "system" pages (e.g. Disclaimer) get no card
    grid.innerHTML = "";
    if (!list.length) {
      const d = document.createElement("div");
      d.className = "empty";
      d.textContent = "No projects match your search.";
      grid.appendChild(d);
      return;
    }
    list.forEach(p => {
      const a = document.createElement("a");
      a.className = "card";
      a.href = "#/" + p.id;
      const h = document.createElement("h2"); h.textContent = p.title;
      const d = document.createElement("p");  d.textContent = p.desc;
      const f = document.createElement("div"); f.className = "foot";
      const t = document.createElement("span"); t.className = "tag"; t.textContent = p.tag;
      const o = document.createElement("span"); o.className = "open"; o.textContent = "Open";
      f.append(t, o);
      a.append(h, d, f);
      grid.appendChild(a);
    });
  }

  /* Show the right view for the current hash */
  function route() {
    const id = location.hash.replace(/^#\/?/, "");
    const p = projects.find(x => x.id === id);

    menu.querySelectorAll("a").forEach(a =>
      a.classList.toggle("active", a.dataset.id === (p ? p.id : "")));
    menu.querySelectorAll(".has-sub").forEach(li =>
      li.querySelector(".sub-toggle").classList.toggle("active", !!li.querySelector("a.active")));
    closeSubmenus();
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");

    if (current && current !== p && current.onHide) current.onHide();

    if (!p) {
      home.hidden = false; tool.hidden = true;
      document.title = "Dune Deck – My Projects";
    } else {
      home.hidden = true; tool.hidden = false;
      Object.keys(mounted).forEach(k => mounted[k].hidden = true);
      if (!mounted[p.id]) {                       // build each tool once, keep its state
        const box = document.createElement("div");
        box.className = "tool " + (p.scope || "");
        toolBody.appendChild(box);
        p.mount(box);
        mounted[p.id] = box;
      }
      mounted[p.id].hidden = false;
      if (current !== p && p.onShow) p.onShow();
      document.title = p.title + " – Dune Deck";
    }
    current = p || null;
    document.body.classList.toggle("fullscreen-tool", !!(p && p.fullscreen));
    window.scrollTo(0, 0);
  }

  function start() {
    buildMenu();
    renderCards(projects);
    q.addEventListener("input", () => {
      const s = q.value.trim().toLowerCase();
      renderCards(projects.filter(p => (p.title + " " + p.desc + " " + p.tag).toLowerCase().includes(s)));
    });
    toggle.addEventListener("click", () => {
      const open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.addEventListener("click", e => { if (!e.target.closest(".has-sub")) closeSubmenus(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") closeSubmenus(); });
    window.addEventListener("hashchange", route);
    route();
  }

  return { register, start };
})();
