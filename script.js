
const navbar = document.getElementById("navbar");
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

window.addEventListener("scroll", function() {
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});


menuBtn.addEventListener("click", function() {
    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");
    menuBtn.setAttribute("aria-expanded", isOpen);
});


document.querySelectorAll("#navMenu a").forEach(function(link) {
    link.addEventListener("click", function() {
        navMenu.classList.remove("show");
        menuBtn.setAttribute("aria-expanded", "false");
    });
});


const form = document.getElementById("contactForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    document.getElementById("response").textContent =
        "Thank you, " + name + "! Your message has been received.";

    form.reset();
});
