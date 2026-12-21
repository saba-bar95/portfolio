/* ── Render work from data.js (featured ↔ practice swap) ── */
(function () {
  const ext = ' target="_blank" rel="noopener noreferrer"';
  const all = typeof PROJECTS !== "undefined" ? PROJECTS : [];
  const featured = all.filter((p) => !p.hidden && !p.learning);
  const practice = all.filter((p) => p.learning);
  const slug = (name) =>
    "project-" +
    name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");

  function primaryHref(p) {
    return p.live || p.link;
  }

  function projectPlate(p, eager) {
    const id = slug(p.name);
    const loading = eager ? 'fetchpriority="high"' : 'loading="lazy"';
    const href = primaryHref(p);
    const techPills = p.tech.map((t) => `<span>${t}</span>`).join("");
    const linkItems = [];
    if (href) {
      linkItems.push(
        `<a class="link link-live" href="${href}"${ext}>Live ↗</a>`,
      );
    }
    if (p.github) {
      linkItems.push(`<a class="link" href="${p.github}"${ext}>GitHub</a>`);
    }
    const links = linkItems.length
      ? `<div class="proj-links">${linkItems.join("")}</div>`
      : "";
    return `<article class="proj-plate project-plate" id="${id}">
      <a href="${href}"${ext}>
        <img src="${p.image}" alt="${p.imgAlt || p.name}" width="1600" height="900" ${loading} decoding="async" />
      </a>
      <div class="proj-name">${p.name}</div>
      <p class="proj-caption">${p.desc}</p>
      <div class="proj-tech">${techPills}</div>
      ${links}
    </article>`;
  }

  const root = document.getElementById("projects-root");
  if (!root || !featured.length) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let html = `<div class="work-switch">
    <div id="work-panel">
      <div
        class="work-pane is-show"
        id="featured-projects"
        data-panel="featured"
      >
        <div class="stats-grid">
          ${featured.map((p, i) => projectPlate(p, i === 0)).join("")}
        </div>
      </div>`;

  if (practice.length) {
    html += `
      <div
        class="work-pane"
        id="practice-projects"
        data-panel="practice"
        hidden
      >
        <div class="stats-grid">
          ${practice.map((p) => projectPlate(p, false)).join("")}
        </div>
      </div>`;
  }

  html += `</div></div>`;
  root.innerHTML = html;

  const featuredPane = document.getElementById("featured-projects");
  const practicePane = document.getElementById("practice-projects");
  const workIntro = document.querySelector("#work .work-intro");
  const switchSlot = document.getElementById("work-switch-slot");
  let btn = null;

  if (practice.length && switchSlot) {
    switchSlot.innerHTML = `
      <button
        type="button"
        class="skills-toggle work-switch-btn"
        id="work-switch-btn"
        aria-expanded="false"
        aria-controls="work-panel"
      >
        practice projects
      </button>`;
    btn = document.getElementById("work-switch-btn");
  }
  const introFeatured = "core <em>work.</em>";
  const introPractice = "practice <em>projects.</em>";

  function staggerPlates(pane) {
    const plates = [...pane.querySelectorAll(".project-plate")];
    plates.forEach((el, i) => {
      el.classList.remove("is-in");
      el.style.transitionDelay = reduce ? "0ms" : `${100 + i * 110}ms`;
    });
    requestAnimationFrame(() => {
      plates.forEach((el) => el.classList.add("is-in"));
    });
  }

  function clearMotion(el) {
    el.classList.remove(
      "is-leave-left",
      "is-leave-right",
      "is-enter-left",
      "is-enter-right",
      "is-show",
    );
  }

  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  if (featuredPane) {
    if (reduce) {
      staggerPlates(featuredPane);
    } else {
      const io = new IntersectionObserver(
        (entries) => {
          if (!entries.some((entry) => entry.isIntersecting)) return;
          staggerPlates(featuredPane);
          io.disconnect();
        },
        {
          root: document.querySelector(".page"),
          threshold: 0.12,
          rootMargin: "0px 0px -6% 0px",
        },
      );
      io.observe(featuredPane);
    }
  }

  if (!btn || !practicePane || !featuredPane) return;

  const page = document.querySelector(".page");
  const work = document.getElementById("work");
  let busy = false;

  function scrollWorkTop() {
    if (!page || !work) return;
    const headerH =
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-h",
        ),
      ) || 72;
    const targetTop = Math.max(
      0,
      work.getBoundingClientRect().top -
        page.getBoundingClientRect().top +
        page.scrollTop -
        headerH,
    );
    page.style.scrollSnapType = "none";
    page.scrollTo({ top: targetTop, behavior: reduce ? "auto" : "smooth" });
    const restore = () => {
      page.style.scrollSnapType = "";
      page.removeEventListener("scrollend", restore);
    };
    page.addEventListener("scrollend", restore);
    window.setTimeout(restore, 900);
  }

  async function swap(showPractice) {
    if (busy) return;
    busy = true;
    btn.disabled = true;

    const leaving = showPractice ? featuredPane : practicePane;
    const entering = showPractice ? practicePane : featuredPane;
    const leaveClass = showPractice ? "is-leave-right" : "is-leave-left";
    const enterClass = showPractice ? "is-enter-left" : "is-enter-right";

    scrollWorkTop();

    if (!reduce) {
      leaving.classList.remove("is-show");
      leaving.classList.add(leaveClass);
      await wait(220);
    }

    leaving.hidden = true;
    clearMotion(leaving);
    entering.hidden = false;
    entering.classList.add(enterClass);

    btn.setAttribute("aria-expanded", showPractice ? "true" : "false");
    btn.classList.toggle("is-skills", showPractice);
    btn.textContent = showPractice ? "core projects" : "practice projects";
    if (workIntro) {
      workIntro.innerHTML = showPractice ? introPractice : introFeatured;
    }

    entering.querySelectorAll(".project-plate").forEach((el) => {
      el.classList.remove("is-in");
    });

    if (!reduce) {
      void entering.offsetWidth;
      entering.classList.remove(enterClass);
      entering.classList.add("is-show");
      staggerPlates(entering);
      await wait(420);
    } else {
      clearMotion(entering);
      entering.classList.add("is-show");
      staggerPlates(entering);
    }

    btn.disabled = false;
    busy = false;
  }

  btn.addEventListener("click", () => {
    const showPractice = btn.getAttribute("aria-expanded") !== "true";
    swap(showPractice);
  });
})();

