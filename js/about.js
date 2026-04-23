document.addEventListener("DOMContentLoaded", () => {
  const stats = document.querySelectorAll(".stat strong");
  const animate = (el) => {
    const text = el.textContent;
    const num = parseInt(text.replace(/\D/g, ""), 10);
    if (!num) return;
    const suffix = text.replace(/[\d,]/g, "");
    let current = 0;
    const step = Math.max(1, Math.floor(num / 40));
    const tick = () => {
      current += step;
      if (current >= num){ el.textContent = num + suffix; return; }
      el.textContent = current + suffix;
      requestAnimationFrame(tick);
    };
    tick();
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting){ animate(e.target); io.unobserve(e.target); } });
  }, { threshold: 0.5 });
  stats.forEach(s => io.observe(s));
});
