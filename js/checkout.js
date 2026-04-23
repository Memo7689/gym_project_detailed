/* Checkout: cart + payment methods */
document.addEventListener("DOMContentLoaded", () => {
  const root = document.getElementById("checkout-root");
  let selectedMethod = "card";

  function paymentSection(grand){
    return `
      <div class="payment-section">
        <h2 class="pay-title">Payment Method</h2>
        <div class="pay-methods">
          ${methodCard("card", "💳", "Credit / Debit Card", "Visa, Mastercard, Amex")}
          ${methodCard("paypal", "🅿️", "PayPal", "Pay with your PayPal account")}
          ${methodCard("apple", "", "Apple Pay", "Fast & secure", "")}
          ${methodCard("google", "G", "Google Pay", "Pay with Google")}
          ${methodCard("cod", "💵", "Cash on Delivery", "Pay when you receive")}
        </div>

        <div class="pay-forms">
          <div class="pay-form" data-form="card">
            <div class="form-row">
              <label>Card Number</label>
              <input type="text" id="cc-num" placeholder="1234 5678 9012 3456" maxlength="19" inputmode="numeric"/>
            </div>
            <div class="form-row">
              <label>Cardholder Name</label>
              <input type="text" id="cc-name" placeholder="John Doe"/>
            </div>
            <div class="form-grid">
              <div class="form-row">
                <label>Expiry</label>
                <input type="text" id="cc-exp" placeholder="MM/YY" maxlength="5"/>
              </div>
              <div class="form-row">
                <label>CVV</label>
                <input type="text" id="cc-cvv" placeholder="123" maxlength="4" inputmode="numeric"/>
              </div>
            </div>
          </div>
          <div class="pay-form" data-form="paypal">
            <p class="pay-note">You will be redirected to PayPal to complete your payment of <strong>$${grand.toFixed(2)}</strong>.</p>
          </div>
          <div class="pay-form" data-form="apple">
            <p class="pay-note">Confirm with <strong>Touch ID</strong> or <strong>Face ID</strong> on your Apple device.</p>
          </div>
          <div class="pay-form" data-form="google">
            <p class="pay-note">Pay quickly using cards saved to your Google account.</p>
          </div>
          <div class="pay-form" data-form="cod">
            <p class="pay-note">Pay <strong>$${grand.toFixed(2)}</strong> in cash when your order arrives. An extra $2 handling fee may apply.</p>
          </div>
        </div>
      </div>`;
  }

  function methodCard(id, icon, title, sub, iconClass){
    const cls = iconClass === "" ? "pay-icon-apple" : "pay-icon";
    const content = id === "apple" ? "" : (id === "google" ? `<span class="pay-icon pay-google">G</span>` : `<span class="pay-icon">${icon}</span>`);
    const iconHtml = id === "apple"
      ? `<span class="pay-icon pay-apple"></span>`
      : id === "google"
        ? `<span class="pay-icon pay-google">G</span>`
        : `<span class="pay-icon">${icon}</span>`;
    return `
      <label class="pay-method" data-method="${id}">
        <input type="radio" name="paymethod" value="${id}" ${id==="card"?"checked":""}/>
        ${iconHtml}
        <div class="pay-info"><strong>${title}</strong><span>${sub}</span></div>
        <span class="pay-check">✓</span>
      </label>`;
  }

  function render(){
    const cart = getCart();
    if (!cart.length){
      root.innerHTML = `
        <div class="empty">
          <h2>Your cart is empty</h2>
          <p>Add some gear to get started.</p>
          <a href="shop.html" class="btn btn-primary">Go to Shop</a>
        </div>`;
      return;
    }
    let total = 0;
    const rows = cart.map(item => {
      const p = PRODUCTS.find(x => x.id === item.id);
      if (!p) return "";
      const sub = p.price * item.qty;
      total += sub;
      return `
        <tr>
          <td><div class="cart-row"><img src="${p.image}" alt="${p.name}" /><strong>${p.name}</strong></div></td>
          <td>$${p.price.toFixed(2)}</td>
          <td>
            <div class="qty">
              <button data-dec="${p.id}">−</button>
              <span>${item.qty}</span>
              <button data-inc="${p.id}">+</button>
            </div>
          </td>
          <td>$${sub.toFixed(2)}</td>
          <td><button class="remove-btn" data-rm="${p.id}" title="Remove">×</button></td>
        </tr>`;
    }).join("");

    const shipping = total > 50 ? 0 : 5;
    const grand = total + shipping;

    root.innerHTML = `
      <div class="checkout-grid">
        <div class="checkout-left">
          <table class="cart-table">
            <thead><tr><th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th></th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
          ${paymentSection(grand)}
        </div>
        <aside class="cart-summary">
          <h3 class="sum-title">Order Summary</h3>
          <div class="row"><span>Subtotal</span><span>$${total.toFixed(2)}</span></div>
          <div class="row"><span>Shipping</span><span>${shipping === 0 ? "FREE" : "$" + shipping.toFixed(2)}</span></div>
          <div class="row total"><span>Total</span><span>$${grand.toFixed(2)}</span></div>
          <button id="confirm-btn" class="btn btn-primary btn-block" style="margin-top:1.25rem">🔒 Pay $${grand.toFixed(2)}</button>
          <p class="secure-note">🔒 Secure SSL encrypted checkout</p>
        </aside>
      </div>`;

    root.querySelectorAll("[data-inc]").forEach(b => b.addEventListener("click", () => changeQty(parseInt(b.dataset.inc,10), 1)));
    root.querySelectorAll("[data-dec]").forEach(b => b.addEventListener("click", () => changeQty(parseInt(b.dataset.dec,10), -1)));
    root.querySelectorAll("[data-rm]").forEach(b => b.addEventListener("click", () => removeItem(parseInt(b.dataset.rm,10))));
    document.getElementById("confirm-btn").addEventListener("click", confirmPurchase);

    // Payment method switching
    root.querySelectorAll(".pay-method").forEach(el => {
      el.addEventListener("click", () => {
        const m = el.dataset.method;
        selectedMethod = m;
        root.querySelectorAll(".pay-method").forEach(x => x.classList.toggle("active", x.dataset.method === m));
        root.querySelectorAll(".pay-method input").forEach(i => i.checked = i.value === m);
        root.querySelectorAll(".pay-form").forEach(f => f.classList.toggle("active", f.dataset.form === m));
      });
    });
    // default active
    root.querySelector('.pay-method[data-method="card"]').classList.add("active");
    root.querySelector('.pay-form[data-form="card"]').classList.add("active");

    // Card formatting
    const ccNum = document.getElementById("cc-num");
    if (ccNum) ccNum.addEventListener("input", e => {
      e.target.value = e.target.value.replace(/\D/g,"").replace(/(.{4})/g,"$1 ").trim();
    });
    const ccExp = document.getElementById("cc-exp");
    if (ccExp) ccExp.addEventListener("input", e => {
      let v = e.target.value.replace(/\D/g,"");
      if (v.length >= 3) v = v.slice(0,2) + "/" + v.slice(2,4);
      e.target.value = v;
    });
  }

  function changeQty(id, delta){
    const cart = getCart();
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0){ saveCart(cart.filter(i => i.id !== id)); }
    else { saveCart(cart); }
    render();
  }
  function removeItem(id){
    saveCart(getCart().filter(i => i.id !== id));
    render();
  }

  function validatePayment(){
    if (selectedMethod !== "card") return true;
    const num = (document.getElementById("cc-num").value || "").replace(/\s/g,"");
    const name = (document.getElementById("cc-name").value || "").trim();
    const exp = document.getElementById("cc-exp").value || "";
    const cvv = document.getElementById("cc-cvv").value || "";
    if (num.length < 13){ showToast("Enter a valid card number"); return false; }
    if (!name){ showToast("Enter the cardholder name"); return false; }
    if (!/^\d{2}\/\d{2}$/.test(exp)){ showToast("Enter expiry as MM/YY"); return false; }
    if (cvv.length < 3){ showToast("Enter a valid CVV"); return false; }
    return true;
  }

  function confirmPurchase(){
    const user = getCurrentUser();
    if (!user){
      showToast("Please sign in to checkout");
      setTimeout(() => window.location.href = "signin.html", 800);
      return;
    }
    if (!validatePayment()) return;

    const btn = document.getElementById("confirm-btn");
    btn.disabled = true;
    btn.innerHTML = '<span class="spinner"></span> Processing...';

    const cart = getCart();
    const total = cart.reduce((s,i) => {
      const p = PRODUCTS.find(x => x.id === i.id);
      return s + (p ? p.price * i.qty : 0);
    }, 0);
    const grand = total + (total > 50 ? 0 : 5);

    setTimeout(() => {
      saveCart([]);
      const labels = { card:"Credit Card", paypal:"PayPal", apple:"Apple Pay", google:"Google Pay", cod:"Cash on Delivery" };
      root.innerHTML = `
        <div class="confirmation">
          <div class="check">✓</div>
          <h2>Order Confirmed!</h2>
          <p>Thanks ${user.name.split(' ')[0]}, your order of <strong>$${grand.toFixed(2)}</strong> was placed via <strong>${labels[selectedMethod]}</strong>.</p>
          <p class="order-id">Order #IB-${Date.now().toString().slice(-6)}</p>
          <a href="shop.html" class="btn btn-primary">Keep Shopping</a>
        </div>`;
    }, 1400);
  }

  render();
});
