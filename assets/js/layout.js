// layout.js
let lastWidth = window.innerWidth;

const controlPanel = document.getElementById("controlPanel");
const collapsedBtn = document.getElementById("collapsedBtn");
const panelContent = controlPanel.querySelector(".panel-content");
const layoutGrid = document.querySelector(".layout-grid");

export function initControlPanelState() {
  const icon = collapsedBtn.querySelector("i");
  if (controlPanel.classList.contains("collapsed")) {
    panelContent.style.maxHeight = "0px";
    panelContent.style.opacity = "0";
    layoutGrid.classList.add("expanded");
    icon.classList.remove("fa-regular", "fa-copy");
    icon.classList.add("fa-solid", "fa-copy");
  } else {
    panelContent.style.maxHeight = panelContent.scrollHeight + "px";
    panelContent.style.opacity = "1";
    layoutGrid.classList.remove("expanded");
    icon.classList.remove("fa-solid", "fa-copy");
    icon.classList.add("fa-regular", "fa-copy");
  }
}

export function setupLayoutEvents() {
  collapsedBtn.addEventListener("click", () => {
    controlPanel.classList.toggle("collapsed");
    initControlPanelState();
  });

  window.addEventListener("resize", () => {
    const newWidth = window.innerWidth;
    const crossed = (lastWidth > 768 && newWidth <= 768) || (lastWidth <= 768 && newWidth > 768);

    if (crossed) {
      controlPanel.classList.remove("collapsed");
      initControlPanelState();
    }

    lastWidth = newWidth;
  });
}
