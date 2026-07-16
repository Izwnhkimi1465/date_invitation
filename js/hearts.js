// =============================
// Floating Hearts Animation
// =============================

const heartsContainer = document.getElementById("hearts-container");

const heartIcons = [
    "❤️",
    "💖",
    "💕",
    "💗",
    "💓",
    "💞"
];

function createHeart() {

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    // Random heart emoji
    heart.innerHTML =
        heartIcons[Math.floor(Math.random() * heartIcons.length)];

    // Random position
    heart.style.left = Math.random() * 100 + "vw";

    // Random size
    const size = Math.random() * 18 + 16;
    heart.style.fontSize = size + "px";

    // Random animation duration
    const duration = Math.random() * 6 + 8;
    heart.style.animationDuration = duration + "s";

    // Random delay
    heart.style.animationDelay = Math.random() * 2 + "s";

    // Random opacity
    heart.style.opacity = (Math.random() * 0.5 + 0.4).toFixed(2);

    heartsContainer.appendChild(heart);

    // Remove after animation
    setTimeout(() => {
        heart.remove();
    }, duration * 1000 + 1000);

}

// Generate hearts continuously
setInterval(() => {

    if (document.querySelectorAll(".floating-heart").length < 40) {
        createHeart();
    }

}, 400);

// =============================
// Cursor Glow Effect
// =============================

const glow = document.createElement("div");

glow.id = "cursor-glow";

document.body.appendChild(glow);

document.addEventListener("mousemove", (e) => {

    glow.style.left = e.clientX + "px";
    glow.style.top = e.clientY + "px";

});