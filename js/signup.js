/* ===== Signup script: validates and stores user in LocalStorage ===== */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("signup-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    let ok = true;

    document.getElementById("name-err").textContent = "";
    document.getElementById("email-err").textContent = "";
    document.getElementById("password-err").textContent = "";

    if (name.length < 2){ document.getElementById("name-err").textContent = "Enter your full name."; ok = false; }
    if (!/^\S+@\S+\.\S+$/.test(email)){ document.getElementById("email-err").textContent = "Enter a valid email."; ok = false; }
    if (password.length < 6){ document.getElementById("password-err").textContent = "Password must be at least 6 characters."; ok = false; }
    if (!ok) return;

    const users = getUsers();
    if (users.some(u => u.email === email)){
      document.getElementById("email-err").textContent = "This email is already registered.";
      return;
    }
    const user = { name, email, password };
    users.push(user);
    saveUsers(users);
    setCurrentUser({ name, email });
    showToast("Account created!");
    setTimeout(() => window.location.href = "home.html", 700);
  });
});
