// Anyting Possible v2.3.2 — QA-Debugged Multi-Page Script & Live GAS Webhook
const GAS_DIRECT_WEBHOOK_URL = "https://script.google.com/macros/s/AKfycbzo2o4Zijm6NdEbCmiQsEx0rAeZjqPqkmG1ANI8h-hkqcsR5MhTGYEfCMIJc0y-w046Qg/exec";

document.addEventListener("DOMContentLoaded", () => {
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

  // 2. Active navigation highlighting (supports clean Cloudflare URLs like /pricing and /pricing.html)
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
    if (matchingOption) {
      pkgSelectEl.value = preselectedPkg;
    }
  }

  // 4. Accessible FAQ accordion (+ / - icon & aria-expanded sync)
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (!item) return;
      const isOpen = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      const iconSpan = btn.querySelector("span");
      if (iconSpan) {
        iconSpan.textContent = isOpen ? "\u2212" : "+";
      }
    });
  });

  // 5. Interactive Sample SOP bilingual toggle + live checklist progress counter
  const sopChecks = document.querySelectorAll(".sop-demo-check");
  const sopProgress = document.getElementById("sopProgress");
  const resetSopBtn = document.getElementById("resetSopDemo");
  let currentSopLang = "en";

  function updateSopProgress() {
    if (!sopProgress || sopChecks.length === 0) return;
    let checkedCount = 0;
    sopChecks.forEach((chk) => {
      const row = chk.closest(".sop-check-row");
      if (row) row.classList.toggle("checked", chk.checked);
      if (chk.checked) checkedCount += 1;
    });
    sopProgress.textContent = currentSopLang === "es"
      ? `${checkedCount} / ${sopChecks.length} Completados`
      : `${checkedCount} / ${sopChecks.length} Completed`;
  }

  sopChecks.forEach((chk) => chk.addEventListener("change", updateSopProgress));
  if (resetSopBtn) {
    resetSopBtn.addEventListener("click", () => {
      sopChecks.forEach((chk) => { chk.checked = false; });
      updateSopProgress();
    });
  }

  const langButtons = document.querySelectorAll("[data-sop-lang]");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSopLang = btn.getAttribute("data-sop-lang") || "en";
      langButtons.forEach((b) => {
        b.classList.toggle("btn-primary", b === btn);
        b.classList.toggle("btn-secondary", b !== btn);
      });
      document.querySelectorAll("[data-en][data-es]").forEach((el) => {
        el.textContent = currentSopLang === "es" ? el.getAttribute("data-es") : el.getAttribute("data-en");
      });
      if (resetSopBtn) {
        resetSopBtn.textContent = currentSopLang === "es" ? "Reiniciar Casillas" : "Reset Checkboxes";
      }
      updateSopProgress();
    });
  });

  // 6. Inquiry form submission (/api/inquiry proxy first, direct Google Apps Script fallback, anti-spam & double-click lock)
  const form = document.getElementById("inquiryForm");
  const statusEl = document.getElementById("formStatus");
  const submitBtn = document.getElementById("submitBtn");

  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (submitBtn) submitBtn.disabled = true;
      statusEl.className = "form-status";
      statusEl.textContent = "Sending inquiry...";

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
        uiLang: "EN"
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
        statusEl.textContent = "Inquiry delivered! Check for a confirmation reply from jake@anytingpossible.com.";
        form.reset();
      } else {
        statusEl.className = "form-status err";
        statusEl.textContent = "Could not reach the inquiry server right now. Please email jake@anytingpossible.com or call (818) 233-1899.";
      }
      if (submitBtn) submitBtn.disabled = false;
    });
  }
});
