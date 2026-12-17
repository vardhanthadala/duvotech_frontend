(function () {
  "use strict";

  // 1. Hero Role / Stack Selector
  const roleData = {
    fullstack: {
      readout: "3–5 vetted Full-Stack engineers · Shortlist in 72h",
      cta: "Hire Full-Stack Talent",
    },
    cloud: {
      readout: "AWS, Kubernetes & Terraform specialists · Ramp in 5 days",
      cta: "Hire Cloud & DevOps",
    },
    data: {
      readout: "Senior Data, ML & AI engineers · Live architecture vetted",
      cta: "Hire Data & AI Talent",
    },
    qa: {
      readout: "SDET & QA Automation leads · Zero-regression delivery",
      cta: "Hire QA Automation",
    },
  };

  const rolePills = document.querySelectorAll("[data-role-pill]");
  const readoutEl = document.getElementById("hero-role-readout");
  const heroCtaEl = document.getElementById("hero-role-cta");

  rolePills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.getAttribute("data-role-pill");
      const info = roleData[key];
      if (!info) return;

      rolePills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");

      if (readoutEl) readoutEl.textContent = info.readout;
      if (heroCtaEl) heroCtaEl.textContent = info.cta;
    });
  });

  // 2. Interactive Globe Hub Bar
  const hubData = {
    india: { engineers: "1,400+ Engineers", overlap: "US / EU Overlap", ramp: "72h Shortlist" },
    usa: { engineers: "420+ Engineers", overlap: "EST / PST Native", ramp: "48h Shortlist" },
    uk: { engineers: "310+ Engineers", overlap: "GMT / CET Native", ramp: "72h Shortlist" },
    australia: { engineers: "240+ Engineers", overlap: "AEST / APAC", ramp: "72h Shortlist" },
  };

  const hubPills = document.querySelectorAll("[data-hub-pill]");
  const hubEngineers = document.getElementById("hub-stat-engineers");
  const hubOverlap = document.getElementById("hub-stat-overlap");
  const hubRamp = document.getElementById("hub-stat-ramp");

  hubPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const key = pill.getAttribute("data-hub-pill");
      const info = hubData[key];
      if (!info) return;

      hubPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");

      if (hubEngineers) hubEngineers.textContent = info.engineers;
      if (hubOverlap) hubOverlap.textContent = info.overlap;
      if (hubRamp) hubRamp.textContent = info.ramp;

      // Highlight matching globe marker label if present
      document.querySelectorAll(".globe-marker-label").forEach((lbl) => {
        if (lbl.getAttribute("data-marker") === key) {
          lbl.style.background = "#5969fc";
          lbl.style.color = "#ffffff";
          lbl.style.transform = "scale(1.1)";
        } else {
          lbl.style.background = "";
          lbl.style.color = "";
          lbl.style.transform = "";
        }
      });
    });
  });

  // 3. Cursor-tracking Spotlight for Cards
  document.querySelectorAll(".spotlight-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty("--mouse-x", `${x}px`);
      card.style.setProperty("--mouse-y", `${y}px`);
    });
  });

  // 4. Interactive Tech Stack Switcher
  const stackTabs = document.querySelectorAll("[data-stack-tab]");
  const stackPanels = document.querySelectorAll("[data-stack-panel]");

  stackTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.getAttribute("data-stack-tab");
      stackTabs.forEach((t) => t.classList.remove("is-active"));
      tab.classList.add("is-active");

      stackPanels.forEach((panel) => {
        if (panel.getAttribute("data-stack-panel") === target) {
          panel.classList.add("is-active");
        } else {
          panel.classList.remove("is-active");
        }
      });
    });
  });

  // 5. Rolvatech-style Expanding 01/02/03 Challenge Columns
  const challengeItems = document.querySelectorAll("[data-challenge-item]");
  challengeItems.forEach((item) => {
    item.addEventListener("click", () => {
      challengeItems.forEach((c) => c.classList.remove("is-active"));
      item.classList.add("is-active");
    });
    item.addEventListener("mouseenter", () => {
      if (window.innerWidth >= 768) {
        challengeItems.forEach((c) => c.classList.remove("is-active"));
        item.classList.add("is-active");
      }
    });
  });

  // 6. Careers Role Selector & Application Form Feedback
  const roleChips = document.querySelectorAll("[data-career-role]");
  const roleInput = document.getElementById("careers-role-input");
  roleChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      roleChips.forEach((c) => c.classList.remove("is-active"));
      chip.classList.add("is-active");
      if (roleInput) {
        roleInput.value = chip.getAttribute("data-career-role") || "";
      }
    });
  });

  const careerForm = document.getElementById("careers-apply-form");
  const careerStatus = document.getElementById("careers-form-status");
  if (careerForm && careerStatus) {
    careerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      careerStatus.textContent = "Application received. Our engineering recruitment team will review your profile within 48 hours.";
      careerStatus.style.display = "block";
      careerForm.reset();
      roleChips.forEach((c) => c.classList.remove("is-active"));
    });
  }
})();
