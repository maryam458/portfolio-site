// Dark / Light mode toggle with saved preference
document.addEventListener("DOMContentLoaded", function () {
    const toggleButton = document.getElementById("theme-toggle");
    const body = document.body;

    if (!toggleButton) return;

    // Load saved theme
    const savedTheme = localStorage.getItem("preferred-theme");
    if (savedTheme === "dark") {
        body.classList.add("dark-mode");
        toggleButton.textContent = "🌙 Dark";
    } else {
        toggleButton.textContent = "🌞 Light";
    }

    toggleButton.addEventListener("click", function () {
        body.classList.toggle("dark-mode");
        const isDark = body.classList.contains("dark-mode");
        toggleButton.textContent = isDark ? "🌙 Dark" : "🌞 Light";
        localStorage.setItem("preferred-theme", isDark ? "dark" : "light");
    });
});
// -------- SIMPLE AI CHATBOT --------
document.addEventListener("DOMContentLoaded", () => {
  const chatbotToggle = document.getElementById("chatbot-toggle");
  const chatbotWindow = document.getElementById("chatbot-window");
  const chatbotClose = document.getElementById("chatbot-close");
  const chatbotForm = document.getElementById("chatbot-form");
  const chatbotInput = document.getElementById("chatbot-input");
  const chatbotMessages = document.getElementById("chatbot-messages");

  // If chatbot HTML is not on this page, stop (prevents errors)
  if (!chatbotToggle || !chatbotWindow || !chatbotForm || !chatbotInput || !chatbotMessages) {
    return;
  }

  function addMessage(sender, text) {
    const msg = document.createElement("div");
    msg.classList.add("chatbot-message", sender === "user" ? "user" : "bot");
    msg.textContent = text;
    chatbotMessages.appendChild(msg);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  function getBotReply(userText) {
    const text = userText.toLowerCase();

    if (text.includes("hello") || text.includes("hi")) {
      return "Hi! I'm your portfolio assistant 🤖 How can I help you today?";
    }
    if (text.includes("project")) {
      return "You can check out my projects on the Projects page. I’ve worked on Java, Python, Assembly, and Operating Systems projects.";
    }
    if (text.includes("contact") || text.includes("email")) {
      return "You can reach me through the Contact page form or by using the email listed there.";
    }
    if (text.includes("skills")) {
      return "I have experience with Java, Python, C/C++, web development, operating systems, and more.";
    }
    if (text.includes("experience") || text.includes("resume") || text.includes("cv")) {
      return "You can learn about my experience and background on the About or Resume section of this site.";
    }

    return "I'm a simple AI helper for this site 😊 I can answer questions about my projects, skills, or how to contact me.";
  }

  chatbotToggle.addEventListener("click", () => {
    chatbotWindow.classList.toggle("open");
  });

  chatbotClose.addEventListener("click", () => {
    chatbotWindow.classList.remove("open");
  });

  chatbotForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = chatbotInput.value.trim();
    if (!text) return;

    addMessage("user", text);
    chatbotInput.value = "";

    setTimeout(() => {
      const reply = getBotReply(text);
      addMessage("bot", reply);
    }, 500);
  });
});
