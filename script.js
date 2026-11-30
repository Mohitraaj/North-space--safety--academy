// MOBILE MENU
function toggleMenu() {
    const menu = document.getElementById("navMenu");
    menu.classList.toggle("active");
}

// CLOSE MENU AFTER CLICKING A LINK
document.querySelectorAll("#navMenu a").forEach(function (link) {
    link.addEventListener("click", function () {
        document.getElementById("navMenu").classList.remove("active");
    });
});

// HEADER SCROLL EFFECT
const siteHeader = document.getElementById("siteHeader");
window.addEventListener(
    "scroll",
    function () {
        if (siteHeader) {
            siteHeader.classList.toggle("scrolled", window.scrollY > 24);
        }
    },
    { passive: true }
);

// SCROLL REVEAL ANIMATIONS
const revealElements = document.querySelectorAll(".reveal");

revealElements.forEach(function (el) {
    const parent = el.parentElement;
    if (
        parent &&
        (parent.classList.contains("topics-grid") ||
            parent.classList.contains("features-grid") ||
            parent.classList.contains("contact-grid"))
    ) {
        const siblings = Array.from(parent.children);
        const index = siblings.indexOf(el);
        el.style.setProperty("--reveal-delay", Math.min(index * 70, 350) + "ms");
    }
});

if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
        function (entries, obs) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    obs.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    revealElements.forEach(function (el) {
        observer.observe(el);
    });
} else {
    revealElements.forEach(function (el) {
        el.classList.add("is-visible");
    });
}

// ADMISSION FORM
const admissionForm = document.getElementById("admissionForm");

if (admissionForm) {
    admissionForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const message = document.getElementById("formMessage");
        const whatsappAction = document.getElementById("whatsappAction");
        const whatsappSendBtn = document.getElementById("whatsappSendBtn");
        const button = admissionForm.querySelector(".submit-btn");
        const formData = new FormData(admissionForm);

        const student = {
            studentName: formData.get("studentName"),
            fatherName: formData.get("fatherName"),
            mobile: formData.get("mobile"),
            whatsapp: formData.get("whatsapp"),
            email: formData.get("email"),
            dob: formData.get("dob"),
            qualification: formData.get("qualification"),
            course: formData.get("course"),
            address: formData.get("address")
        };

        const GOOGLE_SCRIPT_URL =
            "https://script.google.com/macros/s/AKfycbzdeK_NP6a5_Ocl5y-l1iYAv5wE9_PudeXPBhIMgTw8M_2yJlaw4kvaS-kms3DuviVr/exec";

        if (GOOGLE_SCRIPT_URL === "PASTE_GOOGLE_SCRIPT_URL_HERE") {
            message.style.color = "#c92a2a";
            message.textContent =
                "Admission system is being configured. Please try again later.";
            return;
        }

        button.disabled = true;
        button.textContent = "Submitting...";
        message.textContent = "";
        if (whatsappAction) {
            whatsappAction.style.display = "none";
        }

        const whatsappMessage =
`NEW ADMISSION APPLICATION

Student Name: ${student.studentName}
Father's Name: ${student.fatherName}
Mobile: ${student.mobile}
WhatsApp: ${student.whatsapp}
Email: ${student.email}
Date of Birth: ${student.dob}
Qualification: ${student.qualification}
Course: ${student.course}
Address: ${student.address}`;

        const whatsappURL =
            "https://wa.me/919142376039?text=" +
            encodeURIComponent(whatsappMessage);

        try {
            await fetch(GOOGLE_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                body: JSON.stringify(student)
            });

            message.style.color = "#15803d";
            message.textContent =
                "Application submitted! Click below to send your details on WhatsApp.";

            if (whatsappSendBtn && whatsappAction) {
                whatsappSendBtn.href = whatsappURL;
                whatsappAction.style.display = "block";
            }

            admissionForm.reset();
        } catch (error) {
            message.style.color = "#c92a2a";
            message.textContent = "Something went wrong. Please try again.";
        }

        button.disabled = false;
        button.textContent = "Submit Admission Application";
    });
}

