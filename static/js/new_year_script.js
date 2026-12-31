
/* =====================================
   NEW YEAR MAGIC 2027
   Complete JavaScript Engine
===================================== */


// =====================================
// 1. HTML ELEMENTS
// =====================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

const startScreen = document.getElementById("startScreen");
const countdownScreen = document.getElementById("countdownScreen");
const newYearScreen = document.getElementById("newYearScreen");

const startBtn = document.getElementById("startBtn");
const countdownNumber = document.getElementById("countdownNumber");

const surpriseBtn = document.getElementById("surpriseBtn");
const message = document.getElementById("message");

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");


// =====================================
// 2. CANVAS SETUP
// =====================================

let particles = [];
let rockets = [];

function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// =====================================
// 3. SCREEN MANAGEMENT
// =====================================

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(item => {

        item.classList.remove("active");

    });

    screen.classList.add("active");

}


// =====================================
// 4. ROCKET CLASS
// =====================================

const fireworkColors = [
    "#FFD700",
    "#00BFFF",
    "#FF00FF",
    "#FF4444",
    "#FFFFFF",
    "#FFA500",
    "#7CFC00"
];


class Rocket {

    constructor() {

        this.x = Math.random() * window.innerWidth;

        this.y = window.innerHeight;

        this.targetY = Math.random() * window.innerHeight * 0.55;

        this.speed = 5 + Math.random() * 4;

        this.color = fireworkColors[
            Math.floor(Math.random() * fireworkColors.length)
        ];

    }


    update() {

        this.y -= this.speed;

        if (this.y <= this.targetY) {

            explode(this.x, this.y, this.color);

            return false;

        }

        return true;

    }


    draw() {

        ctx.shadowBlur = 15;

        ctx.shadowColor = this.color;

        ctx.fillStyle = this.color;

        ctx.fillRect(this.x, this.y, 3, 10);

        ctx.shadowBlur = 0;

    }

}


// =====================================
// 5. FIREWORK EXPLOSION
// =====================================

function explode(x, y, color) {

    const particleCount = 60 + Math.floor(Math.random() * 60);

    for (let i = 0; i < particleCount; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 6 + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: 100,
            maxLife: 100,

            color: color,

            size: Math.random() * 3 + 1

        });

    }

}


// =====================================
// 6. ANIMATION ENGINE
// =====================================

function animate() {

    ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
    );


    // Update rockets

    rockets = rockets.filter(rocket => {

        rocket.update();

        rocket.draw();

        return rocket.y > 0;

    });


    // Update particles

    particles = particles.filter(particle => {

        particle.x += particle.vx;

        particle.y += particle.vy;

        particle.vx *= 0.98;

        particle.vy *= 0.98;

        particle.vy += 0.025;

        particle.life--;


        ctx.globalAlpha = particle.life / particle.maxLife;

        ctx.shadowBlur = 12;

        ctx.shadowColor = particle.color;

        ctx.fillStyle = particle.color;

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.size,
            0,
            Math.PI * 2
        );

        ctx.fill();

        ctx.shadowBlur = 0;

        return particle.life > 0;

    });


    ctx.globalAlpha = 1;

    requestAnimationFrame(animate);

}


// Start animation only once

animate();


// =====================================
// 7. CONTINUOUS FIREWORKS LAUNCHER
// =====================================

let fireworksInterval = null;

function startFireworks() {

    if (fireworksInterval !== null) return;

    fireworksInterval = setInterval(() => {

        // Prevent excessive particle accumulation
        if (rockets.length < 12 && particles.length < 1800) {

            rockets.push(new Rocket());

        }

    }, 700);

}


// =====================================
// 8. GRAND CELEBRATION
// =====================================

function grandCelebration() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            const x = Math.random() * window.innerWidth;

            const y = Math.random() * window.innerHeight * 0.65;

            const color = fireworkColors[
                Math.floor(Math.random() * fireworkColors.length)
            ];

            explode(x, y, color);

        }, i * 120);

    }

}


// =====================================
// 9. COUNTDOWN SYSTEM
// =====================================

let countdownTimer = null;

startBtn.addEventListener("click", function() {

    if (countdownTimer !== null) return;

    startBtn.disabled = true;

    showScreen(countdownScreen);

    let count = 10;

    countdownNumber.textContent = count;


    countdownTimer = setInterval(() => {

        count--;

        if (count > 0) {

            countdownNumber.textContent = count;

            countdownNumber.style.animation = "none";

            void countdownNumber.offsetWidth;

            countdownNumber.style.animation = "countdownPop 0.8s ease";

        }

        else {

            clearInterval(countdownTimer);

            countdownTimer = null;


            // Show New Year screen

            showScreen(newYearScreen);


            // Start continuous fireworks

            startFireworks();


            // Grand fireworks explosion

            grandCelebration();


            // Automatic background music

            bgMusic.play().then(() => {

                musicBtn.textContent = "⏸ Pause Music";

            }).catch(error => {

                console.log("Music autoplay blocked:", error);

                musicBtn.textContent = "🎵 Play Music";

            });

        }

    }, 1000);

});


// =====================================
// 10. MUSIC PLAY / PAUSE
// =====================================

musicBtn.addEventListener("click", async function() {

    if (bgMusic.paused) {

        try {

            await bgMusic.play();

            musicBtn.textContent = "⏸ Pause Music";

        }

        catch (error) {

            console.log("Music error:", error);

        }

    }

    else {

        bgMusic.pause();

        musicBtn.textContent = "🎵 Play Music";

    }

});


// =====================================
// 11. SECRET SURPRISE MESSAGE
// =====================================

surpriseBtn.addEventListener("click", function() {

    message.classList.remove("hidden");

    surpriseBtn.textContent = "Surprise Opened 🥳";

    surpriseBtn.disabled = true;

});
