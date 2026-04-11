const searchBtn = document.getElementById("searchBtn");
const resultsBox = document.getElementById("searchResults");
const searchMessage = document.getElementById("searchMessage");

function getDonors() {
  return JSON.parse(localStorage.getItem("donors")) || [];
}

function renderDonors(list) {
  if (!resultsBox) return;

  if (list.length === 0) {
    resultsBox.innerHTML = "";
    if (searchMessage) {
      searchMessage.textContent = "No available partners found for the selected blood group and city.";
    }
    return;
  }

  if (searchMessage) {
    searchMessage.textContent = `${list.length} partner(s) found.`;
  }

  resultsBox.innerHTML = list.map((donor) => `
    <div class="data-card">
      <h3>${donor.name}</h3>
      <p><strong>Blood Group:</strong> ${donor.blood}</p>
      <p><strong>City:</strong> ${donor.city}</p>
      <p><strong>State:</strong> ${donor.state}</p>
      <p><strong>Phone:</strong> ${donor.phone}</p>
      <p><strong>Email:</strong> ${donor.email}</p>
      <p><strong>Status:</strong> ${donor.available ? "Available" : "Unavailable"}</p>
    </div>
  `).join("");

  resultsBox.scrollIntoView({ behavior: "smooth" });
}

if (searchBtn) {
  searchBtn.addEventListener("click", () => {
    const blood = document.getElementById("bloodGroup").value.trim().toLowerCase();
    const city = document.getElementById("cityInput").value.trim().toLowerCase();

    const donors = getDonors();

    if (!blood && !city) {
      if (searchMessage) {
        searchMessage.textContent = "Please select blood group or enter city.";
      }
      resultsBox.innerHTML = "";
      return;
    }

    const filtered = donors.filter((donor) => {
      const bloodMatch = blood ? donor.blood.toLowerCase() === blood : true;
      const cityMatch = city ? donor.city.toLowerCase().includes(city) : true;
      const availableMatch = donor.available === true;

      return bloodMatch && cityMatch && availableMatch;
    });

    renderDonors(filtered);
  });
}