// ================== LOADING ==================
window.onload = function () {
  setTimeout(() => {
    document.querySelector(".loader")?.classList.add("hidden");
    document.querySelector(".container")?.classList.remove("hidden");
  }, 1500);
};

// ================== PAGE TRANSITION ==================
function nextPage(page) {
  document.body.classList.remove("fade-in");
  setTimeout(() => {
    window.location.href = page;
  }, 500);
}

// ================== COUNTDOWN ==================
const countdownEl = document.getElementById("countdown");

if (countdownEl) {
  const targetDate = new Date("Dec 20, 2026 00:00:00").getTime();

  setInterval(() => {
    const now = new Date().getTime();
    const diff = targetDate - now;

    if (diff <= 0) {
      countdownEl.innerHTML = "It's Our Special Day 💖";
      return;
    }

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    countdownEl.innerHTML = `${days}d ${hours}h ${minutes}m ${seconds}s`;
  }, 1000);
}

// ================== YES BUTTON ==================
const yesBtn = document.getElementById("yesBtn");
const finalScreen = document.getElementById("finalScreen");

if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    finalScreen.style.display = "flex";

    // Hearts
    for (let i = 0; i < 40; i++) {
      const heart = document.createElement("div");
      heart.innerHTML = "💖";
      heart.classList.add("heart");
      heart.style.left = Math.random() * 100 + "vw";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 5000);
    }

    // Fireworks
    for (let i = 0; i < 30; i++) {
      const spark = document.createElement("div");
      spark.classList.add("spark");

      spark.style.left = Math.random() * 100 + "vw";
      spark.style.top = Math.random() * 100 + "vh";

      const size = Math.random() * 6 + 4;
      spark.style.width = size + "px";
      spark.style.height = size + "px";

      spark.style.background =
        ["#ff0", "#f0f", "#0ff", "#fff"][Math.floor(Math.random() * 4)];

      document.body.appendChild(spark);
      setTimeout(() => spark.remove(), 1500);
    }
  });
}

// ================== NO BUTTON MOVE ==================
const noBtn = document.getElementById("noBtn");

if (noBtn) {

  function moveButton() {
    const x = Math.random() * (window.innerWidth - 120);
    const y = Math.random() * (window.innerHeight - 60);

    noBtn.style.position = "absolute";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";
  }

  // Click
  noBtn.addEventListener("click", moveButton);

  // Hover
  noBtn.addEventListener("mouseover", moveButton);

  // Mobile touch
  noBtn.addEventListener("touchstart", moveButton);
}
