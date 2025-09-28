import { config } from '../../../env/index.js';

fetch(`${config.baseURL}layout/header.html`)
  .then(response => response.text())
  .then(headerHTMLText => {
    document.querySelector(".container").insertAdjacentHTML("afterbegin", headerHTMLText);
  })
  .catch(error => {
    console.error("Error loading header:", error);
  });