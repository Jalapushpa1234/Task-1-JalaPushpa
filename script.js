/* =========================================
   SKILLFORGE JAVASCRIPT
========================================= */

// Loading Screen

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.style.opacity = "0";

        setTimeout(() => {
            loader.style.display = "none";
        }, 500);

    }, 1000);

});


/* =========================================
   DARK MODE
========================================= */

const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeToggle.innerHTML = "☀️";
    } else {
        themeToggle.innerHTML = "🌙";
    }

});


/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


/* =========================================
   CLOSE MENU AFTER CLICK
========================================= */

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        if (window.innerWidth <= 768) {
            navLinks.classList.remove("show");
        }

    });

});


/* =========================================
   NOTIFICATION PANEL
========================================= */

const notifyBtn = document.getElementById("notifyBtn");
const notificationPanel = document.getElementById("notificationPanel");

notifyBtn.addEventListener("click", () => {

    notificationPanel.classList.toggle("show");

});


/* =========================================
   CAREER SEARCH
========================================= */

const careerSearch = document.getElementById("careerSearch");

if (careerSearch) {

    careerSearch.addEventListener("keyup", () => {

        const value =
            careerSearch.value.toLowerCase();

        const cards =
            document.querySelectorAll(".career-card");

        cards.forEach(card => {

            const text =
                card.innerText.toLowerCase();

            if (text.includes(value)) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }

        });

    });

}


/* =========================================
   APPLY BUTTONS
========================================= */

const applyButtons =
    document.querySelectorAll(".internship-card .card-btn");

applyButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert(
            "Application Submitted Successfully!"
        );

    });

});


/* =========================================
   CONTACT FORM
========================================= */

const contactForm =
    document.querySelector(".contact-form form");

if (contactForm) {

    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();

        contactForm.addEventListener(
            "submit",
            async (e) => {

                e.preventDefault();

                const response =
                    await fetch(
                        "http://localhost:5000/api/contact",
                        {
                            method: "POST",
                            headers: {
                                "Content-Type":
                                    "application/json"
                            },
                            body: JSON.stringify({
                                name: "Jala",
                                email: "jala@example.com",
                                message: "Hello"
                            })
                        });

                const result =
                    await response.json();

                alert(result.message);

            });
        contactForm.reset();

    });

}


/* =========================================
   SUPPORT CHAT
========================================= */

const chatInput =
    document.querySelector(".chat-input input");

const chatButton =
    document.querySelector(".chat-input button");

const chatWindow =
    document.querySelector(".chat-window");

if (chatButton) {

    chatButton.addEventListener("click", () => {

        const message =
            chatInput.value.trim();

        if (message === "") return;

        const userMessage =
            document.createElement("div");

        userMessage.classList.add(
            "chat-message",
            "user"
        );

        userMessage.textContent =
            message;

        chatWindow.appendChild(userMessage);

        chatInput.value = "";

        setTimeout(() => {

            const reply =
                document.createElement("div");

            reply.classList.add(
                "chat-message",
                "support"
            );

            reply.textContent =
                "Thank you! Our support team will assist you shortly.";

            chatWindow.appendChild(reply);

            chatWindow.scrollTop =
                chatWindow.scrollHeight;

        }, 1000);

    });

}


/* =========================================
   FAQ TOGGLE
========================================= */

const faqItems =
    document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const paragraph =
        item.querySelector("p");

    paragraph.style.display = "none";

    item.addEventListener("click", () => {

        if (
            paragraph.style.display === "none"
        ) {
            paragraph.style.display = "block";
        } else {
            paragraph.style.display = "none";
        }

    });

});


/* =========================================
   SCROLL ANIMATION
========================================= */

const observer =
    new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = "1";
                entry.target.style.transform =
                    "translateY(0)";

            }

        });

    }, {
        threshold: 0.2
    });


const animatedElements =
    document.querySelectorAll(
        ".glass-card, .career-card, .dashboard-card"
    );

animatedElements.forEach(el => {

    el.style.opacity = "0";
    el.style.transform =
        "translateY(30px)";
    el.style.transition =
        "all 0.6s ease";

    observer.observe(el);

});


/* =========================================
   CTA BUTTON FEEDBACK
========================================= */

document.querySelectorAll(".btn").forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform =
            "scale(0.95)";

        setTimeout(() => {

            btn.style.transform =
                "scale(1)";

        }, 150);

    });

});


/* =========================================
   SIMPLE PAGE VISIT COUNTER
========================================= */

let visits =
    localStorage.getItem("skillforgeVisits");

if (!visits) {
    visits = 0;
}

visits++;

localStorage.setItem(
    "skillforgeVisits",
    visits
);

console.log(
    "SkillForge Visits:",
    visits
);


/* =========================================
   WELCOME MESSAGE
========================================= */

setTimeout(() => {

    console.log(
        "Welcome to SkillForge 🚀"
    );

}, 1500);

fetch("http://localhost:5000/api/careers")
    .then(res => res.json())
    .then(data => {

        const container =
            document.getElementById("careerContainer");

        container.innerHTML = "";

        data.forEach(career => {

            container.innerHTML += `
        <div class="career-card glass-card">
          <h3>${career.title}</h3>
          <p><strong>Salary:</strong> ${career.salary}</p>
          <p>${career.skills.join(", ")}</p>
        </div>
      `;

        });

    });

fetch("http://localhost:5000/api/internships")
    .then(res => res.json())
    .then(data => {

        const container =
            document.getElementById("internshipContainer");

        container.innerHTML = "";

        data.forEach(internship => {

            container.innerHTML += `
        <div class="internship-card glass-card">
          <h3>${internship.role}</h3>
          <p>${internship.company}</p>
          <p>${internship.location}</p>
        </div>
      `;

        });

    });

fetch("http://localhost:5000/api/dashboard")
    .then(res => res.json())
    .then(data => {

        document.getElementById("progress")
            .textContent =
            data.learningProgress;

        document.getElementById("applications")
            .textContent =
            data.applications;

        document.getElementById("skills")
            .textContent =
            data.completedSkills;

        document.getElementById("matches")
            .textContent =
            data.careerMatches;

    });

fetch("http://localhost:5000/api/profile")
    .then(res => res.json())
    .then(profile => {

        document.getElementById("profileName")
            .textContent =
            profile.name;

        document.getElementById("profileEmail")
            .textContent =
            profile.email;

        const skills =
            document.getElementById("profileSkills");

        skills.innerHTML = "";

        profile.skills.forEach(skill => {

            skills.innerHTML += `
            <div class="skill-badge">
                ${skill}
            </div>
        `;

        });

    });