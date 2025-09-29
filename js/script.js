// FAQ Accordion
document.querySelectorAll(".accordion-button").forEach(btn => {
  btn.addEventListener("click", () => {
    const item = btn.parentElement;
    item.classList.toggle("active");
  });
});
