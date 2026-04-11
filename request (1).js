const requestForm = document.getElementById("requestForm");
const whatsappShare = document.getElementById("whatsappShare");

function setWhatsAppLink(request) {
  if (!whatsappShare) return;

  const message = `Blood request for ${request.requiredBlood} (${request.units} units) at ${request.hospitalName}, ${request.requestCity}. Contact: ${request.contactNumber}`;
  const link = `https://wa.me/?text=${encodeURIComponent(message)}`;
  whatsappShare.href = link;
  whatsappShare.classList.remove("hidden");
}

if (whatsappShare) {
  const lastRequest = JSON.parse(localStorage.getItem("lastRequest"));
  if (lastRequest) {
    setWhatsAppLink(lastRequest);
  }
}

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
      notes: document.getElementById("notes").value,
      status: "Sent"
    };

    const requests = JSON.parse(localStorage.getItem("requests")) || [];
    requests.push(requestData);
    localStorage.setItem("requests", JSON.stringify(requests));
    localStorage.setItem("lastRequest", JSON.stringify(requestData));

    setWhatsAppLink(requestData);
    alert("Blood request submitted successfully!");
    requestForm.reset();
  });
}
