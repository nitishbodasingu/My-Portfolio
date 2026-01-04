// Smooth scroll
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

// Typing effect
const text = "Welcome and Thanks for Looking into my profile.";
let index = 0;

function typeEffect() {
    if (index < text.length) {
        document.getElementById("typing").textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 80);
    }
}
typeEffect();

// Contact form validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;
    const msg = document.getElementById("formMsg");

    if (name === "" || email === "" || message === "") {
        msg.textContent = "Please fill all fields.";
        msg.style.color = "red";
    } else {
        msg.textContent = "Message sent successfully!";
        msg.style.color = "green";
        this.reset();
    }
});
