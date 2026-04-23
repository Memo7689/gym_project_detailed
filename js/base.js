/* ===== Shared logic: products, courses, cart, auth helpers, navbar render ===== */

const PRODUCTS = [
  { id: 1, name: "Whey Protein 2kg", price: 49.99, image: "images/p1.jpg",
    description: "Premium 25g whey protein per serving. Fast-absorbing, low sugar, supports muscle recovery and growth. Chocolate flavor.", category: "supplements" },
  { id: 2, name: "Hex Dumbbells (Pair)", price: 79.00, image: "images/p2.jpg",
    description: "Heavy-duty rubber-coated hex dumbbells. Anti-roll design, ergonomic chrome handle. Sold in pairs, multiple weights available.", category: "equipment" },
  { id: 3, name: "Iron Beast Hoodie", price: 39.50, image: "images/p3.jpg",
    description: "Heavyweight cotton-blend hoodie with embroidered logo. Built for the gym and the streets.", category: "apparel" },
  { id: 4, name: "Stainless Shaker 700ml", price: 19.99, image: "images/p4.jpg",
    description: "Insulated stainless steel shaker. Leak-proof lid, mixing ball included. Keeps shakes cold for 12 hours.", category: "accessories" },
  { id: 5, name: "Pro Lifting Belt", price: 59.00, image: "images/p5.jpg",
    description: "Genuine leather 10mm powerlifting belt. Double-stitched, heavy-duty buckle. IPF-style support for heavy squats and deadlifts.", category: "equipment" },
  { id: 6, name: "Resistance Bands Set", price: 24.99, image: "images/p6.jpg",
    description: "5-band resistance set, 10–50 lb. Perfect for warm-ups, mobility, and home workouts.", category: "accessories" },
  { id: 7, name: "Knee Sleeves (Pair)", price: 34.99, image: "images/p7.jpg",
    description: "7mm neoprene knee sleeves. Joint support and warmth for heavy squats and Olympic lifts.", category: "equipment" },
  { id: 8, name: "Beast Pre-Workout 400g", price: 32.00, image: "images/p8.jpg",
    description: "Explosive pre-workout with caffeine, beta-alanine and citrulline. Crush your hardest sessions.", category: "supplements" },
  { id: 9, name: "Leather Lifting Gloves", price: 22.50, image: "images/p9.jpg",
    description: "Premium leather gloves with wrist wraps. Reinforced palm padding and breathable back.", category: "accessories" },
  { id: 10, name: "Speed Jump Rope", price: 14.99, image: "images/p10.jpg",
    description: "Adjustable steel-cable speed rope with ball-bearing handles. Built for double-unders and conditioning.", category: "accessories" }
];

/* ---- Training courses we offer ---- */
const COURSES = [
  { icon:"🏋️", name:"Strength & Powerlifting", desc:"Squat, bench, deadlift programs from beginner to competition prep." },
  { icon:"🤸", name:"Gymnastics & Calisthenics", desc:"Handstands, muscle-ups, levers and bodyweight strength progressions." },
  { icon:"🔥", name:"HIIT & Conditioning", desc:"High-intensity interval training to burn fat and build a savage engine." },
  { icon:"🥊", name:"Boxing & Kickboxing", desc:"Footwork, combos, pad work and sparring with certified coaches." },
  { icon:"🧘", name:"Yoga & Mobility", desc:"Improve flexibility, recovery and joint health with daily mobility classes." },
  { icon:"💪", name:"Bodybuilding", desc:"Hypertrophy plans for size, symmetry and stage-ready conditioning." },
  { icon:"🏃", name:"CrossFit Style", desc:"Functional WODs mixing lifting, gymnastics and conditioning." },
  { icon:"🥗", name:"Nutrition Coaching", desc:"Macro plans for cutting, bulking or staying lean year-round." }
];

