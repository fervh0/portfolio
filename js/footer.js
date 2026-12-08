const huidigJaar = new Date().getFullYear();
for (const footerJaartal of document.querySelectorAll("[data-jaar]")) {
  footerJaartal.textContent = huidigJaar;
}
