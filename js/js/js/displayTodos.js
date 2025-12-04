// js/displayTodos.js
export function displayTodos(data) {
  const container = document.getElementById("todos-container");

  if (!container) {
    console.warn("No #todos-container element found on this page.");
    return;
  }

  container.innerHTML = "";

  data.forEach((todo) => {
    const card = document.createElement("div");
    card.className = "todo-card";

    card.innerHTML = `
      <h3>${todo.title}</h3>
      <p>Status: <strong>${todo.completed ? "Completed" : "Pending"}</strong></p>
      <p>Todo ID: ${todo.id}</p>
    `;

    container.appendChild(card);
  });
}