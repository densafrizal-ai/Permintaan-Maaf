// ==========================================
// SURAT MAAF V5
// JAVASCRIPT
// ==========================================

const screens = document.querySelectorAll(".screen");

const startBtn = document.getElementById("startBtn");
const openEnvelopeBtn = document.getElementById("openEnvelopeBtn");
const envelope = document.getElementById("envelope");

const nextBtn = document.getElementById("nextBtn");
const realizationNext = document.getElementById("realizationNext");
const timelineNext = document.getElementById("timelineNext");

const secretBtn = document.getElementById("secretBtn");
const finishBtn = document.getElementById("finishBtn");
const restartBtn = document.getElementById("restartBtn");

const thoughtCards = document.querySelectorAll(".thought-card");
const messageBox = document.getElementById("messageBox");
const cardMessage = document.getElementById("cardMessage");
const closeMessage = document.getElementById("closeMessage");

const secretMessage = document.getElementById("secretMessage");

const music = document.getElementById("music");
const musicBtn = document.getElementById("musicBtn");


// ==========================================
// NAVIGASI SCREEN
// ==========================================

function showScreen(id) {

  screens.forEach(screen => {
    screen.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (!target) return;

  target.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ==========================================
// OPENING
// ==========================================

startBtn.addEventListener("click", () => {

  showScreen("envelopeScreen");

});


// ==========================================
// ENVELOPE
// ==========================================

openEnvelopeBtn.addEventListener("click", () => {

  envelope.classList.add("open");

  openEnvelopeBtn.textContent = "Surat terbuka...";

  openEnvelopeBtn.disabled = true;

  setTimeout(() => {

    showScreen("letterScreen");

    startTyping();

  }, 1300);

});


// ==========================================
// TYPEWRITER SURAT
// ==========================================

const letterText = document.getElementById("letterText");

const letterContent = `
Ada satu hal yang ingin aku sampaikan,

bukan untuk membela diri,
bukan pula untuk mengubah apa yang sudah kamu rasakan.

Aku cuma ingin jujur.

Aku sadar, beberapa candaan aku sudah melewati batas.

Di kepala aku mungkin itu hanya gurauan
yang tidak aku pikirkan panjang,

tetapi di hati kamu,
mungkin kata-kata itu terasa berbeda.

Dan untuk itu...

Aku benar-benar minta maaf.

Aku tidak pernah bermaksud membuat kamu merasa dilecehkan,
tidak nyaman,
atau merasa tidak dihargai.

Tapi sekarang aku mengerti,
niat aku tidak menghapus dampak
dari perkataan gua.

Seharusnya aku lebih tahu
kapan harus bercanda,
dan kapan harus berhenti.

Mungkin bagi aku itu hanya beberapa kata
yang keluar tanpa berpikir,

tetapi bagi kamu,
kata-kata itu bisa meninggalkan rasa
yang tidak mudah hilang.

Aku menyesal.

Bukan karena Aku takut kehilangan kamu semata,

tetapi karena aku sadar
seseorang yang seharusnya aku jaga
justru pernah aku buat terluka.
`;

let typingIndex = 0;

function startTyping() {

  letterText.textContent = "";
  typingIndex = 0;

  nextBtn.classList.add("hidden");

  typeWriter();

}

function typeWriter() {

  if (typingIndex < letterContent.length) {

    letterText.textContent += letterContent.charAt(typingIndex);

    typingIndex++;

    setTimeout(typeWriter, 18);

  } else {

    nextBtn.classList.remove("hidden");

  }

}


// ==========================================
// NEXT DARI SURAT
// ==========================================

nextBtn.addEventListener("click", () => {

  showScreen("realizationScreen");

});


// ==========================================
// CARD PESAN
// ==========================================

thoughtCards.forEach(card => {

  card.addEventListener("click", () => {

    const message = card.dataset.message;

    cardMessage.textContent = message;

    messageBox.classList.add("show");

  });

});

closeMessage.addEventListener("click", () => {

  messageBox.classList.remove("show");

});


// Klik luar box untuk menutup
messageBox.addEventListener("click", (event) => {

  if (event.target === messageBox) {

    messageBox.classList.remove("show");

  }

});


// ==========================================
// NEXT REALIZATION
// ==========================================

realizationNext.addEventListener("click", () => {

  showScreen("timelineScreen");

});


// ==========================================
// NEXT TIMELINE
// ==========================================

timelineNext.addEventListener("click", () => {

  showScreen("finalScreen");

});


// ==========================================
// PESAN RAHASIA
// ==========================================

secretBtn.addEventListener("click", () => {

  secretMessage.classList.add("show");

  secretBtn.style.display = "none";

});


// ==========================================
// FINISH
// ==========================================

finishBtn.addEventListener("click", () => {

  createHearts();

  setTimeout(() => {

    showScreen("endScreen");

  }, 700);

});


// ==========================================
// RESTART
// ==========================================

restartBtn.addEventListener("click", () => {

  location.reload();

});


// ==========================================
// HEART PARTICLES
// ==========================================

function createHearts() {

  for (let i = 0; i < 25; i++) {

    const heart = document.createElement("div");

    heart.innerHTML = "♥";

    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = (12 + Math.random() * 25) + "px";
    heart.style.color = "rgba(255,255,255,.8)";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "9999";

    document.body.appendChild(heart);

    const duration = 2000 + Math.random() * 2500;

    heart.animate(
      [
        {
          transform: "translateY(0) rotate(0deg)",
          opacity: 0
        },
        {
          transform: `translateY(-${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`,
          opacity: 1
        }
      ],
      {
        duration: duration,
        easing: "ease-out"
      }
    );

    setTimeout(() => {

      heart.remove();

    }, duration);

  }

}


// ==========================================
// MUSIC
// ==========================================

let musicPlaying = false;

musicBtn.addEventListener("click", async () => {

  if (!music.src) {

    alert("Tambahkan file musik ke <audio> di index.html dulu.");

    return;

  }

  try {

    if (musicPlaying) {

      music.pause();

      musicBtn.textContent = "♪";

      musicPlaying = false;

    } else {

      await music.play();

      musicBtn.textContent = "Ⅱ";

      musicPlaying = true;

    }

  } catch (error) {

    console.log("Musik gagal diputar:", error);

  }

});