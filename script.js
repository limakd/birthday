
// OPEN THE GIFT

function openGift() {

    document.getElementById("home")
        .style.display = "none";

    document.getElementById("surprise")
        .classList.remove("hidden");

    createConfetti();

    // Try playing birthday music
    const music = document.getElementById("music");

    music.play().catch(() => {
        console.log("Click Play Music to start the song.");
    });

    document.getElementById("musicBtn").innerText =
        "🎵 Pause Music";

}


// SHOW MEMORIES

function showMemories() {

    const memories = document.getElementById("memories");

    memories.classList.remove("hidden");

    memories.scrollIntoView({
        behavior: "smooth"
    });

    createConfetti();

}


// PLAY OR PAUSE MUSIC

function toggleMusic() {

    const music = document.getElementById("music");

    const button = document.getElementById("musicBtn");

    if (music.paused) {

        music.play();

        button.innerText = "🎵 Pause Music";

    } else {

        music.pause();

        button.innerText = "🎵 Play Music";

    }

}


// CREATE CONFETTI

function createConfetti() {

    const emojis = [
        "❤️",
        "💖",
        "💕",
        "🎉",
        "✨",
        "🎊",
        "🌸",
        "💗"
    ];

    for (let i = 0; i < 80; i++) {

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.innerText =
            emojis[Math.floor(Math.random() * emojis.length)];

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.animationDuration =
            (Math.random() * 3 + 3) + "s";

        confetti.style.animationDelay =
            Math.random() * 2 + "s";

        document.body.appendChild(confetti);

        setTimeout(() => {

            confetti.remove();

        }, 7000);

    }

}
