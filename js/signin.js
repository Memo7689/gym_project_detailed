/* ===== Signin script: validates against LocalStorage users ===== */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signin-form");
  const err = document.getElementById("login-err");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    err.textContent = "";
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    if (!email || !password){ err.textContent = "Please fill in both fields."; return; }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    if (!user){ err.textContent = "Wrong email or password."; return; }

    setCurrentUser({ name: user.name, email: user.email });
    showToast("Signed in!");
    setTimeout(() => window.location.href = "home.html", 600);
  });
});
