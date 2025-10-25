const form = document.getElementById("registerForm");
const message = document.getElementById("message");
const usersList = document.getElementById("users");

// Load existing users
window.onload = function () {
  showUsers();
};

// Register form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const fullname = document.getElementById("fullname").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;

  if (password !== confirmPassword) {
    message.textContent = "❌ Passwords do not match!";
    return;
  }
  if (password.length < 6) {
    message.textContent = "⚠️ Password must be at least 6 characters!";
    return;
  }

  // Create user object
  const user = { fullname, email, password };

  // Save to localStorage
  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  // Clear form
  form.reset();
  message.textContent = "✅ Registration Successful!";
  showUsers();
});

// Show users in list
function showUsers() {
  const users = JSON.parse(localStorage.getItem("users")) || [];
  usersList.innerHTML = "";
  users.forEach((user, index) => {
    const li = document.createElement("li");
    li.textContent = `${index + 1}. ${user.fullname} (${user.email})`;
    usersList.appendChild(li);
  });
}
