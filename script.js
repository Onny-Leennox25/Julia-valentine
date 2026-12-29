function startExperience() {
    document.getElementById("loader").style.display = "none";
}

/* YES BUTTON CELEBRATION */
document.getElementById("yesBtn").addEventListener("click", function() {

    document.body.innerHTML = `
        <div class="celebration">
            <h1 class="celebrateText">SHE SAID YESSSS 😭💖💍</h1>
            <p class="subText">Happy Valentine’s Day Julia 🌹<br>
            You just made me the happiest man alive 😌💘</p>
            <div class="heartsBurst">💖 💕 💘 💓 💞 💗 💝</div>
        </div>
    `;

    launchConfetti();
});

/* NO BUTTON DODGE */
document.getElementById("noBtn").addEventListener("click", function() {
    this.style.position = "absolute";
    this.style.left = Math.random() * 70 + "%";
    this.style.top = Math.random() * 70 + "%";
});

/* CONFETTI FUNCTION */
function launchConfetti() {
    for (let i = 0; i < 80; i++) {
        let confetti = document.createElement("div");
        confetti.classList.add("confetti");
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.animationDuration = (Math.random() * 3 + 2) + "s";
        document.body.appendChild(confetti);
    }
}
/* SCROLL ANIMATION */
const sections = document.querySelectorAll("section");

function revealSections() {
    const triggerBottom = window.innerHeight * 0.85;

    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < triggerBottom) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealSections);

// Reveal visible sections immediately when the page loads
window.addEventListener("load", revealSections);

// Check again when the page opens
revealSections();
