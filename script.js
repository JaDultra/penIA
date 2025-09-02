// Scroll animation
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    });
});

const hiddenElements = document.querySelectorAll(".hidden");
hiddenElements.forEach((el) => observer.observe(el));

// Change pen color
function changePen(color) {
    const penImg = document.getElementById("pen-img");
    penImg.src = `pen-${color}.png`; // images must be named: pen-black.png, pen-blue.png, pen-gold.png
}