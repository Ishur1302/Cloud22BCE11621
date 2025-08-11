// Sample Assignments
const assignments = [
    { title: "HTML Basics Quiz", due: "2025-08-15" },
    { title: "CSS Layout Project", due: "2025-08-20" },
    { title: "JavaScript Mini App", due: "2025-08-25" }
];

const assignmentList = document.getElementById("assignment-list");
assignments.forEach(a => {
    const li = document.createElement("li");
    li.innerHTML = `<strong>${a.title}</strong> - Due: ${a.due}`;
    assignmentList.appendChild(li);
});

// Simple Local Chatbot Logic
const chatBody = document.getElementById("chat-body");
const userInput = document.getElementById("user-input");
const sendBtn = document.getElementById("send-btn");

const botResponses = {
    "hello": "Hi! How can I help you today?",
    "hi": "Hello! How can I assist you?",
    "course list": "We currently offer Web Development, Data Science, and AI Fundamentals.",
    "assignment deadline": "Assignments are due Fridays at 11:59 PM.",
    "contact instructor": "You can email your instructor at instructor@example.com.",
    "bye": "Goodbye! Have a great day."
};

function addMessage(text, sender) {
    const msg = document.createElement("div");
    msg.classList.add("message", sender);
    msg.textContent = text;
    chatBody.appendChild(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
}

sendBtn.addEventListener("click", () => {
    const text = userInput.value.trim().toLowerCase();
    if (text === "") return;
    addMessage(userInput.value, "user");

    const reply = botResponses[text] || "Sorry, I didn't understand that. Try asking about 'course list', 'assignment deadline', or 'contact instructor'.";
    setTimeout(() => addMessage(reply, "bot"), 500);

    userInput.value = "";
});
