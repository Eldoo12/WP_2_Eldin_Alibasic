document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const users = JSON.parse(localStorage.getItem("users")) || [];

  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    localStorage.setItem("activeUser", JSON.stringify(user));
    window.open("http://localhost:4200", "_blank");
  } else {
    alert("Pogrešan login");
  }
});
