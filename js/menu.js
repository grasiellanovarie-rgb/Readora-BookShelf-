const menuToggle = document.querySelector(".nav-menu-toggle");
const mobileDrawer = document.getElementById("mobileNavDrawer");

if (menuToggle && mobileDrawer) {
  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    mobileDrawer.hidden = isExpanded;
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      menuToggle.setAttribute("aria-expanded", "false");
      mobileDrawer.hidden = true;
    }
  });
}

// Optional: close drawer when Contact Us opens the modal
document.querySelectorAll(".mobile-drawer .open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    menuToggle?.setAttribute("aria-expanded", "false");
    if (mobileDrawer) mobileDrawer.hidden = true;
  });
});
