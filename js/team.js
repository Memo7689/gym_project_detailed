/* ===== Team page script ===== */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("team-grid");
  if (!grid) return;
  grid.innerHTML = TEAM.map(m => `
    <article class="coach-card">
      <div class="coach-photo"><img src="${m.img}" alt="${m.name}" loading="lazy" /></div>
      <div class="coach-body">
        <h3>${m.name}</h3>
        <span class="coach-role">${m.role}</span>
        <p>${m.bio}</p>
      </div>
    </article>
  `).join("");
});
