let confettiInterval;
let isPlaying = false;
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const footerText = document.getElementById("footerText");
const mainContent = document.getElementById("mainContent");
const modal = document.getElementById("myModal");
const modalContent = document.getElementById("modalContent");

// Efek masuk halaman utama
window.addEventListener("load", () => {
  mainContent.classList.remove("opacity-0", "translate-y-10");
  music.volume = 0;
  fadeInMusic();
  typeWriter("Made with ❤️ Hannan");
});

// Mulai musik saat interaksi pertama
function startMusicWithFade() {
  music.volume = 0;
  music
    .play()
    .then(() => {
      isPlaying = true;
      musicBtn.textContent = "⏸";
      let vol = 0;
      const fade = setInterval(() => {
        if (vol < 1) {
          vol += 0.05;
          music.volume = vol;
        } else {
          clearInterval(fade);
        }
      }, 100);
    })
    .catch((err) => {
      console.log("Musik tidak bisa diputar:", err);
    });

  // Hapus event listener agar tidak berulang
  document.removeEventListener("click", startMusicWithFade);
  document.removeEventListener("keydown", startMusicWithFade);
}

// Jalankan musik saat klik atau ketik pertama
document.addEventListener("click", startMusicWithFade);
document.addEventListener("keydown", startMusicWithFade);

// Modal buka
function openCake() {
  modal.classList.remove("hidden");
  setTimeout(() => {
    modalContent.classList.remove("scale-90", "opacity-0");
    modalContent.classList.add("scale-100", "opacity-100");
  }, 10);

  // Confetti warna-warni acak
  confettiInterval = setInterval(() => {
    confetti({
      particleCount: 50,
      spread: 100,
      origin: { y: 0.6 },
      colors: [randomColor(), randomColor(), randomColor()],
    });
  }, 500);
}

function closeCake() {
  modal.classList.add("hidden");
  modalContent.classList.add("scale-90", "opacity-0");
  clearInterval(confettiInterval);
}

// Musik toggle
function toggleMusic() {
  if (isPlaying) {
    music.pause();
    musicBtn.textContent = "▶";
  } else {
    music.play();
    musicBtn.textContent = "⏸";
  }
  isPlaying = !isPlaying;
}

// Efek ketik footer
function typeWriterFooter(text) {
  let i = 0;
  footerText.textContent = "";
  function typing() {
    if (i < text.length) {
      footerText.textContent += text.charAt(i);
      i++;
      setTimeout(typing, 100);
    }
  }
  typing();
}

// Panggil saat halaman selesai load
window.addEventListener("load", () => {
  typeWriterFooter("Made with ❤️ Hannan");
});

// Random color generator untuk confetti
function randomColor() {
  const letters = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) color += letters[Math.floor(Math.random() * 16)];
  return color;
}
