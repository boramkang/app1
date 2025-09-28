import { config } from '../../../env/index.js';

fetch(`${config.baseURL}layout/sidebar.html`)
  .then(response => response.text())
  .then(sidebarHTMLText => {
    document.querySelector(".main-container").insertAdjacentHTML("afterbegin", sidebarHTMLText);
  })
  .catch(error => {
    console.error("Error loading sidebar:", error);
  });