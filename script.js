// 1. Toggle Dark / Light Mode
function toggleDarkMode() {
  const isDark = document.body.classList.contains("dark");
  if (isDark) {
    document.body.classList.remove("dark");
    document.body.classList.add("light");
  } else {
    document.body.classList.remove("light");
    document.body.classList.add("dark");
  }
}


// 2. Telecom Power Lab Simulator
function calculatePower(load) {
  document.getElementById("load-text").innerText = load + " kW";
  let hours = (48 / load).toFixed(1);
  document.getElementById("battery-hours").innerText = hours + " hrs";

  if (load <= 6) {
    document.getElementById("power-mode").innerText = "Solar + Battery Charging";
  } else {
    document.getElementById("power-mode").innerText = "Solar + Diesel Generator Assist";
  }
}

// 3. Project Filter Buttons
function filterProjects(category, clickedButton) {
  // Highlight active button
  let buttons = document.querySelectorAll(".filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  clickedButton.classList.add("active");

  // Show or hide project cards
  let cards = document.querySelectorAll(".card");
  cards.forEach(card => {
    if (category === "all" || card.classList.contains(category)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}

// 4. Open / Close AI Assistant
function toggleAI() {
  document.getElementById("ai-window").classList.toggle("hidden");
}

// 5. AI Assistant Answers
function sendQuestion() {
  let input = document.getElementById("user-question");
  let question = input.value.trim();
  if (question === "") return;

  let chatBox = document.getElementById("ai-chat");
  chatBox.innerHTML += `<div class="user-msg">${question}</div>`;
  input.value = "";

  let q = question.toLowerCase();
  let reply = "Kibreab is an Electrical & Computer Engineer in Addis Ababa with experience at ICS and Huawei Ethiopia across 50+ telecom sites.";

  if (q.includes("5g") || q.includes("huawei") || q.includes("telecom")) {
    reply = "At Huawei Ethiopia (2024–2025), Kibreab led teams on 5G E-Band microwave links, Massive MIMO, and Safaricom site expansions.";
  } else if (q.includes("power") || q.includes("solar")) {
    reply = "He commissioned Solar PV arrays, 48V rectifiers, and diesel generators for the ET 503 SSWR telecom power expansion project.";
  } else if (q.includes("cisco") || q.includes("security") || q.includes("cert")) {
    reply = "He holds Cisco CCNAv7 and Cisco CyberOps Associate certifications, plus Hazard Risk Assessment & First Aid.";
  } else if (q.includes("cv") || q.includes("resume") || q.includes("download")) {
    reply = "Click the blue 'Download CV (PDF)' button at the top of the page to download Kibreab_Abera_CV.pdf!";
  } else if (q.includes("contact") || q.includes("phone") || q.includes("email")) {
    reply = "You can reach Kibreab on WhatsApp/Phone at +251 946 564 340 or email kibreaba43@gmail.com.";
    } else if (q.includes("full") || q.includes("web") || q.includes("developer") || q.includes("software")) {
    reply = "Kibreab is a Full-Stack Developer skilled in HTML, CSS, JavaScript, SQL/MySQL, C++, C#, and Java. He built the Web-Based Clearance Management System for Haramaya University and maintains open-source projects on GitHub (@walomiba22).";
  }

  

  setTimeout(() => {
    chatBox.innerHTML += `<div class="bot-msg">${reply}</div>`;
    chatBox.scrollTop = chatBox.scrollHeight;
  }, 300);
}
function getAIResponse(userInput) {
  const q = userInput.toLowerCase();

  // 1. Match specific topics
  if (q.includes("project") || q.includes("work") || q.includes("portfolio")) {
    return "I've built web apps using HTML, CSS, and JavaScript. Check out the Projects section above for live demos!";
  }
  if (q.includes("contact") || q.includes("hire") || q.includes("email")) {
    return "You can reach me directly using the Contact Form at the bottom of this page, and I'll reply within 24 hours.";
  }
  if (q.includes("skill") || q.includes("tech") || q.includes("stack")) {
    return "My core skills include frontend web development, responsive design, and API integration.";
  }

  // 2. Rotate fallback responses so it never repeats the exact same line twice
  const fallbacks = [
    "Great question! Try asking about my projects, skills, or how to contact me.",
    "I can tell you about my work experience, tech stack, or availability. What would you like to know?",
    "Want to know more about what I build? Ask me about my recent projects or send a message via the contact form!"
  ];
  return fallbacks[Math.floor(Math.random() * fallbacks.length)];
}
