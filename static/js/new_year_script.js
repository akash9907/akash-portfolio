
/* =====================================
   NEW YEAR MAGIC 2027
   Optimized Desktop + Mobile Engine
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
// 2. DEVICE SETTINGS
// =====================================

function isMobile() {
    return window.innerWidth <= 600;
}

function getSettings() {
    return isMobile()
        ? {
            launchInterval: 1200,
            maxRockets: 2,
            maxParticles: 500,
            minParticles: 35,
            maxParticlesPerExplosion: 45,
            explosionSpeed: 4.5,
            particleSize: 3
        }
        : {
            launchInterval: 700,
            maxRockets: 12,
            maxParticles: 1800,
            minParticles: 60,
            maxParticlesPerExplosion: 120,
            explosionSpeed: 6,
            particleSize: 4
        };
}


// =====================================
// 3. CANVAS SETUP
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
// 4. SCREEN MANAGEMENT
// =====================================

function showScreen(screen) {

    document.querySelectorAll(".screen").forEach(item => {
        item.classList.remove("active");
    });

    screen.classList.add("active");
}


// =====================================
// 5. FIREWORK COLORS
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


// =====================================
// 6. ROCKET CLASS
// =====================================

class Rocket {

    constructor() {

        const settings = getSettings();

        const width = window.innerWidth;

        // Mobile: avoid extreme screen edges
        const margin = isMobile() ? width * 0.12 : 0;

        this.x = margin + Math.random() * (width - margin * 2);

        this.y = window.innerHeight;

        this.targetY = window.innerHeight *
            (isMobile()
                ? 0.25 + Math.random() * 0.30
                : 0.15 + Math.random() * 0.40);

        this.speed = 5 + Math.random() * 3;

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

        ctx.shadowBlur = isMobile() ? 7 : 15;
        ctx.shadowColor = this.color;
        ctx.fillStyle = this.color;

        ctx.fillRect(this.x, this.y, 3, 10);

        ctx.shadowBlur = 0;
    }
}


// =====================================
// 7. FIREWORK EXPLOSION
// =====================================

function explode(x, y, color, reduced = false) {

    const settings = getSettings();

    let particleCount;

    if (isMobile()) {
        particleCount = reduced
            ? 16
            : settings.minParticles +
              Math.floor(Math.random() * 11);
    } else {
        particleCount = reduced
            ? 30
            : settings.minParticles +
              Math.floor(Math.random() * 61);
    }

    // Prevent excessive particle accumulation
    if (particles.length >= settings.maxParticles) {
        return;
    }

    particleCount = Math.min(
        particleCount,
        settings.maxParticles - particles.length
    );

    for (let i = 0; i < particleCount; i++) {

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() *
            settings.explosionSpeed + 1;

        particles.push({

            x: x,
            y: y,

            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,

            life: isMobile() ? 65 : 100,
            maxLife: isMobile() ? 65 : 100,

            color: color,

            size: Math.random() * settings.particleSize + 1
        });
    }
}


// =====================================
// 8. ANIMATION ENGINE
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

        const alive = rocket.update();

        rocket.draw();

        return alive;
    });


    // Update particles

    particles = particles.filter(particle => {

        particle.x += particle.vx;
        particle.y += particle.vy;

        particle.vx *= isMobile() ? 0.96 : 0.98;
        particle.vy *= isMobile() ? 0.96 : 0.98;

        particle.vy += 0.025;

        particle.life--;

        ctx.globalAlpha = particle.life / particle.maxLife;

        ctx.shadowBlur = isMobile() ? 4 : 12;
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
// 9. CONTINUOUS FIREWORKS LAUNCHER
// =====================================

let fireworksInterval = null;

function startFireworks() {

    if (fireworksInterval !== null) return;

    fireworksInterval = setInterval(() => {

        const settings = getSettings();

        if (
            rockets.length < settings.maxRockets &&
            particles.length < settings.maxParticles
        ) {

            rockets.push(new Rocket());
        }

    }, getSettings().launchInterval);
}


// =====================================
// 10. GRAND CELEBRATION
// =====================================

function grandCelebration() {

    const totalExplosions = isMobile() ? 8 : 35;
    const delay = isMobile() ? 350 : 120;

    for (let i = 0; i < totalExplosions; i++) {

        setTimeout(() => {

            const margin = isMobile()
                ? window.innerWidth * 0.15
                : 0;

            const x = margin + Math.random() *
                (window.innerWidth - margin * 2);

            const y = window.innerHeight *
                (isMobile()
                    ? 0.20 + Math.random() * 0.30
                    : Math.random() * 0.65);

            const color = fireworkColors[
                Math.floor(Math.random() * fireworkColors.length)
            ];

            explode(x, y, color, true);

        }, i * delay);
    }
}


// =====================================
// 11. COUNTDOWN SYSTEM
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

            countdownNumber.style.animation =
                "countdownPop 0.8s ease";

        } else {

            clearInterval(countdownTimer);
            countdownTimer = null;

            showScreen(newYearScreen);

            startFireworks();

            grandCelebration();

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
// 12. MUSIC PLAY / PAUSE
// =====================================

musicBtn.addEventListener("click", async function() {

    if (bgMusic.paused) {

        try {

            await bgMusic.play();

            musicBtn.textContent = "⏸ Pause Music";

        } catch (error) {

            console.log("Music error:", error);
        }

    } else {

        bgMusic.pause();

        musicBtn.textContent = "🎵 Play Music";
    }

});


// =====================================
// 13. SECRET SURPRISE MESSAGE
// =====================================

surpriseBtn.addEventListener("click", function() {

    message.classList.remove("hidden");

    surpriseBtn.textContent = "Surprise Opened 🥳";

    surpriseBtn.disabled = true;

});
