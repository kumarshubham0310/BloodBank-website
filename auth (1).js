const signupForm = document.getElementById("signupForm");
const loginForm = document.getElementById("loginForm");
const adminLoginForm = document.getElementById("adminLoginForm");

if (signupForm) {
  signupForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const user = {
      id: Date.now(),
      name: document.getElementById("signupName").value,
      email: document.getElementById("signupEmail").value,
      password: document.getElementById("signupPassword").value,
      role: document.getElementById("signupRole").value || "requester"
    };

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const exists = users.find(u => u.email === user.email);

    if (exists) {
      alert("This email is already registered. Please login.");
      return;
    }

    users.push(user);
    localStorage.setItem("users", JSON.stringify(users));
    alert("Signup successful! Please login now.");
    window.location.href = "login.html";
  });
}

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const validUser = users.find(
      u => u.email === email && u.password === password && u.role === "requester"
    );

    if (validUser) {
      localStorage.setItem("loggedInUser", JSON.stringify(validUser));
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid email or password, or use hospital login for hospital access.");
    }
  });
}

if (adminLoginForm) {
  adminLoginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("adminEmail").value;
    const password = document.getElementById("adminPassword").value;
    const users = JSON.parse(localStorage.getItem("users")) || [];

    if (email === "admin@bloodconnect.com" && password === "Admin123") {
      localStorage.setItem("loggedInUser", JSON.stringify({
        id: "hospital-1",
        name: "BloodConnect Hospital",
        email: "admin@bloodconnect.com",
        role: "hospital"
      }));
      window.location.href = "dashboard.html";
      return;
    }

    const validHospital = users.find(
      u => u.email === email && u.password === password && u.role === "hospital"
    );

    if (validHospital) {
      localStorage.setItem("loggedInUser", JSON.stringify(validHospital));
      window.location.href = "dashboard.html";
    } else {
      alert("Invalid hospital credentials.");
    }
  });
}
