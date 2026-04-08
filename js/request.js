const requestForm = document.getElementById("requestForm");

if (requestForm) {
  requestForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const requestData = {
      id: Date.now(),
      patientName: document.getElementById("patientName").value,
      attenderName: document.getElementById("attenderName").value,
      contactNumber: document.getElementById("contactNumber").value,
      requiredBlood: document.getElementById("requiredBlood").value,
      units: document.getElementById("units").value,
      hospitalName: document.getElementById("hospitalName").value,
      requestCity: document.getElementById("requestCity").value,
      urgency: document.getElementById("urgency").value,
      notes: document.getElementById("notes").value
    };

    const requests = JSON.parse(localStorage.getItem("requests")) || [];
    requests.push(requestData);
    localStorage.setItem("requests", JSON.stringify(requests));

    alert("Blood request submitted successfully!");
    requestForm.reset();
  });
}