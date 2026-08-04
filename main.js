  /* ── Render projects & skills from data.js ── */
  (function () {
    const ext = ' target="_blank" rel="noopener noreferrer"';

    function renderProject(p) {
      const alt = p.imgAlt || p.name;
      const tag = p.production
        ? '<div class="proj-tags"><span class="proj-tag">Production</span></div>'
        : "";
      const links = [
        p.github &&
          `<a class="proj-github" href="${p.github}"${ext}>GitHub ↗</a>`,
        p.live &&
          `<a class="proj-live" href="${p.live}"${ext}>geostat.ge ↗</a>`,
      ]
        .filter(Boolean)
        .join("");

      return `<div class="proj-card">
        <a class="proj-card-link" href="${p.link}"${ext}>
          <div class="proj-thumb ${p.thumb}">
            <img src="${p.image}" alt="${alt}" loading="lazy" />
            ${tag}
          </div>
          <div class="proj-info">
            <div class="proj-name">${p.name}</div>
            <div class="proj-desc">${p.desc}</div>
          </div>
        </a>
        <div class="proj-stack">
          <div class="proj-tech">${p.tech.map((t) => `<span>${t}</span>`).join("")}</div>
          <div class="proj-links">${links}</div>
        </div>
      </div>`;
    }

    function renderGroup(title, projects) {
      if (!projects?.length) return "";
      return `<div class="project-group">
        <h3 class="project-group-title">${title}</h3>
        <div class="projects-grid">${projects.map(renderProject).join("")}</div>
      </div>`;
    }

    function renderSkills(groups) {
      return groups
        .map(
          (g) => `<div>
        <div class="skill-group-title">${g.title}</div>
        <div class="skill-chips">
          ${g.items.map((item) => `<div class="skill-chip hi">${item}</div>`).join("")}
        </div>
      </div>`,
        )
        .join("");
    }

    const projectsRoot = document.getElementById("projects-root");
    const skillsGroups = document.getElementById("skills-groups");
    if (projectsRoot) {
      projectsRoot.innerHTML =
        renderGroup("Frontend + Backend", FULLSTACK_PROJECTS) +
        renderGroup("Frontend", FRONTEND_PROJECTS);
    }
    if (skillsGroups) skillsGroups.innerHTML = renderSkills(SKILL_GROUPS);
  })();

  /* ── Particle background ── */
  (function () {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const canvas = document.getElementById("bg-canvas");
    const ctx = canvas.getContext("2d");
    let W, H, rafId;
    function resize() {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener("resize", resize);
    const COUNT = 70,
      LINK = 130,
      REPEL = 90;
    const particles = Array.from({ length: COUNT }, () => {
      const a = Math.random() * Math.PI * 2,
        s = 0.18 + Math.random() * 0.32;
      return {
        x: Math.random() * W,
        y: Math.random() * H,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        r: 0.8 + Math.random() * 1.2,
        lime: Math.random() > 0.45,
      };
    });
    let mx = -999,
      my = -999;
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
    });
    function frame() {
      if (document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      for (const p of particles) {
        const dx = p.x - mx,
          dy = p.y - my,
          d2 = dx * dx + dy * dy;
        if (d2 < REPEL * REPEL && d2 > 0) {
          const d = Math.sqrt(d2),
            f = ((REPEL - d) / REPEL) * 0.012;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
          const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
          if (spd > 1.4) {
            p.vx = (p.vx / spd) * 1.4;
            p.vy = (p.vy / spd) * 1.4;
          }
        }
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) {
          p.x = 0;
          p.vx *= -1;
        }
        if (p.x > W) {
          p.x = W;
          p.vx *= -1;
        }
        if (p.y < 0) {
          p.y = 0;
          p.vy *= -1;
        }
        if (p.y > H) {
          p.y = H;
          p.vy *= -1;
        }
      }
      ctx.lineWidth = 0.5;
      for (let i = 0; i < COUNT; i++) {
        for (let j = i + 1; j < COUNT; j++) {
          const a = particles[i],
            b = particles[j];
          const d = Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2);
          if (d < LINK) {
            ctx.strokeStyle = `rgba(200,245,59,${(1 - d / LINK) * 0.16})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.lime
          ? "rgba(200,245,59,0.38)"
          : "rgba(240,237,232,0.18)";
        ctx.fill();
      }
      rafId = requestAnimationFrame(frame);
    }
    frame();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        frame();
      }
    });
  })();

  /* ── About panel toggle ── */
  (function () {
    const toggle = document.getElementById("about-toggle");
    const grid = document.querySelector("#about .about-grid");
    toggle.addEventListener("click", () => {
      const showing = grid.classList.toggle("show-skills");
      toggle.classList.toggle("flipped");
      toggle.setAttribute("aria-expanded", showing);
      toggle.setAttribute(
        "aria-label",
        showing ? "Show about" : "Show skills",
      );
    });
  })();

  /* ── Project cards fade-in ── */
  (function () {
    const cards = document.querySelectorAll(".proj-card");
    cards.forEach((card) => {
      card.style.opacity = "0";
      card.style.transform = "translateY(30px)";
    });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target;
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
            observer.unobserve(card);
          }
        });
      },
      { threshold: 0.1 },
    );
    cards.forEach((card) => observer.observe(card));
  })();

  /* ── Section scroll ── */
  (function () {
    function scrollTo(id) {
      const target = document.getElementById(id);
      if (target) target.scrollIntoView({ behavior: "smooth" });
    }
    document.querySelectorAll(".nav-links a").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        scrollTo(a.getAttribute("href").slice(1));
      });
    });
    document.querySelectorAll("[data-scroll]").forEach((el) => {
      el.addEventListener("click", () => scrollTo(el.dataset.scroll));
    });
    const sections = ["home", "about", "work", "contact"];
    const navLinks = document.querySelectorAll(".nav-links a");
    const pf = document.querySelector(".pf");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const id = e.target.id;
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { root: pf, threshold: 0, rootMargin: "-50% 0px -50% 0px" },
    );
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
  })();

  /* ── Scroll up from contact → top of work ── */
  (function () {
    const contact = document.getElementById("contact");
    const work = document.getElementById("work");
    const pf = document.querySelector(".pf");
    if (!contact || !work || !pf) return;
    let atContact = false;
    new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (atContact = e.isIntersecting));
      },
      { root: pf, threshold: 0.5 },
    ).observe(contact);
    pf.addEventListener(
      "wheel",
      (e) => {
        if (atContact && e.deltaY < 0) {
          e.preventDefault();
          work.scrollIntoView({ behavior: "smooth", block: "start" });
          atContact = false;
        }
      },
      { passive: false },
    );
  })();

  /* ── Custom cursor + spotlight + click burst + magnetic ── */
  (function () {
    if (
      !window.matchMedia("(pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const dot = document.getElementById("cursor-dot");
    const ring = document.getElementById("cursor-ring");
    const canvas = document.getElementById("spotlight");
    const ctx = canvas.getContext("2d");
    let mx = -999,
      my = -999,
      rx = -999,
      ry = -999,
      visible = false;
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);
    function drawSpotlight() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!visible) return;
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, 260);
      g.addColorStop(0, "rgba(200,245,59,0.055)");
      g.addColorStop(0.5, "rgba(200,245,59,0.018)");
      g.addColorStop(1, "transparent");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }
    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!visible) {
        rx = mx;
        ry = my;
        visible = true;
        dot.style.opacity = "1";
        ring.style.opacity = "1";
      }
      dot.style.left = mx + "px";
      dot.style.top = my + "px";
    });
    document.addEventListener("mouseleave", () => {
      visible = false;
      dot.style.opacity = "0";
      ring.style.opacity = "0";
    });
    function lerp(a, b, t) {
      return a + (b - a) * t;
    }
    let tickId;
    function tick() {
      if (document.hidden) return;
      rx = lerp(rx, mx, 0.11);
      ry = lerp(ry, my, 0.11);
      ring.style.left = rx + "px";
      ring.style.top = ry + "px";
      drawSpotlight();
      tickId = requestAnimationFrame(tick);
    }
    tick();
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        cancelAnimationFrame(tickId);
      } else {
        tick();
      }
    });
    const interactives = document.querySelectorAll(
      "a, .nav-cta, .btn-primary, .btn-ghost, .scroll-arrow, .proj-card, .skill-chip, .hero-badge, .contact-link, .contact-email",
    );
    interactives.forEach((el) => {
      el.addEventListener("mouseenter", () => {
        dot.classList.add("active");
        ring.classList.add("active");
      });
      el.addEventListener("mouseleave", () => {
        dot.classList.remove("active");
        ring.classList.remove("active");
      });
    });
    document.addEventListener("mousedown", () =>
      ring.classList.add("clicking"),
    );
    document.addEventListener("mouseup", () =>
      ring.classList.remove("clicking"),
    );
    document.addEventListener("click", (e) => {
      const burst = document.createElement("div");
      burst.className = "click-burst";
      burst.style.left = e.clientX + "px";
      burst.style.top = e.clientY + "px";
      for (let i = 0; i < 2; i++) {
        const r = document.createElement("div");
        r.className = "c-ring";
        burst.appendChild(r);
      }
      for (let i = 0; i < 8; i++) {
        const p = document.createElement("div");
        p.className = "c-dot";
        p.style.setProperty("--a", (i / 8) * 360 + "deg");
        p.style.setProperty("--d", i * 0.018 + "s");
        burst.appendChild(p);
      }
      document.body.appendChild(burst);
      setTimeout(() => burst.remove(), 800);
    });
    document.querySelectorAll(".btn-primary, .nav-cta").forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const r = btn.getBoundingClientRect();
        btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.28}px,${(e.clientY - (r.top + r.height / 2)) * 0.28}px)`;
      });
      btn.addEventListener("mouseleave", () => {
        btn.style.transform = "";
      });
    });
  })();