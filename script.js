function toggleChat() {
  let chat = document.getElementById("chatBox");
  chat.classList.toggle("show");
}

document.addEventListener("DOMContentLoaded", function() {
  const sendButton = document.querySelector(".chat-footer button");
  const input = document.querySelector(".chat-footer input");
  const chatBody = document.querySelector(".chat-body");

  sendButton.addEventListener("click", function() {
    const message = input.value.trim();
    if (message) {
      const messageDiv = document.createElement("div");
      messageDiv.textContent = "You: " + message;
      chatBody.appendChild(messageDiv);
      input.value = "";
      chatBody.scrollTop = chatBody.scrollHeight;
    }
  });

  input.addEventListener("keypress", function(e) {
    if (e.key === "Enter") {
      sendButton.click();
    }
  });
});