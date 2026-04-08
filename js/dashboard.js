function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function renderDashboard() {
  const donors = getData("donors");
  const requests = getData("requests");
  const hospitals = getData("hospitals");

  document.getElementById("dashDonors").textContent = donors.length;
  document.getElementById("dashRequests").textContent = requests.length;
  document.getElementById("dashHospitals").textContent = hospitals.length;
  document.getElementById("dashAvailable").textContent = donors.filter(d => d.available).length;

  const donorList = document.getElementById("donorList");
  const requestList = document.getElementById("requestList");
  const hospitalList = document.getElementById("hospitalList");

  donorList.innerHTML = donors.length ? donors.map(d => `
    <div class="data-card">
      <h3>${d.name}</h3>
      <p><strong>Blood:</strong> ${d.blood}</p>
      <p><strong>Age:</strong> ${d.age}</p>
      <p><strong>Phone:</strong> ${d.phone}</p>
      <p><strong>City:</strong> ${d.city}</p>
      <p><strong>Status:</strong> ${d.available ? "Available" : "Unavailable"}</p>
    </div>
  `).join("") : `<div class="data-card"><h3>No donors yet</h3></div>`;

  requestList.innerHTML = requests.length ? requests.map(r => `
    <div class="data-card">
      <h3>${r.patientName}</h3>
      <p><strong>Blood Needed:</strong> ${r.requiredBlood}</p>
      <p><strong>Units:</strong> ${r.units}</p>
      <p><strong>Hospital:</strong> ${r.hospitalName}</p>
      <p><strong>City:</strong> ${r.requestCity}</p>
      <p><strong>Urgency:</strong> ${r.urgency}</p>
    </div>
  `).join("") : `<div class="data-card"><h3>No requests yet</h3></div>`;

  hospitalList.innerHTML = hospitals.length ? hospitals.map(h => `
    <div class="data-card">
      <h3>${h.hospitalRegName}</h3>
      <p><strong>City:</strong> ${h.hospitalCity}</p>
      <p><strong>State:</strong> ${h.hospitalState}</p>
      <p><strong>Phone:</strong> ${h.hospitalPhone}</p>
      <p><strong>Email:</strong> ${h.hospitalEmail}</p>
    </div>
  `).join("") : `<div class="data-card"><h3>No hospitals yet</h3></div>`;
}

renderDashboard();