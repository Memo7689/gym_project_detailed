/* ===== Membership page ===== */
const PLANS = [
  {
    name: "Basic", tag: "For self-starters", monthly: 29, yearly: 279,
    features: [
      { t:"24/7 gym floor access", on:true },
      { t:"Locker room & showers", on:true },
      { t:"Free WiFi", on:true },
      { t:"Group classes", on:false },
      { t:"1-on-1 coaching", on:false },
      { t:"Nutrition plan", on:false }
    ],
    featured:false, cta:"Start Basic"
  },
  {
    name: "Beast", tag: "Most popular", monthly: 59, yearly: 567,
    features: [
      { t:"Everything in Basic", on:true },
      { t:"Unlimited group classes", on:true },
      { t:"2 personal training sessions/mo", on:true },
      { t:"Basic nutrition plan", on:true },
      { t:"2 guest passes/mo", on:true },
      { t:"Recovery zone access", on:false }
    ],
    featured:true, cta:"Become a Beast"
  },
  {
    name: "Elite", tag: "Maximum results", monthly: 119, yearly: 1143,
    features: [
      { t:"Everything in Beast", on:true },
      { t:"Unlimited 1-on-1 coaching", on:true },
      { t:"Custom nutrition plan", on:true },
      { t:"Sauna, ice bath, massage", on:true },
      { t:"5 guest passes/mo", on:true },
      { t:"Priority class booking", on:true }
    ],
    featured:false, cta:"Go Elite"
  }
];

let billing = "monthly";

function renderPlans(){
  const wrap = document.getElementById("plans");
  wrap.innerHTML = PLANS.map(p => {
    const price = billing === "monthly" ? p.monthly : p.yearly;
    const period = billing === "monthly" ? "/mo" : "/yr";
    return `
      <div class="plan-card ${p.featured?'featured':''}">
        ${p.featured?'<div class="plan-badge">Most Popular</div>':''}
        <div class="plan-name">${p.name}</div>
        <div class="plan-tag">${p.tag}</div>
        <div class="plan-price"><span class="currency">$</span>${price}<span class="period">${period}</span></div>
        <ul class="plan-features">
          ${p.features.map(f=>`<li class="${f.on?'':'off'}">${f.t}</li>`).join('')}
        </ul>
        <button class="plan-cta" data-plan="${p.name}">${p.cta}</button>
      </div>`;
  }).join('');

  wrap.querySelectorAll(".plan-cta").forEach(btn=>{
    btn.addEventListener("click", ()=>{
      const planName = btn.dataset.plan;
      const ok = confirm(`Confirm joining the ${planName} plan (${billing})?`);
      if (ok){
        alert(`Welcome to IronBeast ${planName}! 💪 Our team will contact you shortly.`);
        showToast(`Joined ${planName} plan`);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", ()=>{
  renderNav("membership.html");
  renderFooter();
  renderPlans();

  const m = document.getElementById("bill-monthly");
  const y = document.getElementById("bill-yearly");
  m.addEventListener("click", ()=>{ billing="monthly"; m.classList.add("active"); y.classList.remove("active"); renderPlans(); });
  y.addEventListener("click", ()=>{ billing="yearly"; y.classList.add("active"); m.classList.remove("active"); renderPlans(); });
});
