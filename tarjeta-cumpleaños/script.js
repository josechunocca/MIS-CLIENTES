// PERSONALIZA ESTE MENSAJE Y LA FECHA EN script.js
const birthdayMessage = `Hoy quiero recordarte lo especial que eres. Deseo que este nuevo año de vida te regale motivos para sonreír, sueños que se hagan realidad y momentos que abracen tu corazón.\n\nQue nunca te falten la ilusión para comenzar de nuevo, la fuerza para perseguir lo que quieres y personas que celebren cada una de tus alegrías. Gracias por ser tú y por compartir tu luz.\n\n¡Feliz cumpleaños! Que hoy y siempre la vida te sorprenda bonito.`;

const screens = [...document.querySelectorAll(".screen")];
const envelope = document.getElementById("envelope");
const typedMessage = document.getElementById("typedMessage");
let typingTimer;

function showScreen(id) {
  screens.forEach(screen => screen.classList.toggle("active", screen.id === id));
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (id === "mensaje") typeMessage();
}

function typeMessage() {
  clearInterval(typingTimer);
  typedMessage.textContent = "";
  let index = 0;
  typingTimer = setInterval(() => {
    typedMessage.textContent += birthdayMessage[index] || "";
    index++;
    if (index >= birthdayMessage.length) clearInterval(typingTimer);
  }, 24);
}

document.getElementById("openLetter").addEventListener("click", () => {
  envelope.classList.add("open");
  setTimeout(() => showScreen("mensaje"), 650);
});
document.querySelectorAll("[data-next]").forEach(button => {
  button.addEventListener("click", () => showScreen(button.dataset.next));
});

// Galería ampliable
const lightbox = document.getElementById("lightbox");
document.querySelectorAll(".photo-card").forEach(card => {
  card.addEventListener("click", () => {
    const img = card.querySelector("img");
    document.getElementById("lightboxImage").src = img.src;
    document.getElementById("lightboxCaption").textContent = card.dataset.caption;
    lightbox.classList.add("show");
    lightbox.setAttribute("aria-hidden", "false");
  });
});
function closeLightbox() {
  lightbox.classList.remove("show");
  lightbox.setAttribute("aria-hidden", "true");
}
document.getElementById("closeLightbox").addEventListener("click", closeLightbox);
lightbox.addEventListener("click", e => { if (e.target === lightbox) closeLightbox(); });
document.addEventListener("keydown", e => { if (e.key === "Escape") closeLightbox(); });

// Vela, deseo y confeti
document.getElementById("blowCandle").addEventListener("click", () => {
  document.getElementById("flame").classList.add("out");
  document.getElementById("wishStatus").textContent = "¡Que ese deseo encuentre su camino! Feliz cumpleaños, Leydi. ♡";
  document.getElementById("blowCandle").classList.add("hidden");
  document.getElementById("finalButton").classList.remove("hidden");
  launchConfetti();
});
function launchConfetti() {
  const area = document.getElementById("confetti");
  for (let i = 0; i < 55; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.setProperty("--x", `${(Math.random() - .5) * 520}px`);
    piece.style.setProperty("--y", `${(Math.random() - .7) * 430}px`);
    piece.style.background = ["#d58f96", "#e8c5ad", "#b87b83", "#f1d9c8"][i % 4];
    piece.style.animationDelay = `${Math.random() * .25}s`;
    area.appendChild(piece);
    setTimeout(() => piece.remove(), 1900);
  }
}

// Música: el navegador exige una acción del usuario para iniciar audio.
const music = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    try {
      await music.play();
      musicToggle.textContent = "♫";
      musicToggle.classList.add("playing");
    } catch {
      alert("Agrega tu archivo assets/musica.mp3 y activa su línea en index.html.");
    }
  } else {
    music.pause();
    musicToggle.textContent = "♪";
    musicToggle.classList.remove("playing");
  }
});

// Pétalos discretos de fondo
function createPetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > .5 ? "✿" : "♡";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.fontSize = `${10 + Math.random() * 12}px`;
  petal.style.animationDuration = `${9 + Math.random() * 8}s`;
  document.body.appendChild(petal);
  setTimeout(() => petal.remove(), 18000);
}
setInterval(createPetal, 1500);

document.getElementById("restart").addEventListener("click", () => {
  envelope.classList.remove("open");
  document.getElementById("flame").classList.remove("out");
  document.getElementById("wishStatus").textContent = "Cierra los ojos un instante y piensa en tu deseo.";
  document.getElementById("blowCandle").classList.remove("hidden");
  document.getElementById("finalButton").classList.add("hidden");
  showScreen("inicio");
});
