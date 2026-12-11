// Sound Effects
const matchSound = new Audio('match.mp3'); // Replace with your file name
const mismatchSound = new Audio('error.mp3'); // Replace with your file name
const winSound = new Audio("victory.mp3");
winSound.preload = "auto"; // ensures it loads before use

const grid = document.getElementById("grid");
const PROGRESS_KEY = "campanitaProgress";
const ACTIVE_PLAYER_KEY = "campanitaActivePlayer";

function getProgressStorageKey() {
  const player = localStorage.getItem(ACTIVE_PLAYER_KEY);
  return player === "2" || player === "3"
    ? `${PROGRESS_KEY}:player-${player}`
    : PROGRESS_KEY;
}

function gameId() {
  return location.pathname.split("/").pop() || "index.html";
}

function saveProgress(tries, medalIcon) {
  try {
    const storageKey = getProgressStorageKey();
    const data = JSON.parse(localStorage.getItem(storageKey)) || {};
    const id = gameId();
    // keep only the best (fewest tries) result
    if (!data[id] || tries < data[id].tries) {
      data[id] = { tries, medal: medalIcon };
      localStorage.setItem(storageKey, JSON.stringify(data));
    }
  } catch (e) { /* storage blocked: game still works */ }
}
let tries = 0;
let timerStartTime = null;
let timerInterval = null;
let elapsedSeconds = 0;
let currentAudio = null;

// Create cards array
let cards = [];

// Build cards with pair IDs
pairs.forEach((pair, index) => {
  // The Image Card
  cards.push({
    content: pair.question,
    type: 'audio',
    pairId: index
  });

  // The Text Card
  cards.push({
    content: pair.answer,
    type: 'text',
    pairId: index
  });
});

let firstCard = null;
let secondCard = null;
let lock = false;
let matches = 0;

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

