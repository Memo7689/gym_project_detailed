/* Contact page: validate + store messages in LocalStorage */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();
    let ok = true;
    document.getElementById("name-err").textContent = "";
    document.getElementById("email-err").textContent = "";
    document.getElementById("message-err").textContent = "";

    if (name.length < 2){ document.getElementById("name-err").textContent = "Please enter your name."; ok = false; }
    if (!/^\S+@\S+\.\S+$/.test(email)){ document.getElementById("email-err").textContent = "Enter a valid email."; ok = false; }
    if (message.length < 10){ document.getElementById("message-err").textContent = "Message must be at least 10 characters."; ok = false; }
    if (!ok) return;

    const messages = JSON.parse(localStorage.getItem("gym_messages") || "[]");
    messages.push({ name, email, message, date: new Date().toISOString() });
    localStorage.setItem("gym_messages", JSON.stringify(messages));
    form.reset();
    showToast("Message sent! We'll get back to you.");
  });
});