/* ── Wordmark → top, no hash ── */
(function () {
  const mark = document.querySelector(".wordmark");
  const scroller = document.querySelector(".page");
  if (!mark || !scroller) return;
  mark.addEventListener("click", (e) => {
    e.preventDefault();
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    scroller.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    if (location.hash) {
      history.replaceState(null, "", location.pathname + location.search);
    }
  });
})();

/* ── Symmetric section-to-section wheel scroll (up & down) ── */
(function () {
  const page = document.querySelector(".page");
  const home = document.getElementById("home");
  const about = document.getElementById("about");
  const work = document.getElementById("work");
  const contact = document.getElementById("contact");
  if (!page || !about || !work || !contact) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  let snapping = false;
  let unlockTimer = 0;

  function headerH() {
    return (
      parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-h",
        ),
      ) || 72
    );
  }

  function sectionTop(el) {
    return Math.max(
      0,
      el.getBoundingClientRect().top -
        page.getBoundingClientRect().top +
        page.scrollTop -
        headerH(),
    );
  }

  function scrollToSection(el) {
    snapping = true;
    window.clearTimeout(unlockTimer);
    page.style.scrollSnapType = "none";
    page.scrollTo({
      top: sectionTop(el),
      behavior: reduce.matches ? "auto" : "smooth",
    });
    const restore = () => {
      snapping = false;
      page.style.scrollSnapType = "";
      page.removeEventListener("scrollend", restore);
      window.clearTimeout(unlockTimer);
    };
    page.addEventListener("scrollend", restore, { once: true });
    unlockTimer = window.setTimeout(restore, 700);
  }

  function isActive(el) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const pageRect = page.getBoundingClientRect();
    const topEdge = pageRect.top + headerH();
    return rect.top <= topEdge + 80 && rect.bottom > topEdge + 24;
  }

  function nearSectionTop(el) {
    if (!el) return false;
    const offsetTop =
      el.getBoundingClientRect().top - page.getBoundingClientRect().top;
    const h = headerH();
    return offsetTop > -48 && offsetTop < h + 96;
  }

  function nearSectionBottom(el) {
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    const pageRect = page.getBoundingClientRect();
    return rect.bottom <= pageRect.bottom + 48;
  }

  page.addEventListener(
    "wheel",
    (e) => {
      if (e.ctrlKey || e.metaKey) return;
      if (Math.abs(e.deltaY) < 4) return;

      if (snapping) {
        e.preventDefault();
        return;
      }

      if (e.deltaY > 0) {
        if (isActive(home) && nearSectionBottom(home)) {
          e.preventDefault();
          scrollToSection(about);
          return;
        }
        if (isActive(about) && nearSectionBottom(about)) {
          e.preventDefault();
          scrollToSection(work);
          return;
        }
        if (isActive(work) && nearSectionBottom(work)) {
          e.preventDefault();
          scrollToSection(contact);
        }
        return;
      }

      if (isActive(contact) && nearSectionTop(contact)) {
        e.preventDefault();
        scrollToSection(work);
        return;
      }

      if (isActive(work) && nearSectionTop(work)) {
        e.preventDefault();
        scrollToSection(about);
        return;
      }

      if (isActive(about) && nearSectionTop(about) && home) {
        e.preventDefault();
        scrollToSection(home);
      }
    },
    { passive: false },
  );
})();

