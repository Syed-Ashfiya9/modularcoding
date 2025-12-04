// js/signup.js
import { navbar } from "./navbar.js";
import { footer } from "./footer.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = navbar();
  document.getElementById("footer").innerHTML = footer();

  const form = document.getElementById("signup-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (!name || !email || !password) {
      alert("Please fill all fields.");
      return;
    }

    const user = { name, email, password };

    // store single user (you can extend to array if needed)
    localStorage.setItem("user", JSON.stringify(user));

    alert("Signup successful! Please login.");
    window.location.href = "login.html";
  });
});