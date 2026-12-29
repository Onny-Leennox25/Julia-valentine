
/* =================================
   WELCOME SCREEN AND MUSIC
================================= */

function startExperience() {
    const loader = document.getElementById("loader");
    const musicPlayer = document.getElementById("musicPlayer");

    if (loader) {
        loader.classList.add("hide");

        setTimeout(() => {
            loader.style.display = "none";
        }, 800);
    }

    // Start background music after the visitor taps Enter
    if (musicPlayer) {
        musicPlayer.innerHTML = `
            <iframe
                width="0"
                height="0"
                src="https://www.youtube.com/embed/N4rJkdlF0XE?autoplay=1&loop=1&playlist=N4rJkdlF0XE"
                title="Background music"
                allow="autoplay; encrypted-media"
                referrerpolicy="strict-origin-when-cross-origin">
            </iframe>
        `;
    }
}

/* =================================
   YES BUTTON CELEBRATION
================================= */

const yesBtn = document.getElementById("yesBtn");

if (yesBtn) {
    yesBtn.addEventListener("click", function () {

        document.body.innerHTML = `
            <div class="celebration">

                <div class="heartsBurst">
                    💖 💕 💘 💓 💞
                </div>

                <h1 class="celebrateText">
                    SHE SAID YESSSS 😭💖💍
                </h1>

                <p class="subText">
                    Happy Valentine's Day Julia 🌹
                    <br>
                    You just made me the happiest man alive 😌💘
                </p>

                <div class="heartsBurst">
                    💖 💕 💘 💓 💞 💗 💝
                </div>

            </div>
        `;

        launchConfetti();
    });
}

/* =================================
   NO BUTTON MOVEMENT
================================= */

const noBtn = document.getElementById("noBtn");

if (noBtn) {
    noBtn.addEventListener("click", function () {

        const container = document.querySelector(".buttons");

        if (!container) return;

        this.style.position = "absolute";

        const maxLeft = Math.max(0, container.clientWidth - this.offsetWidth);
        const maxTop = Math.max(0, container.clientHeight - this.offsetHeight);

        this.style.left = Math.random() * maxLeft + "px";
        this.style.top = Math.random() * maxTop + "px";

    });
}

/* =================================
   CONFETTI CELEBRATION
================================= */

function launchConfetti() {

    const confettiSymbols = ["💖", "💕", "💗", "✨", "🌸"];

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.textContent =
            confettiSymbols[
                Math.floor(Math.random() * confettiSymbols.length)
            ];

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            (Math.random() * 3 + 2) + "s";

        confetti.style.fontSize =
            (Math.random() * 15 + 12) + "px";

        document.body.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, 5500);
    }
}
