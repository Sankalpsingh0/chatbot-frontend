// Make sure DOM is loaded
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const formData = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      message: document.getElementById("message").value,
    };

    try {
      const response = await fetch("https://api-backend-e355.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),

      });

      const result = await response.json();
      document.getElementById("response").innerText = result.message || "Message sent successfully!";
    } catch (error) {
      console.error("Error:", error);
      document.getElementById("response").innerText = "Error sending message.";
    }
  });
});

// Chatbot toggle
function toggleChatbot() {
  const bot = document.getElementById("chatbot");
  bot.style.display = (bot.style.display === "flex") ? "none" : "flex";
}

// Send message to chatbot
async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value.trim();
  if (message === "") return;

  const body = document.getElementById("chatbot-body");

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "chat-message user";
  userMsg.textContent = message;
  body.appendChild(userMsg);
  input.value = "";

  // Bot "Typing..." placeholder
  const botTyping = document.createElement("div");
  botTyping.className = "chat-message bot";
  botTyping.textContent = "Typing...";
  body.appendChild(botTyping);

  try {
    const res = await fetch("https://api-backend-e355.onrender.com/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message }),
    });

    const data = await res.json();
    botTyping.textContent = data.reply || "Sorry, no reply from server.";
  } catch (err) {
    console.error(err);
    botTyping.textContent = "Error connecting to chatbot.";
  }

  body.scrollTop = body.scrollHeight;
}


// Dragging logic
function dragElement(elmnt) {
  let pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  elmnt.onmousedown = dragMouseDown;

  function dragMouseDown(e) {
    e.preventDefault();
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.onmouseup = closeDragElement;
    document.onmousemove = elementDrag;
  }

  function elementDrag(e) {
    e.preventDefault();
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    document.onmouseup = null;
    document.onmousemove = null;
  }
}

// ✅ Expose functions to global scope so HTML onclick can access them
window.toggleChatbot = toggleChatbot;
window.sendMessage = sendMessage;
window.dragElement = dragElement;
