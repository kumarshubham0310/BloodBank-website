const askBotBtn = document.getElementById("askBotBtn");
const chatInput = document.getElementById("chatInput");
const chatbotMessages = document.getElementById("chatbotMessages");

function botReply(message) {
  const msg = message.toLowerCase();

  if (msg.includes("eligibility") || msg.includes("eligible")) {
    return "Usually donors should be healthy, above 18 years old, and meet the minimum weight requirement.";
  }
  if (msg.includes("blood group")) {
    return "Common blood groups are A+, A-, B+, B-, AB+, AB-, O+, and O-. O- is often called universal donor.";
  }
  if (msg.includes("donate")) {
    return "You can go to the Donate page, fill the form, and register yourself as a donor.";
  }
  if (msg.includes("request")) {
    return "Go to the Request page and submit patient details, blood group, units, and urgency.";
  }
  if (msg.includes("emergency")) {
    return "For emergencies, click the red emergency button and submit an urgent or critical request.";
  }
  if (msg.includes("hospital")) {
    return "Hospitals can partner using the Hospital registration page.";
  }

  return "I can help with blood donation, requests, blood groups, eligibility, hospitals, and emergencies.";
}

if (askBotBtn) {
  askBotBtn.addEventListener("click", () => {
    const userText = chatInput.value.trim();
    if (!userText) return;

    chatbotMessages.innerHTML += `<div class="user-msg">${userText}</div>`;
    const reply = botReply(userText);
    chatbotMessages.innerHTML += `<div class="bot-msg">${reply}</div>`;

    chatInput.value = "";
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  });
}