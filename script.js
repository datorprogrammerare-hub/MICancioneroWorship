// Animación de aparición suave
document.addEventListener("DOMContentLoaded", () => {
  const sections = document.querySelectorAll("section");
  sections.forEach(sec => {
    sec.style.opacity = 0;
    sec.style.transition = "opacity 1s ease-in-out";
  });

  let delay = 300;
  sections.forEach(sec => {
    setTimeout(() => sec.style.opacity = 1, delay);
    delay += 300;
  });
});
