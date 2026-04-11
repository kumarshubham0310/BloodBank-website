const hospitalForm = document.getElementById("hospitalForm");

if (hospitalForm) {
  hospitalForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const hospital = {
      id: Date.now(),
      hospitalRegName: document.getElementById("hospitalRegName").value,
      hospitalCity: document.getElementById("hospitalCity").value,
      hospitalState: document.getElementById("hospitalState").value,
      hospitalPhone: document.getElementById("hospitalPhone").value,
      hospitalEmail: document.getElementById("hospitalEmail").value,
      hospitalAddress: document.getElementById("hospitalAddress").value
    };

    const hospitals = JSON.parse(localStorage.getItem("hospitals")) || [];
    hospitals.push(hospital);
    localStorage.setItem("hospitals", JSON.stringify(hospitals));

    alert("Hospital registered successfully!");
    hospitalForm.reset();
  });
}