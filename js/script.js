/* =========================
   NAVIGATION INTERACTION
========================= */

// Highlight active nav link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(l => l.classList.remove("active"));
        this.classList.add("active");
    });
});

/* =========================
   FOOTER YEAR
========================= */

const footer = document.querySelector("footer p");
footer.innerText = `© ${new Date().getFullYear()} Pavan. All rights reserved.`;

/* =========================
   RESUME DOWNLOAD
========================= */

const resumeButton = document.getElementById("downloadResume");
resumeButton.addEventListener("click", () => {
    window.open("assets/resume/Pavan_Resume.pdf", "_blank");
});

/* =========================
   CONTACT FORM HANDLING
========================= */

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.style.color = "red";
        formStatus.textContent = "Please fill in all fields.";
        return;
    }

    if (!email.includes("@")) {
        formStatus.style.color = "red";
        formStatus.textContent = "Please enter a valid email.";
        return;
    }

    const data = {
        name,
        email,
        message,
        date: new Date().toLocaleString()
    };

    const messages = JSON.parse(localStorage.getItem("contactMessages")) || [];
    messages.push(data);
    localStorage.setItem("contactMessages", JSON.stringify(messages));

    formStatus.style.color = "green";
    formStatus.textContent = "Message sent successfully!";
    contactForm.reset();
});


/* =========================
   DARK / LIGHT MODE
========================= */

const toggleBtn = document.getElementById("themeToggle");

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    toggleBtn.textContent = "☀️";
}

// Toggle theme
toggleBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        toggleBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        toggleBtn.textContent = "🌙";
    }
});


/* =========================
   CONTACT FORM INFO DISPLAY
========================= */

const lastMessageInfo = document.getElementById("lastMessageInfo");
const messageCount = document.getElementById("messageCount");

function updateMessageInfo() {
    const messages = JSON.parse(localStorage.getItem("contactMessages")) || [];

    if (messages.length > 0) {
        const lastMessage = messages[messages.length - 1];
        lastMessageInfo.textContent =
            `Last message sent on: ${lastMessage.date}`;
        messageCount.textContent =
            `Total messages sent: ${messages.length}`;
    } else {
        lastMessageInfo.textContent = "";
        messageCount.textContent = "";
    }
}

// Call on page load
updateMessageInfo();

// Call after successful submit
contactForm.addEventListener("submit", function () {
    updateMessageInfo();
});
