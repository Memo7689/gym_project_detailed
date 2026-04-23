/* ===== Home page script: render featured products + courses ===== */
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("featured-grid");
  if (grid) {
    const featured = PRODUCTS.slice(0, 4);
    grid.innerHTML = featured.map(p => `
      <a class="f-card" href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
        <div class="f-card-body">
          <h3>${p.name}</h3>
          <span class="price">$${p.price.toFixed(2)}</span>
        </div>
      </a>
    `).join("");
  }

  const courseGrid = document.getElementById("course-grid");
  if (courseGrid) {
    courseGrid.innerHTML = COURSES.map(c => `
      <div class="course-card">
        <div class="course-icon">${c.icon}</div>
        <h3>${c.name}</h3>
        <p>${c.desc}</p>
      </div>
    `).join("");
  }
});
