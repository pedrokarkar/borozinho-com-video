const phone = "5511985835587";
const nav = document.querySelector(".nav");
const menu = document.querySelector(".menu-toggle");
menu.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(opened));
  menu.textContent = opened ? "✕" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu.setAttribute("aria-expanded", "false");
  menu.textContent = "☰";
}));
function openWhatsApp(message) {
  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, "_blank", "noopener");
}
document.querySelectorAll(".buy-btn").forEach(button => {
  button.addEventListener("click", () => {
    const product = button.dataset.product;
    openWhatsApp(`Olá, vim pelo site da Borozinho e gostaria de consultar: ${product}. Pode me passar mais informações?`);
  });
});
document.getElementById("quoteForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = {
    interesse: document.getElementById("interest").value,
    marca: document.getElementById("brand").value.trim(),
    modelo: document.getElementById("model").value.trim(),
    ano: document.getElementById("year").value.trim() || "Não informado",
    motor: document.getElementById("engine").value.trim() || "Não informado",
    mensagem: document.getElementById("message").value.trim() || "Sem observações"
  };
  const message = `Olá! Vim pelo site da Borozinho e gostaria de um atendimento.\n\nInteresse: ${data.interesse}\nVeículo: ${data.marca} ${data.modelo}\nAno: ${data.ano}\nMotorização: ${data.motor}\nMensagem: ${data.mensagem}\n\nPode me orientar sobre compatibilidade, valores e disponibilidade?`;
  openWhatsApp(message);
});
