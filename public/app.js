const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -6% 0px",
  }
);

document.querySelectorAll(".reveal").forEach((element) => {
  observer.observe(element);
});

const assistantToggle = document.querySelector("[data-assistant-toggle]");
const assistantClose = document.querySelector("[data-assistant-close]");
const assistantPanel = document.getElementById("brightpath-assistant");
const assistantMessages = document.querySelector("[data-assistant-messages]");
const assistantForm = document.querySelector("[data-assistant-form]");
const assistantQuestionButtons = document.querySelectorAll("[data-assistant-question]");
const assistantInput = assistantForm?.querySelector("input[name='question']");
const assistantSubmit = assistantForm?.querySelector("button[type='submit']");
const assistantHistory = [];

function openAssistant() {
  if (!assistantPanel || !assistantToggle) {
    return;
  }
  assistantPanel.hidden = false;
  assistantToggle.setAttribute("aria-expanded", "true");
}

function closeAssistant() {
  if (!assistantPanel || !assistantToggle) {
    return;
  }
  assistantPanel.hidden = true;
  assistantToggle.setAttribute("aria-expanded", "false");
}

function addAssistantBubble(text, type) {
  if (!assistantMessages) {
    return;
  }
  const bubble = document.createElement("article");
  bubble.className = `assistant-bubble assistant-bubble-${type}`;
  bubble.textContent = text;
  assistantMessages.appendChild(bubble);
  assistantMessages.scrollTop = assistantMessages.scrollHeight;
}

function setAssistantLoading(isLoading) {
  if (assistantInput) {
    assistantInput.disabled = isLoading;
  }
  if (assistantSubmit) {
    assistantSubmit.disabled = isLoading;
    assistantSubmit.textContent = isLoading ? "Thinking..." : "Send";
  }
}

async function askAssistant(question) {
  const response = await fetch("/api/assistant", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question,
      history: assistantHistory,
      page: window.location.pathname.replace(/^\//, "") || "home",
    }),
  });

  const payload = await response.json();
  if (!response.ok && !payload.reply) {
    throw new Error(payload.error || "Assistant request failed.");
  }
  return payload.reply || "I couldn't answer that right now.";
}

assistantToggle?.addEventListener("click", () => {
  if (assistantPanel?.hidden) {
    openAssistant();
  } else {
    closeAssistant();
  }
});

assistantClose?.addEventListener("click", () => {
  closeAssistant();
});

assistantQuestionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const question = button.getAttribute("data-assistant-question") || "";
    openAssistant();
    addAssistantBubble(question, "user");
    assistantHistory.push({ role: "user", text: question });
    setAssistantLoading(true);
    askAssistant(question)
      .then((reply) => {
        addAssistantBubble(reply, "bot");
        assistantHistory.push({ role: "assistant", text: reply });
      })
      .catch(() => {
        const fallback =
          "I hit a temporary issue answering that. Please try again, or use WhatsApp/contact if you need a fast response.";
        addAssistantBubble(fallback, "bot");
        assistantHistory.push({ role: "assistant", text: fallback });
      })
      .finally(() => {
        setAssistantLoading(false);
      });
  });
});

assistantForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = assistantInput?.value.trim();
  if (!value) {
    return;
  }
  openAssistant();
  addAssistantBubble(value, "user");
  assistantHistory.push({ role: "user", text: value });
  assistantInput.value = "";
  setAssistantLoading(true);
  askAssistant(value)
    .then((reply) => {
      addAssistantBubble(reply, "bot");
      assistantHistory.push({ role: "assistant", text: reply });
    })
    .catch(() => {
      const fallback =
        "I hit a temporary issue answering that. Please try again, or use WhatsApp/contact if you need a fast response.";
      addAssistantBubble(fallback, "bot");
      assistantHistory.push({ role: "assistant", text: fallback });
    })
    .finally(() => {
      setAssistantLoading(false);
    });
});