function init() {
  grid.innerHTML = "";

  matches = 0;
  firstCard = null;
  secondCard = null;
  lock = false;
timerStartTime = null;
  elapsedSeconds = 0;
  if (timerInterval !== null) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
  updateTimerDisplay();
  updateActivePlayerDisplay();
  shuffle(cards);

  cards.forEach((item) => {
    const card = document.createElement("div");
    card.className = "card";

    // Check type to decide how to show the "front"
    if (item.type === 'audio') {
      card.innerHTML = `
        <div class="front audio-card">
        <button class="play-btn">🎶</button>
    </div>
        <div class="back"></div>
      `;
	  
	  const playBtn = card.querySelector(".play-btn");

playBtn.addEventListener("click", function(e){

    // Don't flip the card
    e.stopPropagation();

    // Stop previous sound
    if(currentAudio){
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    // Load this sound
    currentAudio = new Audio(item.content);

    // Play it
    currentAudio.play();

});
	  
    } else {
      card.innerHTML = `
        <div class="front text-card">${item.content}</div>
        <div class="back"></div>
      `;
    }

    card.addEventListener("click", () => flipCard(card, item));

    grid.appendChild(card);
  });
    tries = 0;
document.getElementById("tries").textContent = `: ${tries}`;
}

function flipCard(card, item) {
  if (lock || card.classList.contains("flip")) return;
startTimer();
  card.classList.add("flip");

if (item.type === "audio") {

    // Stop the previous sound if one is playing
    if (currentAudio) {
        currentAudio.pause();
        currentAudio.currentTime = 0;
    }

    // Create and play the new sound
    currentAudio = new Audio(item.content);
    currentAudio.play();

}

  if (!firstCard) {
    firstCard = { card, item };
    return;
  }

  secondCard = { card, item };
  lock = true;
tries++;
document.getElementById("tries").textContent = `: ${tries}`;
  // MATCH if pairId is same
  if (
    firstCard.item.pairId === secondCard.item.pairId &&
    firstCard.card !== secondCard.card
  ) {

      // --> ADD THIS: Play the match sound
    matchSound.play();
      
    matches++;

    resetTurn();

    if (matches === pairs.length) {
      stopTimer();
      setTimeout(showWin, 300);
    }

  } else {
      
      // --> ADD THIS: Play the mismatch sound immediately upon flipping the wrong card
    mismatchSound.play();

    setTimeout(() => {
      firstCard.card.classList.remove("flip");
      secondCard.card.classList.remove("flip");

      resetTurn();
    }, 1000);

  }
}

function resetTurn() {
  firstCard = null;
  secondCard = null;
  lock = false;
}

function showWin() {
    const medal = getMedal(tries);
    saveProgress(tries, medal.icon);
    // Play the win sound
  winSound.currentTime = 0;
  winSound.play();
    
  const win = document.createElement("div");
  win.className = "win";

  win.innerHTML = `
    <h1 data-i18n="atitle">🎉 !Completado! 🎊</h1>
    <h1 data-i18n="amedal_title">Has ganado una medalla de:</h1>
<h1><span style="font-size: 80px">${medal.icon}</span></h1>
<h3 data-i18n="final_time" data-time="${formatTime(elapsedSeconds)}"></h3>
<h3 data-i18n="ainvite"><br><br>*Te invito a instalar la version gratuita de este juego para dispositivos Android. <br>Disponible en Google Play Store.</h3>
      <br><br>
      <button id="gobackbtn" onclick="reloadPage()">⨞</button>
  `;

  document.body.appendChild(win);
  applyTranslations();
}

function goBack() {
  window.location.href = "index.html";
}
function goBack2() {
  window.location.href = "index_e.html";
}
function reloadPage() {
  document.querySelector(".win")?.remove();
}

init();

function formatTime(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  const paddedMinutes = String(minutes).padStart(2, "0");
  const paddedSeconds = String(remainingSeconds).padStart(2, "0");
  return hours > 0
    ? `${String(hours).padStart(2, "0")}:${paddedMinutes}:${paddedSeconds}`
    : `${paddedMinutes}:${paddedSeconds}`;
}

function updateTimerDisplay() {
  const timer = document.getElementById("timer");
  if (!timer) return;
  timer.textContent = formatTime(elapsedSeconds);
}

function startTimer() {
  if (timerStartTime !== null) return;
  timerStartTime = Date.now();
  timerInterval = setInterval(() => {
    elapsedSeconds = Math.floor((Date.now() - timerStartTime) / 1000);
    updateTimerDisplay();
  }, 1000);
}

function stopTimer() {
  if (timerStartTime === null) return;
  elapsedSeconds = Math.floor((Date.now() - timerStartTime) / 1000);
  timerStartTime = null;
  clearInterval(timerInterval);
  timerInterval = null;
  updateTimerDisplay();
}

function updateActivePlayerDisplay() {
  const playerDisplay = document.getElementById("active-player");
  if (!playerDisplay) return;
  let player = "1";
  try {
    const storedPlayer = localStorage.getItem(ACTIVE_PLAYER_KEY);
    if (storedPlayer === "2" || storedPlayer === "3") player = storedPlayer;
  } catch (e) {
    console.error("Could not read the selected player.", e);
  }
  playerDisplay.textContent = String.fromCharCode(64 + Number(player));
}

function getMedal(tries) {

    if (tries <= 20) {
        return {
            icon: "🥇",
        };
    }

    if (tries <= 30) {
        return {
            icon: "🥈",
            
        };
    }

    return {
        icon: "🥉",
        
    };

}

//traduccion
const translations = {
  es: {
    atitle: "🎉 !Completado! 🎊",
    amedal_title: 'Has ganado una medalla de:',
     final_time: "Tiempo final: {time}",
    ainvite: "*Te invito a instalar la version de este juego para Android. <br>Disponible en Google Play Store.",
    
  },

  en: {
    atitle: "🎉 !Completed! 🎊",
    amedal_title: 'You have won a medal:',
    final_time: "Final time: {time}",
    ainvite: "*You can also install the version of this game for Android. <br>Available on the Google Play Store.",
    
  }
};

function setLanguage(lang) {
  currentLang = translations[lang] ? lang : "en";
  applyTranslations();
}

function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    const translated = translations[currentLang][key] || translations.en[key] || "";
    el.innerHTML = translated.replace("{time}", el.dataset.time || "");
  });
}

function detectLanguage() {
  const baseLang = document.documentElement.lang.trim().toLowerCase().split(/[-_]/)[0];
  return translations[baseLang] ? baseLang : "en";
}

let currentLang;

function initLanguage() {
  setLanguage(detectLanguage());
}

initLanguage();