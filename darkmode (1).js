const darkModeToggle = document.getElementById("darkModeToggle");
const navProfile = document.getElementById("navProfile");

function applyTheme() {
  const mode = localStorage.getItem("theme");
  if (mode === "dark") {
    document.body.classList.add("dark-mode");
  } else {
    document.body.classList.remove("dark-mode");
  }
}

function updateProfileNav() {
  if (!navProfile) return;
  const user = JSON.parse(localStorage.getItem("loggedInUser"));

  if (user) {
    const roleLabels = {
      donor: "Donor",
      requester: "Requester",
      hospital: "Hospital",
      admin: "Admin"
    };

    navProfile.innerHTML = `
      <span class="profile-avatar">👤</span>
      <div class="profile-meta">
        <span class="profile-name">${user.name} (${roleLabels[user.role] || "Member"})</span>
        <span class="profile-role">${roleLabels[user.role] || "Member"}</span>
      </div>
      <button id="logoutBtn" class="profile-logout" type="button">Logout</button>
    `;

    navProfile.classList.remove("hidden");
    navProfile.title = `Signed in as ${user.name}`;

    const logoutBtn = document.getElementById("logoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedInUser");
        window.location.href = "login.html";
      });
    }
  } else {
    navProfile.classList.add("hidden");
  }
}

applyTheme();
updateProfileNav();

if (darkModeToggle) {
  darkModeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  });
}