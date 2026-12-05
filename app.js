document.addEventListener("DOMContentLoaded", () => {
  const langButtons = document.querySelectorAll(".lang-btn");
  const burgerBtn = document.getElementById("burgerBtn");
  const mainNav = document.getElementById("mainNav");
  const navLinks = mainNav.querySelectorAll("a");
  const contactForm = document.getElementById("contactForm");
  const feedbackEl = document.getElementById("formFeedback");

  let currentLang = localStorage.getItem("portfolio_lang") || "en";
  if (!translations[currentLang]) currentLang = "en";

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem("portfolio_lang", lang);
    document.documentElement.lang = lang;

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const value = translations[lang][key];
      if (value) {
        el.textContent = value;
      }
    });

    langButtons.forEach((btn) => {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  burgerBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    burgerBtn.setAttribute("aria-expanded", String(isOpen));
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      burgerBtn.setAttribute("aria-expanded", "false");
    });
  });

  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("senderName").value.trim();
    const email = document.getElementById("senderEmail").value.trim();
    const message = document.getElementById("senderMessage").value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    feedbackEl.className = "form-feedback";

    if (!name || !email || !message) {
      feedbackEl.textContent = translations[currentLang]["val.empty"];
      feedbackEl.classList.add("error");
      return;
    }

    if (!emailPattern.test(email)) {
      feedbackEl.textContent = translations[currentLang]["val.invalidEmail"];
      feedbackEl.classList.add("error");
      return;
    }

    const successTemplate = translations[currentLang]["val.success"];
    feedbackEl.textContent = successTemplate.replace("{name}", name);
    feedbackEl.classList.add("success");
    contactForm.reset();
  });

  applyLanguage(currentLang);
});