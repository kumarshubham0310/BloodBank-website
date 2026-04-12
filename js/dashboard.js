function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function getWelcomeMessage() {
  const user = JSON.parse(localStorage.getItem("loggedInUser"));
  if (!user) {
    return "Overview of requests and partners";
  }

  const roleLabels = {
    requester: "Requester",
    hospital: "Hospital",
    admin: "Hospital"
  };

  const roleLabel = roleLabels[user.role] || "Member";
  return `Welcome back, ${user.name}! ${roleLabel} insights at a glance.`;
}

function formatNextEligible(dateString) {
  if (!dateString) return "Not available";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return "Not available";

  const nextDate = new Date(date);
  nextDate.setDate(nextDate.getDate() + 56);

  return nextDate.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric"
  });
}

function getStatusClass(status) {
  const normalized = (status || 'Sent').toString().toLowerCase();
  return normalized.replace(/\s+/g, "-");
}

function getUniqueRequesters(users, requests) {
  const map = new Map();

  users.filter(u => u.role === 'requester').forEach(u => {
    const key = u.email ? u.email.toLowerCase() : u.name.toLowerCase();
    if (!map.has(key)) {
      map.set(key, {
        name: u.name,
        contact: u.email || 'N/A'
      });
    }
  });

  requests.forEach(r => {
    const key = `${r.attenderName.toLowerCase()}|${(r.contactNumber || '').replace(/[^0-9]/g, '')}`;
    if (!map.has(key)) {
      map.set(key, {
        name: r.attenderName,
        contact: r.contactNumber || 'N/A'
      });
    }
  });

  return Array.from(map.values());
}

function getWhatsAppLink(request) {
  const message = `Blood request for ${request.requiredBlood} (${request.units} units) at ${request.hospitalName}, ${request.requestCity}. Contact: ${request.contactNumber}`;
  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}

function getHospitalReplyLink(request) {
  const user = JSON.parse(localStorage.getItem('loggedInUser'));
  const sender = user ? user.name : 'Hospital';
  const message = `Hello ${request.attenderName}, this is ${sender} from ${request.hospitalName}. We have reviewed your request for ${request.requiredBlood} (${request.units} units) and will share details shortly. Please confirm the patient condition and arrival time.`;
  return `https://wa.me/${request.contactNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(message)}`;
}