/* ── Page intro ── */
(function () {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const header = document.querySelector(".site-header");
  const heroCopy = document.querySelector(".hero-copy");

  function showAll() {
    header && header.classList.add("is-in");
    heroCopy && heroCopy.classList.add("is-in");
    document
      .querySelectorAll(".reveal")
      .forEach((el) => el.classList.add("is-in"));
  }

  function observeLater() {
    const nodes = document.querySelectorAll(".reveal:not(.is-in)");
    if (!nodes.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        });
      },
      { root: document.querySelector(".page"), threshold: 0.01 },
    );
    nodes.forEach((el) => io.observe(el));
  }

  if (reduce) {
    document.documentElement.classList.add("reduce-motion");
    showAll();
    return;
  }

  requestAnimationFrame(() => {
    header && header.classList.add("is-in");
  });
  window.setTimeout(() => {
    heroCopy && heroCopy.classList.add("is-in");
  }, 280);
  window.setTimeout(() => {
    observeLater();
  }, 1100);
})();

/* ── Active nav ── */
(function () {
  const navLinks = document.querySelectorAll(".nav-links a");
  const sectionIds = ["home", "about", "work", "contact"];
  const sections = sectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  let current = "";

  function setActive(id) {
    if (id === current) return;
    current = id;
    navLinks.forEach((a) => {
      const match = a.getAttribute("href") === "#" + id;
      a.classList.toggle("active", match);
    });
  }

  const page = document.querySelector(".page");
  const ratios = new Map();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        ratios.set(e.target.id, e.isIntersecting ? e.intersectionRatio : 0);
      });
      let bestId = "home";
      let bestRatio = -1;
      sectionIds.forEach((id) => {
        const r = ratios.get(id) || 0;
        if (r > bestRatio) {
          bestRatio = r;
          bestId = id;
        }
      });
      // Hero / home has no nav item - clear underline
      if (bestId === "home" || bestRatio < 0.08) {
        setActive("");
        return;
      }
      setActive(bestId);
    },
    {
      root: page,
      threshold: [0, 0.15, 0.35, 0.55, 0.75, 1],
      rootMargin: "-20% 0px -35% 0px",
    },
  );
  sections.forEach((el) => io.observe(el));
})();

/* ── About / skills swap ── */
(function () {
  const btn = document.getElementById("about-switch-btn");
  const about = document.getElementById("about-copy");
  const skills = document.getElementById("skills-panel");
  if (!btn || !about || !skills) return;

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let busy = false;

  function wait(ms) {
    return new Promise((resolve) => window.setTimeout(resolve, ms));
  }

  function clearMotion(el) {
    el.classList.remove(
      "is-leave",
      "is-leave-left",
      "is-leave-right",
      "is-enter",
      "is-enter-left",
      "is-enter-right",
      "is-show",
    );
  }

  async function swap(showSkills) {
    if (busy) return;
    busy = true;
    btn.disabled = true;

    const leaving = showSkills ? about : skills;
    const entering = showSkills ? skills : about;
    // Skills arrive L→R; About arrives R→L (reverse)
    const leaveClass = showSkills ? "is-leave-right" : "is-leave-left";
    const enterClass = showSkills ? "is-enter-left" : "is-enter-right";

    if (!reduce) {
      leaving.classList.remove("is-show");
      leaving.classList.add(leaveClass);
      await wait(220);
    }

    leaving.hidden = true;
    clearMotion(leaving);
    entering.hidden = false;
    entering.classList.add(enterClass);

    btn.setAttribute("aria-expanded", showSkills ? "true" : "false");
    btn.classList.toggle("is-skills", showSkills);
    btn.textContent = showSkills ? "about me" : "skills & tools";

    if (!reduce) {
      void entering.offsetWidth;
      entering.classList.remove(enterClass);
      entering.classList.add("is-show");
      await wait(360);
    } else {
      clearMotion(entering);
      entering.classList.add("is-show");
    }

    btn.disabled = false;
    busy = false;
  }

  btn.addEventListener("click", () => {
    const showSkills = btn.getAttribute("aria-expanded") !== "true";
    swap(showSkills);
  });
})();

/* ── Copy email button ── */
(function () {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;
  let timer = 0;

  btn.addEventListener("click", async () => {
    const email = btn.getAttribute("data-email") || "";
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "copied ✓";
      btn.classList.add("is-copied");
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        btn.textContent = "copy address";
        btn.classList.remove("is-copied");
      }, 1800);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
})();
