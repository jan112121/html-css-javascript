// menu.js
const profileBtn = document.getElementById("profileBtn");
const userMenu = document.getElementById("userMenu");
const sideMenu = document.getElementById("mobileMenu");
const backdrop = document.getElementById("sideBackdrop");
const msgBtn = document.getElementById("msgBtn");
const msgDropdown = document.getElementById("msgDropdown");
const notifBtn = document.getElementById("notifBtn");
const notifDropdown = document.getElementById("notifDropdown")

function toggleAriaExpanded(el, state) {
  el.setAttribute("aria-expanded", state ? "true" : "false");
}

export function closeAllMenus() {
  userMenu.classList.remove("show");
  sideMenu.classList.remove("show");
  backdrop.classList.remove("show");
  msgDropdown.classList.remove("show");
  notifDropdown.classList.remove("show")
  document.body.style.overflow = "";
  toggleAriaExpanded(profileBtn, false);
}

export function setupMenuEvents() {
  profileBtn.addEventListener("click", () => {
    const isMobile = window.innerWidth <= 768;
    if (isMobile) {
      sideMenu.classList.toggle("show");
      backdrop.classList.toggle("show");
      document.body.style.overflow = sideMenu.classList.contains("show")
        ? "hidden"
        : "";
      toggleAriaExpanded(profileBtn, sideMenu.classList.contains("show"));
    } else {
      userMenu.classList.toggle("show");
      toggleAriaExpanded(profileBtn, userMenu.classList.contains("show"));
    }
  });

  msgBtn.addEventListener("click", () => {
    msgDropdown.classList.toggle("show");
  });

  notifBtn.addEventListener("click", () => {
    notifDropdown.classList.toggle("show")
  })
  document.addEventListener("click", (e) => {
    const isMobile = window.innerWidth <= 768;
    if (
      !isMobile &&
      !profileBtn.contains(e.target) &&
      !userMenu.contains(e.target)
    ) {
      userMenu.classList.remove("show");
      toggleAriaExpanded(profileBtn, false);
    }

    if (
      !notifBtn.contains(e.target) &&
      !notifDropdown.contains(e.target)
    ) {
      notifDropdown.classList.remove("show");
      toggleAriaExpanded(notifBtn, false)
    }

    if (
      !msgBtn.contains(e.target) &&
      !msgDropdown.contains(e.target)
    ) {
      msgDropdown.classList.remove("show");
      toggleAriaExpanded(msgBtn, false)
    }
  });

  backdrop.addEventListener("click", closeAllMenus);
}


document.querySelector('.notif-count').textContent = '4';
