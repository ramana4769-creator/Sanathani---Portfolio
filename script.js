// Smooth, lightweight enhancement: reveal sections as they enter view.
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });
document.querySelectorAll(".section, .metrics, .contact").forEach((el) => observer.observe(el));
