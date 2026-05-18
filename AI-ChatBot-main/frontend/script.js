const backendUrl = "http://localhost:3000";

async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chat-box");

    const userMessage = input.value.trim();
    if (!userMessage) return;

    chatBox.innerHTML += `<p><b>You:</b> ${userMessage}</p>`;
    input.value = "";

    const response = await fetch(`${backendUrl}/chat`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            messages: [{ role: "user", content: userMessage }]
        })
    });

    const data = await response.json();
    const aiMessage = data.choices?.[0]?.message?.content || "No reply";

    chatBox.innerHTML += `<p><b>Bot:</b> ${aiMessage}</p>`;
    chatBox.scrollTop = chatBox.scrollHeight;
}
