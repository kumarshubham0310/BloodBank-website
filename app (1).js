function getData(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}

function setDemoData() {
  if (!localStorage.getItem("donors")) {
    const donors = [
      {
        id: Date.now() + 1,
        name: "Rahul Kumar",
        age: 24,
        phone: "9876543210",
        email: "rahul@gmail.com",
        blood: "A+",
        city: "Patna",
        state: "Bihar",
        available: true,
        lastDonation: "2025-10-12"
      },
      {
        id: Date.now() + 2,
        name: "Priya Singh",
        age: 22,
        phone: "9123456780",
        email: "priya@gmail.com",
        blood: "O+",
        city: "Delhi",
        state: "Delhi",
        available: true,
        lastDonation: "2025-11-21"
      },
      {
        id: Date.now() + 3,
        name: "Aman Raj",
        age: 27,
        phone: "9988776655",
        email: "aman@gmail.com",
        blood: "B+",
        city: "Patna",
        state: "Bihar",
        available: false,
        lastDonation: "2025-09-05"
      }
    ];
    localStorage.setItem("donors", JSON.stringify(donors));
  }

  if (!localStorage.getItem("requests")) {
    const requests = [
      {
        id: Date.now() + 4,
        patientName: "Ankit",
        attenderName: "Ravi",
        contactNumber: "9999999999",
        requiredBlood: "O+",
        units: 2,
        hospitalName: "City Hospital",
        requestCity: "Patna",
        urgency: "Urgent",
        notes: "Need before evening",
        status: "Sent"
      }
    ];
    localStorage.setItem("requests", JSON.stringify(requests));
  }

  if (!localStorage.getItem("hospitals")) {
    const hospitals = [
      {
        hospitalRegName: "LifeCare Hospital",
        hospitalCity: "Patna",
        hospitalState: "Bihar",
        hospitalPhone: "8877665544",
        hospitalEmail: "lifecare@hospital.com",
        hospitalAddress: "Main Road, Patna"
      }
    ];
    localStorage.setItem("hospitals", JSON.stringify(hospitals));
  }
}

function updateHomeStats() {
  const requests = getData("requests");
  const hospitals = getData("hospitals");

  const requestCount = document.getElementById("donorCount");
  const livesCount = document.getElementById("livesCount");
  const hospitalCount = document.getElementById("hospitalCount");

  if (requestCount) requestCount.textContent = requests.length + "+";
  if (livesCount) livesCount.textContent = Math.max(requests.length * 2, 5) + "+";
  if (hospitalCount) hospitalCount.textContent = hospitals.length + "+";
}

const emergencyBtn = document.getElementById("emergencyBtn");
if (emergencyBtn) {
  emergencyBtn.addEventListener("click", () => {
    alert("Emergency mode activated. Please go to the Request page and submit an urgent or critical blood request.");
    window.location.href = "request.html";
  });
}

setDemoData();
updateHomeStats();