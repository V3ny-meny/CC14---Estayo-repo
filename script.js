// DARK MODE
const darkModeBtn = document.getElementById("darkModeBtn");
darkModeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// SMOOTH SCROLL
document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", e => {
        e.preventDefault();
        document.querySelector(link.getAttribute("href")).scrollIntoView({
            behavior: "smooth"
        });
    });
});

// SCROLL REVEAL
const sections = document.querySelectorAll("section");

function revealOnScroll() {
    sections.forEach(section => {
        const top = section.getBoundingClientRect().top;
        const height = window.innerHeight;

        if (top < height - 100) {
            section.classList.add("active");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);

sections.forEach(section => {
    section.classList.add("reveal");
});
