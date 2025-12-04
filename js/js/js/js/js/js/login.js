// js/login.js
import { navbar } from "./navbar.js";
import { footer } from "./footer.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = navbar();
  document.getElementById("footer").innerHTML = footer();

  const form = document.getElementById("login-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = form.email.value.trim();
    const password = form.password.value.trim();

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser) {
      alert("No user found. Please signup first.");
      return;
    }

    if (email === storedUser.email && password === storedUser.password) {
      // mark as logged in
      localStorage.setItem("loggedInUser", JSON.stringify(storedUser));
      alert("Login successful!");
      window.location.href = "todos.html";
    } else {
      alert("Invalid email or password.");
    }
  });
});