/* ---- Coaching team ---- */
const TEAM = [
  { name:"Marcus Steel", role:"Head Strength Coach", img:"images/coach1.jpg",
    bio:"15+ years of powerlifting and S&C coaching. IPF national-level competitor." },
  { name:"Lara Cruz", role:"HIIT & Conditioning", img:"images/coach2.jpg",
    bio:"NASM-CPT, ex-national track athlete. Specializes in fat loss and athletic conditioning." },
  { name:"Dmitri Volkov", role:"Powerlifting & Bodybuilding", img:"images/coach3.jpg",
    bio:"Pro bodybuilder and 300kg+ deadlifter. Builds size, strength and mindset." },
  { name:"Sofia Reyes", role:"Yoga, Mobility & Gymnastics", img:"images/coach4.jpg",
    bio:"500hr RYT yoga instructor and gymnastics coach. Recovery, flexibility and bodyweight skills." }
];

/* ---- Auth helpers ---- */
function getUsers(){ return JSON.parse(localStorage.getItem("gym_users") || "[]"); }
function saveUsers(u){ localStorage.setItem("gym_users", JSON.stringify(u)); }
function getCurrentUser(){ return JSON.parse(localStorage.getItem("gym_current_user") || "null"); }
function setCurrentUser(u){ localStorage.setItem("gym_current_user", JSON.stringify(u)); }
function logout(){ localStorage.removeItem("gym_current_user"); window.location.href = "signin.html"; }

/* ---- Cart helpers ---- */
function getCart(){ return JSON.parse(localStorage.getItem("gym_cart") || "[]"); }
function saveCart(c){ localStorage.setItem("gym_cart", JSON.stringify(c)); updateCartBadge(); }
function addToCart(productId){
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += 1;
  else cart.push({ id: productId, qty: 1 });
  saveCart(cart);
  showToast("Added to cart");
}
function cartCount(){ return getCart().reduce((n,i)=>n+i.qty,0); }
function updateCartBadge(){
  const el = document.getElementById("cart-count");
  if (el) el.textContent = cartCount();
}

/* ---- Toast ---- */
function showToast(msg){
  let t = document.getElementById("toast");
  if (!t){ t = document.createElement("div"); t.id="toast"; t.className="toast"; document.body.appendChild(t); }
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastT);
  window._toastT = setTimeout(()=>t.classList.remove("show"), 1800);
}

/* ---- Navbar render (shared on every page) ---- */
function renderNav(active){
  const user = getCurrentUser();
  const nav = document.getElementById("site-nav");
  if (!nav) return;
  const link = (href, label) => `<li><a href="${href}" class="${active===href?'active':''}">${label}</a></li>`;
  nav.innerHTML = `
    <div class="nav-inner">
      <a href="home.html" class="logo">IRON<span>BEAST</span></a>
      <button class="burger" id="burger" aria-label="Menu">☰</button>
      <ul class="nav-links" id="nav-links">
        ${link("home.html","Home")}
        ${link("about.html","About")}
        ${link("team.html","Team")}
        ${link("shop.html","Shop")}
        ${link("membership.html","Membership")}
        ${link("contact.html","Contact")}
        <li><a href="checkout.html" aria-label="Cart">🛒 <span class="cart-badge" id="cart-count">0</span></a></li>
        ${user
          ? `<li><span style="color:var(--muted);font-size:.85rem">Hi, ${user.name.split(' ')[0]}</span></li>
             <li><a href="#" id="logout-link" class="nav-cta">Logout</a></li>`
          : `<li><a href="signin.html">Sign in</a></li>
             <li><a href="signup.html" class="nav-cta">Join</a></li>`}
      </ul>
    </div>`;
  document.getElementById("burger").addEventListener("click", ()=>{
    document.getElementById("nav-links").classList.toggle("open");
  });
  const lo = document.getElementById("logout-link");
  if (lo) lo.addEventListener("click", e=>{ e.preventDefault(); logout(); });
  updateCartBadge();
}

function renderFooter(){
  const f = document.getElementById("site-footer");
  if (!f) return;
  f.innerHTML = `
    <span class="logo">IRON<span style="color:var(--accent)">BEAST</span></span>
    <p>© ${new Date().getFullYear()} IronBeast Gym. Train hard. Stay savage.</p>`;
}

/* ---- Auto-init on every page ---- */
document.addEventListener("DOMContentLoaded", () => {
  const page = (location.pathname.split("/").pop() || "home.html");
  renderNav(page);
  renderFooter();
});
