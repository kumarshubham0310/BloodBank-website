const donorForm = document.getElementById("donorForm");

if (donorForm) {
  donorForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const donor = {
      id: Date.now(),
      name: document.getElementById("name").value,
      age: document.getElementById("age").value,
      phone: document.getElementById("phone").value,
      email: document.getElementById("email").value,
      blood: document.getElementById("blood").value,
      city: document.getElementById("city").value,
      state: document.getElementById("state").value,
      lastDonation: document.getElementById("lastDonation").value,
      available: document.getElementById("available").checked
    };

    const donors = JSON.parse(localStorage.getItem("donors")) || [];
    donors.push(donor);
    localStorage.setItem("donors", JSON.stringify(donors));

    alert("Donor registered successfully!");
    donorForm.reset();
  });
}