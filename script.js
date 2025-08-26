// Animación del formulario al enviar
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".formulario");
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("¡Gracias por tu mensaje! Pronto nos pondremos en contacto 🥐");
        form.reset();
      });
    }
  });
  