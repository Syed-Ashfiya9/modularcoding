// js/todos.js
import { navbar } from "./navbar.js";
import { footer } from "./footer.js";
import { displayTodos } from "./displayTodos.js";

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("navbar").innerHTML = navbar();
  document.getElementById("footer").innerHTML = footer();

  // protect route: only logged-in user can access
  const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));

  if (!loggedInUser) {
    alert("You must be logged in to view todos.");
    window.location.href = "login.html";
    return;
  }

  const todosStatus = document.getElementById("todos-status");

  todosStatus.textContent = "Loading todos...";

  fetch("https://jsonplaceholder.typicode.com/todos?_limit=20")
    .then((res) => res.json())
    .then((data) => {
      todosStatus.textContent = Showing ${data.length} todos;
      displayTodos(data);
    })
    .catch((err) => {
      console.error(err);
      todosStatus.textContent = "Failed to load todos.";
    });
});