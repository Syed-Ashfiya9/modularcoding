// js/index.js
import { navbar } from "./navbar.js";
import { footer } from "./footer.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = navbar();
  document.getElementById("footer").innerHTML = footer();
});