function renderCharts(requests) {
  if (window.bloodTypeChartObj) window.bloodTypeChartObj.destroy();
  if (window.urgencyChartObj) window.urgencyChartObj.destroy();
  if (window.statusChartObj) window.statusChartObj.destroy();

  const bloodTypes = {};
  requests.forEach(r => { bloodTypes[r.requiredBlood] = (bloodTypes[r.requiredBlood] || 0) + 1; });

  window.bloodTypeChartObj = new Chart(document.getElementById('bloodTypeChart'), {
    type: 'doughnut',
    data: {
      labels: Object.keys(bloodTypes),
      datasets: [{
        data: Object.values(bloodTypes),
        backgroundColor: ['#e63946', '#ff6b6b', '#ffd6da', '#ffb3ba', '#ff8a8a', '#f4a261', '#e9c46a', '#2a9d8f'],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });

  const urgencies = {};
  requests.forEach(r => { urgencies[r.urgency] = (urgencies[r.urgency] || 0) + 1; });

  window.urgencyChartObj = new Chart(document.getElementById('urgencyChart'), {
    type: 'bar',
    data: {
      labels: Object.keys(urgencies),
      datasets: [{
        label: 'Requests',
        data: Object.values(urgencies),
        backgroundColor: '#e63946',
        borderColor: '#b71c2b',
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      scales: { y: { beginAtZero: true } }
    }
  });

  const statuses = {};
  requests.forEach(r => { statuses[r.status] = (statuses[r.status] || 0) + 1; });

  window.statusChartObj = new Chart(document.getElementById('availabilityChart'), {
    type: 'pie',
    data: {
      labels: Object.keys(statuses),
      datasets: [{
        data: Object.values(statuses),
        backgroundColor: ['#10b981', '#f59e0b', '#2563eb'],
        borderWidth: 2,
        borderColor: '#fff'
      }]
    },
    options: {
      responsive: true,
      plugins: { legend: { position: 'bottom' } }
    }
  });
}

function bindContactRequesterActions() {
  document.querySelectorAll('.contact-requester-btn').forEach(button => {
    button.addEventListener('click', function () {
      const requests = getData('requests');
      const request = requests.find(r => String(r.id) === this.dataset.id);
      if (!request) return;
      window.open(getHospitalReplyLink(request), '_blank');
    });
  });
}

function bindRequestActions() {
  document.querySelectorAll('.advance-status-btn').forEach(button => {
    button.addEventListener('click', function () {
      const requests = getData('requests');
      const request = requests.find(r => String(r.id) === this.dataset.id);
      if (!request) return;
      if (request.status === 'Sent') {
        request.status = 'Accepted';
      } else if (request.status === 'Accepted') {
        request.status = 'Fulfilled';
      }
      localStorage.setItem('requests', JSON.stringify(requests));
      renderDashboard();
    });
  });
}

function renderDashboard() {
  const users = getData('users');
  const donors = getData('donors');
  const requests = getData('requests');
  const hospitals = getData('hospitals');

  const donorList = document.getElementById('donorList');
  const requesterList = document.getElementById('requesterList');
  const requestList = document.getElementById('requestList');
  const hospitalList = document.getElementById('hospitalList');
  const welcomeEl = document.getElementById('dashboardWelcome');

  if (welcomeEl) {
    welcomeEl.textContent = getWelcomeMessage();
  }

  const requesters = getUniqueRequesters(users, requests);

  document.getElementById('dashDonors').textContent = donors.length;
  document.getElementById('dashRequesters').textContent = requesters.length;
  document.getElementById('dashHospitals').textContent = hospitals.length;
  document.getElementById('dashRequests').textContent = requests.length;

  donorList.innerHTML = donors.length ? donors.map(d => `
      <div class="data-card">
        <h3>${d.name}</h3>
        <p><strong>Blood:</strong> ${d.blood}</p>
        <p><strong>Age:</strong> ${d.age}</p>
        <p><strong>Phone:</strong> ${d.phone}</p>
        <p><strong>City:</strong> ${d.city}</p>
        <p><strong>Last Donated:</strong> ${d.lastDonation ? new Date(d.lastDonation).toLocaleDateString() : 'N/A'}</p>
      </div>
    `).join('') : `<div class="data-card"><h3>No donors yet</h3><p>Donor registrations will display here.</p></div>`;

  requesterList.innerHTML = requesters.length ? requesters.map(r => `
      <div class="data-card">
        <h3>${r.name}</h3>
        <p><strong>Contact:</strong> ${r.contact}</p>
      </div>
    `).join('') : `<div class="data-card"><h3>No requesters yet</h3><p>Requester registrations will display here.</p></div>`;

  requestList.innerHTML = requests.length ? requests.map((r, index) => {
    const status = r.status || 'Sent';
    const requestId = r.id || `req-${index}-${status.toLowerCase().replace(/\s+/g, '-')}`;
    return `
      <div class="data-card">
        <h3>${r.patientName || 'Unknown patient'}</h3>
        <p><strong>Blood Needed:</strong> ${r.requiredBlood || 'N/A'}</p>
        <p><strong>Units:</strong> ${r.units || 'N/A'}</p>
        <p><strong>Hospital:</strong> ${r.hospitalName || 'N/A'}</p>
        <p><strong>City:</strong> ${r.requestCity || 'N/A'}</p>
        <p><strong>Contact:</strong> ${r.contactNumber || 'N/A'}</p>
        <p><strong>Notes:</strong> ${r.notes || 'None'}</p>
        <p><strong>Urgency:</strong> ${r.urgency || 'Normal'}</p>
        <div class="request-status"><span class="status-pill status-${getStatusClass(status)}">${status}</span></div>
        <p><strong>Track:</strong> Sent → Accepted → Fulfilled</p>
        <div class="action-row">
          <a class="btn small share-button" target="_blank" rel="noopener noreferrer" href="${getWhatsAppLink(r)}">Share on WhatsApp</a>
          ${status !== 'Fulfilled' ? `<button class="btn small advance-status-btn" data-id="${requestId}">Advance status</button>` : ``}
          <button class="btn small contact-requester-btn" data-id="${requestId}">Contact requester</button>
        </div>
      </div>
    `;
  }).join('') : `<div class="data-card"><h3>No requests yet</h3><p>Submit a request to start matching support.</p></div>`;

  hospitalList.innerHTML = hospitals.length ? hospitals.map(h => `
      <div class="data-card">
        <h3>${h.hospitalRegName}</h3>
        <p><strong>City:</strong> ${h.hospitalCity}</p>
        <p><strong>State:</strong> ${h.hospitalState}</p>
        <p><strong>Phone:</strong> ${h.hospitalPhone}</p>
        <p><strong>Email:</strong> ${h.hospitalEmail}</p>
        <p><strong>Address:</strong> ${h.hospitalAddress}</p>
      </div>
    `).join('') : `<div class="data-card"><h3>No hospitals yet</h3><p>Hospital registrations will display here.</p></div>`;

  bindRequestActions();
  bindContactRequesterActions();
  renderCharts(requests);
}

function setupDashboardCardNavigation() {
  document.querySelectorAll('.dash-card[data-target]').forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', () => {
      const targetId = card.dataset.target;
      const section = document.getElementById(targetId);
      if (section) {
        section.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
}

renderDashboard();
setupDashboardCardNavigation();
