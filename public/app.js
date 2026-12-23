// Anyting Possible v2.3 Shared Script
// Replace GAS_DIRECT_WEBHOOK_URL with your live Google Apps Script Web App URL if hosting outside Cloudflare Pages.
const GAS_DIRECT_WEBHOOK_URL = "";

document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggleBtn = document.querySelector(".mobile-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => nav.classList.toggle("open"));
  }

  // FAQ accordion
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      if (item) item.classList.toggle("open");
    });
  });

  // Bilingual SOP checklist demo toggle
  const langButtons = document.querySelectorAll("[data-sop-lang]");
  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const lang = btn.getAttribute("data-sop-lang");
      langButtons.forEach((b) => b.classList.toggle("btn-primary", b === btn));
      langButtons.forEach((b) => b.classList.toggle("btn-secondary", b !== btn));
      document.querySelectorAll("[data-en][data-es]").forEach((el) => {
        el.textContent = lang === "es" ? el.getAttribute("data-es") : el.getAttribute("data-en");
      });
    });
  });

  // Inquiry form submission wired to Google Apps Script webhook
  const form = document.getElementById("inquiryForm");
  const statusEl = document.getElementById("formStatus");
  if (form && statusEl) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      statusEl.className = "form-status";
      statusEl.textContent = "Sending inquiry...";
      const fd = new FormData(form);
      const payload = {
        name: fd.get("fullName") || "",
        business: fd.get("companyName") || "",
        contactInfo: fd.get("email") || fd.get("phone") || "",
        interest: fd.get("packageCode") || "EXPRESS_149",
        interestLabel: fd.get("packageCode") || "SOP Consultation",
        callbackWindow: fd.get("callbackWindow") || "ASYNC_EMAIL",
        sopLang: fd.get("sopLang") || "BILINGUAL_EN_ES",
        painPoint: fd.get("challenge") || "",
        sourcePage: window.location.pathname || "index.html",
        uiLang: "EN"
      };
      const endpoint = GAS_DIRECT_WEBHOOK_URL || "/api/inquiry";
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Request failed");
        statusEl.className = "form-status ok";
        statusEl.textContent = "Inquiry delivered successfully. We will follow up by email.";
        form.reset();
      } catch {
        statusEl.className = "form-status err";
        statusEl.textContent = "Could not reach the webhook endpoint right now. Email jake@anytingpossible.com directly.";
      }
    });
  }
});
