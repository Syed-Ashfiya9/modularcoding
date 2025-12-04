// js/navbar.js
export function navbar() {
  return `
    <nav class="navbar">
      <div class="nav-left">
        <a href="index.html" class="logo">MyApp</a>
      </div>
      <div class="nav-right">
        <a href="index.html">Home</a>
        <a href="signup.html">Signup</a>
        <a href="login.html">Login</a>
        <a href="todos.html">Todos</a>
      </div>
    </nav>
  `;
}