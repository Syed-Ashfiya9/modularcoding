// js/footer.js
export function footer() {
  const year = new Date().getFullYear();
  return `
    <footer class="footer">
      <p>© ${year} My Modular JS App</p>
    </footer>
  `;
}