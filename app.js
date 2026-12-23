// Anyting Possible v2.4 — Full Sitewide EN/ES Switcher, 2-Level SOP Flowchart & Legal Modals
const GAS_DIRECT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzo2o4Zijm6NdEbCmiQsEx0rAeZjqPqkmG1ANI8h-hkqcsR5MhTGYEfCMIJc0y-w046Qg/exec";

document.addEventListener("DOMContentLoaded", () => {
  let siteLang = localStorage.getItem("ap_site_lang") || "en";

  // 1. Mobile navigation drawer toggle + auto-close on link tap
  const toggleBtn = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggleBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 2. Active navigation highlighting
  const rawSegment = window.location.pathname.split("/").filter(Boolean).pop() || "index.html";
  const currentFile = rawSegment.endsWith(".html") ? rawSegment : `${rawSegment}.html`;
  document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
    const href = link.getAttribute("href");
    const isMatch = href === currentFile;
    link.classList.toggle("active", isMatch);
    if (isMatch) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  // 3. Pre-select package dropdown when arriving from Pricing or Sample SOP (?pkg=PILOT_395#contact)
  const params = new URLSearchParams(window.location.search);
  const preselectedPkg = params.get("pkg");
  const pkgSelectEl = document.getElementById("packageCode");
  if (preselectedPkg && pkgSelectEl) {
    const matchingOption = Array.from(pkgSelectEl.options).find((opt) => opt.value === preselectedPkg);
    if (matchingOption) pkgSelectEl.value = preselectedPkg;
  }

  // 4. Accessible FAQ accordion (+ / - icon & aria-expanded sync)
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      const iconSpan = btn.querySelector(".faq-icon");
      if (iconSpan) iconSpan.textContent = isOpen ? "\u2212" : "+";
    });
  });

  // 5. Sample SOP 2-Level Complexity Tabs & Checklist Progress
  const levelBtns = document.querySelectorAll("[data-level-target]");
  const levelPanels = document.querySelectorAll(".sop-level-panel");
  levelBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const targetId = btn.getAttribute("data-level-target");
      levelBtns.forEach((b) => b.classList.toggle("active", b === btn));
      levelPanels.forEach((p) => p.classList.toggle("active", p.id === targetId));
    });
  });

  function updateAllSopProgress() {
    document.querySelectorAll(".sop-level-panel").forEach((panel) => {
      const checks = panel.querySelectorAll(".sop-demo-check");
      const badge = panel.querySelector(".progress-pill");
      if (!badge || checks.length === 0) return;
      let count = 0;
      checks.forEach((chk) => {
        const row = chk.closest(".sop-check-row");
        if (row) row.classList.toggle("checked", chk.checked);
        if (chk.checked) count += 1;
      });
      badge.textContent = siteLang === "es"
        ? `${count} / ${checks.length} Completados`
        : `${count} / ${checks.length} Completed`;
    });
  }

  document.querySelectorAll(".sop-demo-check").forEach((chk) => {
    chk.addEventListener("change", updateAllSopProgress);
  });
  document.querySelectorAll(".reset-sop-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = btn.closest(".sop-level-panel") || document;
      panel.querySelectorAll(".sop-demo-check").forEach((chk) => { chk.checked = false; });
      updateAllSopProgress();
    });
  });

  // 6. Sitewide Bilingual EN | ES Translation Engine (Header switch + Sample SOP buttons synced)
  function applyLanguage(lang) {
    siteLang = lang === "es" ? "es" : "en";
    localStorage.setItem("ap_site_lang", siteLang);
    document.documentElement.setAttribute("lang", siteLang);

    document.querySelectorAll("[data-en][data-es]").forEach((el) => {
      el.textContent = siteLang === "es" ? el.getAttribute("data-es") : el.getAttribute("data-en");
    });
    document.querySelectorAll("[data-en-placeholder][data-es-placeholder]").forEach((el) => {
      el.setAttribute(
        "placeholder",
        siteLang === "es" ? el.getAttribute("data-es-placeholder") : el.getAttribute("data-en-placeholder")
      );
    });

    const headerLangBtn = document.getElementById("siteLangToggle");
    if (headerLangBtn) {
      headerLangBtn.textContent = siteLang === "es" ? "ES | Ver en English" : "EN | Espa\u00f1ol";
      headerLangBtn.setAttribute(
        "aria-label",
        siteLang === "es" ? "Switch site language to English" : "Cambiar idioma del sitio a Espa\u00f1ol"
      );
    }

    document.querySelectorAll("[data-sop-lang]").forEach((b) => {
      const isActive = b.getAttribute("data-sop-lang") === siteLang;
      b.classList.toggle("btn-primary", isActive);
      b.classList.toggle("btn-secondary", !isActive);
    });

    updateAllSopProgress();
  }

  const headerLangBtn = document.getElementById("siteLangToggle");
  if (headerLangBtn) {
    headerLangBtn.addEventListener("click", () => {
      applyLanguage(siteLang === "en" ? "es" : "en");
    });
  }
  document.querySelectorAll("[data-sop-lang]").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-sop-lang") || "en");
    });
  });

  applyLanguage(siteLang);

  // 7. Legal Modals (Privacy Policy, Terms of Service, Consulting Disclaimer)
  const modalBackdrop = document.getElementById("legalModalBackdrop");
  const modalPanels = document.querySelectorAll(".legal-modal-content");
  document.querySelectorAll("[data-legal-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-legal-open");
      if (!modalBackdrop) return;
      modalPanels.forEach((p) => {
        p.style.display = p.getAttribute("data-legal-panel") === key ? "block" : "none";
      });
      modalBackdrop.classList.add("open");
    });
  });
  function closeLegalModal() {
    if (modalBackdrop) modalBackdrop.classList.remove("open");
  }
  document.querySelectorAll("[data-legal-close]").forEach((btn) => {
    btn.addEventListener("click", closeLegalModal);
  });
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeLegalModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLegalModal();
  });

  // 8. Inquiry Form Submission (/api/inquiry proxy first, direct Google Apps Script fallback)
  const form = document.getElementById("inquiryForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitBtn) submitBtn.disabled = true;
      statusEl.className = "form-status";
      statusEl.textContent = siteLang === "es" ? "Enviando solicitud..." : "Sending inquiry...";

      const fd = new FormData(form);
      const pkgSelect = document.getElementById("packageCode");
      const pkgLabel = pkgSelect && pkgSelect.selectedOptions[0]
        ? pkgSelect.selectedOptions[0].textContent
        : (fd.get("packageCode") || "SOP Consultation");
      const emailVal = String(fd.get("email") || "").trim();
      const phoneVal = String(fd.get("phone") || "").trim();
      const contactParts = [emailVal, phoneVal].filter(Boolean);

      const payload = {
        company_website_hp: String(fd.get("company_website_hp") || "").trim(),
        name: String(fd.get("fullName") || "").trim(),
        business: String(fd.get("companyName") || "").trim(),
        contactInfo: contactParts.join(" | "),
        email: emailVal,
        phone: phoneVal,
        interest: fd.get("packageCode") || "EXPRESS_149",
        interestLabel: pkgLabel,
        callbackWindow: fd.get("callbackWindow") || "ASYNC_EMAIL",
        sopLang: fd.get("sopLang") || "BILINGUAL_EN_ES",
        painPoint: String(fd.get("challenge") || "").trim(),
        sourcePage: window.location.pathname || "index.html",
        uiLang: siteLang.toUpperCase()
      };

      let delivered = false;
      if (window.location.protocol.startsWith("http")) {
        try {
          const proxyRes = await fetch("/api/inquiry", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload)
          });
          if (proxyRes.ok) delivered = true;
        } catch (_) {
          // Fall through to direct Google Apps Script webhook
        }
      }

      if (!delivered && GAS_DIRECT_WEBHOOK_URL) {
        try {
          await fetch(GAS_DIRECT_WEBHOOK_URL, {
            method: "POST",
            mode: "no-cors",
            headers: { "Content-Type": "text/plain;charset=utf-8" },
            body: JSON.stringify(payload)
          });
          delivered = true;
        } catch (_) {
          delivered = false;
        }
      }

      if (delivered) {
        statusEl.className = "form-status ok";
        statusEl.textContent = siteLang === "es"
          ? "Solicitud enviada con exito. Revisaremos sus detalles y responderemos desde jake@anytingpossible.com."
          : "Request delivered! We will review your details and reply from jake@anytingpossible.com.";
        form.reset();
      } else {
        statusEl.className = "form-status err";
        statusEl.textContent = siteLang === "es"
          ? "No se pudo conectar en este momento. Escriba directamente a jake@anytingpossible.com o llame al (818) 233-1899."
          : "Could not reach the inquiry server right now. Please email jake@anytingpossible.com or call (818) 233-1899.";
      }
      if (submitBtn) submitBtn.disabled = false;
    });
  }
});
