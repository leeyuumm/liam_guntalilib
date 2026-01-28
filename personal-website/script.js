// Dark Mode
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// Copy Email
function copyEmail() {
  const email = document.getElementById("email").innerText;
  navigator.clipboard.writeText(email);
  alert("Email copied!");
}

// Typing Effect
const text = "IT Graduate | QA & Web Developer | Cybersecurity Certified";
let index = 0;

function typeEffect() {
  if (index < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 60);
  }
}
typeEffect();

// Scroll Reveal
window.addEventListener("scroll", reveal);

function reveal() {
  const reveals = document.querySelectorAll(".reveal");
  for (let i = 0; i < reveals.length; i++) {
    const windowHeight = window.innerHeight;
    const elementTop = reveals[i].getBoundingClientRect().top;
    if (elementTop < windowHeight - 100) {
      reveals[i].classList.add("active");
    }
  }
}
