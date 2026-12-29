// Open the welcome screen
function startExperience() {
    const loader = document.getElementById("loader");
    if (loader) loader.style.display = "none";
}

// YES button
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const response = document.getElementById("response");

if (yesBtn && response) {
    yesBtn.addEventListener("click", () => {
        response.textContent = "Yay! 💖 You've made me the happiest. Happy Valentine's, Julia! 🌹";
        if (noBtn) noBtn.style.display = "none";
    });
}

// NO button
if (noBtn && response) {
    noBtn.addEventListener("click", () => {
        response.textContent = "Are you sure? 🥺 Think about it again 💕";
    });
}
