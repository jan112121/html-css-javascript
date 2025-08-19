// dropdowns.js
export function setupDropdownToggles() {
  document.addEventListener("click", (e) => {
    const toggleBtn = e.target.closest("[data-toggle]");
    const allDropdowns = document.querySelectorAll(".dropdown-panel");

    if (toggleBtn) {
      const targetId = toggleBtn.dataset.toggle;
      const group = toggleBtn.dataset.group;
      const targetDropdown = document.getElementById(targetId);

      allDropdowns.forEach((dropdown) => {
        if (dropdown.dataset.group === group && dropdown !== targetDropdown) {
          dropdown.classList.remove("show");
        }
      });

      targetDropdown?.classList.toggle("show");
    } else {
      allDropdowns.forEach((dropdown) => dropdown.classList.remove("show"));
    }
  });
}
