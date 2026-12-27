document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile drawer menu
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

  // 2. Menu category tabs
  const tabs = document.querySelectorAll(".menu-tab");
  const panels = document.querySelectorAll(".menu-panel");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const targetId = tab.dataset.target;
      tabs.forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      panels.forEach((p) => p.classList.remove("is-active"));

      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      const target = document.getElementById(targetId);
      if (target) target.classList.add("is-active");
    });
  });

  // 3. Demo reservation form
  const form = document.getElementById("salon-form");
  const successBox = document.getElementById("salon-form-success");
  if (form && successBox) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const nameInput = document.getElementById("salon-name");
      const name = nameInput ? nameInput.value.trim() : "";
      successBox.innerHTML = `<strong>${name || "お客さま"}様、仮予約を受け付けました！</strong><br />※こちらはポートフォリオ用デモサイトのため、実際の送信・予約確定は行われません。`;
      successBox.classList.add("is-visible");
      form.reset();
    });
  }
});
