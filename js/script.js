const WHATSAPP_NUMBER = "5511999999999";

const menuToggle = document.querySelector(".menu-toggle");

const mainNav = document.querySelector(".main-nav");

menuToggle?.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  menuToggle.innerHTML = isOpen
    ? '<i data-lucide="x"></i>'
    : '<i data-lucide="menu"></i>';
  window.lucide?.createIcons();
});

mainNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) {
      menuToggle.innerHTML = '<i data-lucide="menu"></i>';
      window.lucide?.createIcons();
    }
  });
});

const dateInput = document.querySelector("#date");

if (dateInput) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .split("T")[0];
  dateInput.min = localToday;
}

document.querySelector("#booking-form")?.addEventListener("submit", (event) => {
  event.preventDefault();
  const form = new FormData(event.currentTarget);
  const name = String(form.get("name")).trim();
  const service = String(form.get("service"));
  const date = String(form.get("date"));
  const time = String(form.get("time"));
  const note = String(form.get("message") || "").trim();
  if (!name || !service || !date || !time) {
    alert("Preencha seu nome, serviço, data e horário.");
    return;
  }
  if (WHATSAPP_NUMBER === "5511999999999") {
    alert("Configure o número real do WhatsApp em js/script.js antes de publicar o site.");
    return;
  }
  const [year, month, day] = date.split("-");
  const formattedDate = `${day}/${month}/${year}`;
  const message = [
    "Olá! Gostaria de agendar um horário.",
    "",
    `Nome: ${name}`,
    `Serviço: ${service}`,
    `Data preferida: ${formattedDate}`,
    `Horário preferido: ${time}`,
    note ? `Observação: ${note}` : ""
  ].filter(Boolean).join("\n");
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank", "noopener,noreferrer");
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));

document.querySelector("#year").textContent = new Date().getFullYear();

window.lucide?.createIcons();
