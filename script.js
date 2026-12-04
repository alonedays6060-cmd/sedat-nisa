
// ==================================
// SEDAT ❤️ NISA - ANA AYARLAR
// ==================================

// KİŞİSEL MESAJLARINI BURAYA YAZ

const loveReasons = [
    "Çok Güzel Gülüyorsun",
    "Çok Tatlısın",
    "Çok Merhametlisin",
    "Çok Sempatiksin",
    "Çok Zekisin"
];

const surpriseMessages = [
    "Hayat Sürprizlerle Dolu, Ama Sen Benim En Güzel Sürprizimsin!",
    "Çok Güzel Gülüyorsun",
    "Ve Senin İçin Bir Sürpriz hazırladım"
];

const lastMessage = "İyiki Varsın, iyiki Hayatımdasın. Seni Çok Seviyorum Sevgilim";

// ==================================
// EKRAN GEÇİŞLERİ
// ==================================

const screens = document.querySelectorAll(".screen");

function goToScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    const target = document.getElementById(screenId);

    if (target) {
        target.classList.add("active");
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    createHearts(8);
}

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        goToScreen(button.dataset.go);
    });
});

// ==================================
// UÇUŞAN KALPLER
// ==================================

function createHearts(amount = 10) {
    for (let i = 0; i < amount; i++) {
        const heart = document.createElement("div");

        heart.className = "floating-heart";
        heart.textContent = ["❤️", "💗", "💕", "💖"][
            Math.floor(Math.random() * 4)
        ];

        heart.style.left = Math.random() * 100 + "vw";
        heart.style.bottom = "-30px";
        heart.style.fontSize = (15 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        heart.addEventListener("animationend", () => {
            heart.remove();
        });
    }
}

// ==================================
// ÇİÇEKLERE TIKLAMA
// ==================================

const flowers = document.querySelectorAll(".garden-flower");
const flowerMessage = document.getElementById("flowerMessage");

const flowerTexts = [
    "Senin için bir çiçek daha açtı! 🌷",
    "Bu bahçenin en güzel çiçeği sensin. 🌹",
    "Her çiçek sana olan sevgimi anlatsın. 🌸",
    "İyi ki bu dünyadasın. ❤️",
    "Bahçemizin en güzel yanı sensin. 💗"
];

let flowerCount = 0;

flowers.forEach(flower => {
    flower.addEventListener("click", () => {
        flowerCount++;

        flower.style.transform = "scale(1.5) rotate(15deg)";

        setTimeout(() => {
            flower.style.transform = "";
        }, 500);

        flowerMessage.textContent =
            flowerTexts[(flowerCount - 1) % flowerTexts.length];

        createHearts(5);

        const newFlower = document.createElement("button");
        newFlower.className = "garden-flower";
        newFlower.textContent = ["🌷", "🌹", "🌸", "🌺"][
            Math.floor(Math.random() * 4)
        ];

        document.getElementById("flowerGarden").appendChild(newFlower);

        newFlower.addEventListener("click", () => {
            flowerMessage.textContent =
                "Bu çiçek de senin için açtı. ❤️";
            createHearts(5);
        });
    });
});

// ==================================
// SEVGİ SEBEPLERİ
// ==================================

let reasonIndex = 0;

document.getElementById("reasonButton").addEventListener("click", () => {
    const reasonText = document.getElementById("reasonText");

    reasonText.textContent =
        loveReasons[reasonIndex % loveReasons.length];

    reasonIndex++;

    createHearts(6);
});

// ==================================
// AŞK MEKTUBU
// ==================================

document.getElementById("envelope").addEventListener("click", () => {
    document.getElementById("letterPaper").classList.remove("hidden");

    document.getElementById("envelope").classList.add("hidden");

    createHearts(15);
});

// ==================================
// SÜRPRİZ KUTULARI
// ==================================

const modal = document.getElementById("messageModal");
const modalMessage = document.getElementById("modalMessage");

document.querySelectorAll(".surprise-card").forEach((card, index) => {
    card.addEventListener("click", () => {
        modalMessage.textContent = surpriseMessages[index];
        modal.classList.remove("hidden");

        createHearts(12);
    });
});

function closeModal() {
    modal.classList.add("hidden");
}

document.getElementById("closeModal").addEventListener("click", closeModal);
document.getElementById("modalOk").addEventListener("click", closeModal);

modal.addEventListener("click", event => {
    if (event.target === modal) {
        closeModal();
    }
});

// ==================================
// SON SÜRPRİZ
// ==================================

document.getElementById("finalButton").addEventListener("click", () => {
    document.getElementById("finalMessage").textContent = lastMessage;

    document.getElementById("finalMessage").classList.remove("hidden");

    document.getElementById("finalButton").textContent =
        "Seni çok seviyorum Nisa! ❤️";

    createHearts(40);
});

// ==================================
// MÜZİK AÇ / KAPAT
// ==================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

let musicPlaying = false;

musicButton.addEventListener("click", async () => {
    if (!musicPlaying) {
        try {
            await music.play();
            musicPlaying = true;
            musicButton.textContent = "♫ Müziği Kapat";
        } catch (error) {
            musicButton.textContent = "Müzik dosyasını kontrol et";
        }
    } else {
        music.pause();
        musicPlaying = false;
        musicButton.textContent = "♫ Müziği Aç";
    }
});

// ==================================
// BAŞLANGIÇ
// ==================================

console.log("Sedat ❤️ Nisa sitesi hazır!");
