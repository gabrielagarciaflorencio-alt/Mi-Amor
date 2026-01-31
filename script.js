const lockScreen = document.getElementById("lockScreen");
const dateScreen = document.getElementById("dateScreen");
const errorScreen = document.getElementById("errorScreen");
const roseScreen = document.getElementById("roseScreen");
const questionScreen = document.getElementById("questionScreen");
const finalScreen = document.getElementById("finalScreen");

const dateInput = document.getElementById("dateInput");
const openLetterBtn = document.getElementById("openLetterBtn");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const questionText = document.getElementById("questionText");

let yesScale = 1;

// inicio
lockScreen.onclick = () => {
  lockScreen.classList.add("hidden");
  dateScreen.classList.remove("hidden");
};

// teclado
function addNum(n) {
  if (dateInput.value.length < 8) {
    dateInput.value += n;
  }
}

function clearInput() {
  dateInput.value = dateInput.value.slice(0, -1);
}

// fecha
function checkDate() {
  if (dateInput.value === "02012025") {
    dateScreen.classList.add("hidden");
    roseScreen.classList.remove("hidden");
  } else {
    dateScreen.classList.add("hidden");
    errorScreen.classList.remove("hidden");

    setTimeout(() => {
      errorScreen.classList.add("hidden");
      dateScreen.classList.remove("hidden");
      dateInput.value = "";
    }, 1500);
  }
}

// abrir carta
openLetterBtn.onclick = () => {
  roseScreen.classList.add("hidden");
  questionScreen.classList.remove("hidden");
};

// SI
yesBtn.onclick = () => {
  questionScreen.classList.add("hidden");
  finalScreen.classList.remove("hidden");

  confetti({
    particleCount: 400,
    spread: 120,
    origin: { y: 0.5 }
  });
};

// NO
noBtn.onclick = () => {
  yesScale += 0.3;
  yesBtn.style.transform = `scale(${yesScale})`;
  questionText.innerHTML = "¿Estás seguro Alejandro? 😏💖";
};

// pétalos
const petalsContainer = document.querySelector(".petals");
const petals = ["🌸","💗","🌹"];

setInterval(() => {
  const petal = document.createElement("div");
  petal.className = "petal";
  petal.textContent = petals[Math.floor(Math.random()*petals.length)];
  petal.style.left = Math.random()*100 + "vw";
  petal.style.animationDuration = 5 + Math.random()*5 + "s";
  petalsContainer.appendChild(petal);

  setTimeout(() => petal.remove(), 10000);
}, 350);
