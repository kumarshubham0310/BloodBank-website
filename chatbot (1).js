const askBotBtn = document.getElementById("askBotBtn");
const chatInput = document.getElementById("chatInput");
const chatbotMessages = document.getElementById("chatbotMessages");
const chatToggleBtn = document.getElementById("chatbotToggle");
const chatbotBox = document.getElementById("chatbotBox");
const closeChatBtn = document.getElementById("closeChatBtn");

const knowledgeBase = [
  {
    keywords: ["donate", "donation", "donor", "give blood"],
    response: "To become a donor, go to the Donate page, fill out your details, choose your blood group, and submit the form. Make sure you meet the eligibility criteria before registering."
  },
  {
    keywords: ["eligibility", "eligible", "age", "weight", "health"],
    response: "Most donors should be between 18 and 65 years old, in good health, and above the minimum weight. If you are unsure, consult a doctor before donating."
  },
  {
    keywords: ["blood group", "blood type", "group"],
    response: "Common blood groups are A+, A-, B+, B-, AB+, AB-, O+, and O-. O- is the universal donor type, while AB+ is the universal recipient."
  },
  {
    keywords: ["request", "urgent", "need blood", "blood needed", "patient"],
    response: "To submit a request, visit the Request page and enter patient details, blood group, units needed, hospital details, and urgency. The dashboard will track your request status."
  },
  {
    keywords: ["emergency", "critical", "urgent request"],
    response: "For emergencies, use the red emergency button or submit an urgent request on the Request page. The system prioritizes urgent needs and alerts hospitals faster."
  },
  {
    keywords: ["hospital", "partner", "registration", "hospital registration"],
    response: "Hospitals can register using the Hospital page. After registration, they will appear in the partner list and can respond to blood requests."
  },
  {
    keywords: ["dashboard", "status", "requests", "requests section", "registered requests"],
    response: "The dashboard shows registered donors, requests, and partner hospitals. Click on any card to jump to that section and review the latest entries."
  },
  {
    keywords: ["login", "signup", "register", "account", "user"],
    response: "Use the Login page to sign in with your registered account. New users can sign up through the Signup page. Hospitals and requesters have separate registration flows."
  },
  {
    keywords: ["contact", "whatsapp", "message", "reply"],
    response: "You can contact requesters using the WhatsApp share button in the request details if you want to connect directly with the patient coordinator."
  }
];

const followUpSuggestions = [
  "You can also ask me about donor eligibility.",
  "Need help with submitting a request? Ask me how.",
  "Want to know which blood type is universal? Ask me about blood groups.",
  "Ask me how hospitals can register on the platform."
];

function normalizeText(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getMostRelevantResponse(message) {
  const userText = normalizeText(message);
  const tokens = userText.split(" ");

  let bestMatch = { score: 0, response: null };

  knowledgeBase.forEach(entry => {
    let score = 0;
    entry.keywords.forEach(keyword => {
      const normalizedKeyword = normalizeText(keyword);
      if (userText.includes(normalizedKeyword)) {
        score += 3;
      }
      if (tokens.includes(normalizedKeyword)) {
        score += 2;
      }
      if (normalizedKeyword.split(" ").length > 1 && userText.includes(normalizedKeyword)) {
        score += 4;
      }
    });
    if (score > bestMatch.score) {
      bestMatch = { score, response: entry.response };
    }
  });

  return bestMatch.score >= 3 ? bestMatch.response : null;
}

function botReply(message) {
  if (!message || !message.trim()) {
    return "Please type a question so I can help you.";
  }

  const answer = getMostRelevantResponse(message);
  if (answer) {
    const extra = followUpSuggestions[Math.floor(Math.random() * followUpSuggestions.length)];
    return `${answer} ${extra}`;
  }

  return "I’m here to help with blood donation, blood requests, eligibility, hospitals, and emergency support. Please try asking in a different way, such as 'How do I request blood?' or 'What are donor requirements?'";
}

function addChatMessage(content, className) {
  if (!chatbotMessages) return;
  chatbotMessages.innerHTML += `<div class="${className}">${content}</div>`;
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

if (askBotBtn) {
  askBotBtn.addEventListener("click", () => {
    const userText = chatInput.value.trim();
    if (!userText) return;

    addChatMessage(userText, "user-msg");
    addChatMessage(botReply(userText), "bot-msg");

    chatInput.value = "";
    chatInput.focus();
  });
}

if (chatInput) {
  chatInput.addEventListener("keypress", event => {
    if (event.key === "Enter") {
      askBotBtn.click();
      event.preventDefault();
    }
  });
}

if (chatToggleBtn && chatbotBox) {
  chatToggleBtn.addEventListener("click", () => {
    chatbotBox.classList.add("active");
    chatToggleBtn.style.display = "none";
    chatInput.focus();
  });
}

if (closeChatBtn && chatbotBox && chatToggleBtn) {
  closeChatBtn.addEventListener("click", () => {
    chatbotBox.classList.remove("active");
    chatToggleBtn.style.display = "flex";
  });
}