document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile navigation drawer
  const toggle = document.querySelector(".menu-toggle");
  const mobileNav = document.querySelector(".nav-mobile");
  const mobileLinks = document.querySelectorAll(".nav-mobile a");

  const closeMenu = () => {
    if (!toggle || !mobileNav) return;
    toggle.classList.remove("is-open");
    mobileNav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  };

  if (toggle && mobileNav) {
    toggle.addEventListener("click", () => {
      const open = toggle.classList.toggle("is-open");
      mobileNav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    });
    mobileLinks.forEach((link) => link.addEventListener("click", closeMenu));
  }

  // 2. FAQ accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // 3. Demo reservation form submission
  const form = document.getElementById("trial-form");
  const successBox = document.getElementById("form-success");
  if (form && successBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("res-name");
      const name = nameInput ? nameInput.value.trim() : "";
      successBox.innerHTML = `<strong>${name || "お客さま"}様、体験予約を受け付けました！</strong><br />※こちらはポートフォリオ用デモサイトのため、実際の送信・課金は行われません。`;
      successBox.classList.add("is-visible");
      form.reset();
    });
  }
});
