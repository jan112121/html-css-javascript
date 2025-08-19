// main.js
import { setupMenuEvents, closeAllMenus } from "./menu.js";
import { initControlPanelState, setupLayoutEvents } from "./layout.js";
import { setupDropdownToggles } from "./dropdowns.js";
import { renderSubjectChart,renderBarchart, renderPieChart, eventTimelineChart } from "./chartline.js";

window.addEventListener("DOMContentLoaded", () => {
  setupMenuEvents();
  setupLayoutEvents();
  setupDropdownToggles();
  initControlPanelState();

  renderSubjectChart();
  renderBarchart();
  renderPieChart();
  eventTimelineChart();
});
