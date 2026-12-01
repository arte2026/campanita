const viewer = document.getElementById("viewerContent");
const aboutBtn = document.getElementById("aboutBtn");
const pageTitle = document.getElementById("pageTitle");

// Default artwork view

function loadArtwork(art) {
    currentZoomIndex = 0; // reset zoom
  pageTitle.textContent = art.title;
    
  viewer.innerHTML = `
    <div class="card1" id="card1">
      <div class="front1">
        <h2>${art.size}</h2>
        <h2>${art.info}</h2>
        <a href="${art.link}" class="playbtn">▶</a>
      </div>
      
    </div>
  `;

}

// About view
aboutBtn.addEventListener("click", () => {
  pageTitle.textContent = "Rompecabezas 🧩";
  viewer.innerHTML = `
    <div class="info-screen">
	
      <h3>Haz clic en las piezas alrededor de la pieza vacía para moverla y completar el rompecabezas.</h3>
	  <p>Puntuacion:<br>🥇 Excelente: 0-50 Intentos<br> 🥈 Normal: 51-99 Intentos<br> 🥉 Insuficiente: 100 o mas Intentos</p><br>
<a class="playbtn" href="index_2.html">Jugar</a>

    </div>
  `;
});

//Data Structure
const artworks = {
  rock: [
    {
      img: "geo1.jpg",
      title: "Capitales de America 🌎",
      size: "Descubre y Aprende las Capitales de America.",
      link: "index_3.html",
        info: " 24 Cartas 🂠<br><br>🥇 Excelente - 26 Intentos  🥈 Normal - 40 Intentos  🥉 Insuficiente 41 + Intentos"
    },
    {
      img: "geo2.jpg",
      title: "Capitales de Europa y Africa 🌍",
      size: "Descubre y Aprende las Capitales de Europa y Africa.",
      link: "index_4.html",
        info: " 24 Cartas 🂠<br><br>🥇 Excelente: - 26 Intentos  🥈 Normal: - 40 Intentos  🥉 Insuficiente: 41 + Intentos"
    },
      {
      img: "geo3.jpg",
      title: "Capitales de Asia y Oceania 🌏",
      size: "Descubre y Aprende las Capitales de Asia y Oceania.",
      link: "index_5.html",
        info: " 22 Cartas 🂠<br><br>🥇 Excelente: - 23 Intentos  🥈 Normal: - 35 Intentos  🥉 Insuficiente: 36 + Intentos"
    },
      
      {
      img: "geo11.jpg",
      title: "Capitales de Mexico #1 ",
      size: "Descubre y Aprende las Capitales de Mexico.",
      link: "index_6.html",
        info: "22 Cartas 🂠<br><br>🥇 Excelente: - 23 Intentos  🥈 Normal: - 35 Intentos  🥉 Insuficiente: 36 + Intentos"
    },
      
      {
      img: "geo12.jpg",
      title: "Capitales de Mexico #2 ",
      size: "Descubre y Aprende las Capitales de Mexico.",
      link: "index_7.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
      {
      img: "geo13.jpg",
      title: "Capitales de Mexico #3 ",
      size: "Descubre y Aprende las Capitales de Mexico.",
      link: "index_8.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
    {
      img: "geo20.jpg",
      title: "Maravillas Naturales del Mundo 🗻",
      size: "Descubre y Aprende las Maravillas Naturales del Mundo.",
      link: "index_10.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: -20 Intentos 🥈 Normal: -30 Intentos 🥉 Insuficiente: 31 o mas Intentos"
    },
      {
      img: "geo21.jpg",
      title: "Biomas y Climas 🌳",
      size: "Descubre y Aprende los Biomas y Climas del Mundo.",
      link: "index_9.html",
        info: "16 Cartas 🂠<br><br>🥇 Excelente: -14 Intentos 🥈 Normal: -21 Intentos 🥉 Insuficiente: 22 o mas Intentos"
    },
      
  ],

  hollywood: [
    {
      img: "ana1.jpg",
      title: "Planetas del Sistema Solar 🪐",
      size: "Descubre y Aprende los Planetas del Sistema Solar.",
      link: "index_11.html",
        info: "16 Cartas 🂠<br><br>🥇 Excelente: -14 Intentos  🥈 Normal: -21 Intentos 🥉 Insuficiente: 22 o mas Intentos"
    },
    
    {
      img: "anat3.jpg",
      title: "Elementos Quimicos 🔬",
      size: "Descubre y Aprende los Elementos Quimicos.",
      link: "index_13.html",
        info: "22 Cartas 🂠<br><br>🥇 Excelente: - 23 Intentos  🥈 Normal: - 35 Intentos  🥉 Insuficiente: 36 + Intentos"
    },
      {
      img: "ana4.jpg",
      title: "Organos del Cuerpo Humano ",
      size: "Descubre y Aprende los Organos del Cuerpo Humano.",
      link: "index_12.html",
        info: "18 Cartas 🂠<br><br>🥇 Excelente: -17 Intentos 🥈 Normal: -25 Intentos 🥉 Insuficiente: 26 o mas Intentos"
    },
      {
      img: "ana2.jpg",
      title: "Reino Animal 🐾",
      size: "Descubre y Aprende las Especies del Reino Animal.",
      link: "index_14.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
      {
      img: "ana5.jpg",
      title: "Magnitudes Fisicas 📏",
      size: "Descubre y Aprende las Magnitudes Fisicas.",
      link: "index_15.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
       {
      img: "anat6.jpg",
      title: "Figuras Geometricas 3D 📐",
      size: "Descubre y Aprende las Figuras Geometricas 3D.",
      link: "index_16.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
     {
      img: "ana7.jpg",
      title: "Maravillas del Universo 🌌",
      size: "Descubre y Aprende las Maravillas del Universo.",
      link: "index_17.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
  ],

  sports: [
    {
      img: "hum1.jpg",
      title: "Figuras Historicas 🕒",
      size: "Descubre y Aprende las Figuras Historicas.",
      link: "index_21.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
     {
      img: "hum4.jpg",
      title: "Figuras Historicas de Mexico",
      size: "Descubre y Aprende las Figuras Historicas de Mexico.",
      link: "index_22.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
      {
      img: "hum3.jpg",
      title: "Avances Tecnologicos 💻",
      size: "Descubre y Aprende los Avances Tecnologicos.",
      link: "index_23.html",
        info: "16 Cartas 🂠<br><br>🥇 Excelente: -14 Intentos 🥈 Normal: -21 Intentos 🥉 Insuficiente: 22 o mas Intentos"
    },
     {
      img: "hum2.jpg",
      title: "Monumentos Historicos 🗽",
      size: "Descubre y Aprende los Monumentos Historicos.",
      link: "index_24.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
	{
      img: "hum5.jpg",
      title: "Bellas Artes 🎨",
      size: "Descubre y Aprende las Bellas Artes.",
      link: "index_25.html",
        info: "16 Cartas 🂠<br><br>🥇 Excelente: -14 Intentos-🥈 Normal: -21 Intentos 🥉 Insuficiente: 22 o mas Intentos"
    },
	{
      img: "hum6.jpg",
      title: "Trajes Tipicos 👗",
      size: "Descubre y Aprende los Trajes Tipicos.",
      link: "index_26.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
      {
      img: "hum7.jpg",
      title: "Instrumentos Musicales 🎻",
      size: "Descubre y Aprende los Instrumentos Musicales.",
      link: "index_27.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
    
    {
      img: "hum8.jpg",
      title: "Platos del Mundo 🍽",
      size: "Descubre y Aprende los Platos del Mundo.",
      link: "index_28.html",
        info: "20 Cartas 🂠<br><br>🥇 Excelente: - 20 Intentos  🥈 Normal: - 30 Intentos  🥉 Insuficiente: 31 + Intentos"
    },
  ],
  rock2: [
    {
      img: "../geo1.jpg",
      title: "Capitals of the  Americas 🌎",
      size: "Flip and Discover the Capitals of the Americas.",
      link: "index_3e.html",
        info: "24 Cards 🂠<br><br>🥇 Excelent: - 26 Tries  🥈 Normal: - 40 Tries  🥉 Insufficient: 41 + Tries"
    },
    {
      img: "../geo2.jpg",
      title: "Capitals of Europe and Africa 🌍 ",
      size: "Flip and Discover the Capitals of Europe and Africa.",
      link: "index_4e.html",
        info: "24 Cards  🂠<br><br>🥇 Excelent: - 26 Tries  🥈 Normal: - 40 Tries  🥉 Insufficient: 41 + Tries"
    },
      {
      img: "../geo3.jpg",
      title: "Capitals of  Asia and Oceania 🌏",
      size: "Flip and Discover the Capitals of Asia and Oceania.",
      link: "index_5e.html",
        info: "22 Cards 🂠<br><br>🥇 Excelent: - 23 Tries  🥈 Normal: - 35 Tries  🥉 Insufficient: 36 + Tries"
    },
      
      {
      img: "../geo11.jpg",
      title: "Capitals of Mexico #1 ",
      size: "Flip and Discover the Capitals of Mexico.",
      link: "index_6e.html",
        info: "22 Cards 🂠<br><br>🥇 Excelent: - 23 Tries  🥈 Normal: - 35 Tries  🥉 Insufficient: 36 + Tries"
    },
      
      {
      img: "../geo12.jpg",
      title: "Capitals of Mexico #2 ",
      size: "Flip and Discover the Capitals of Mexico.",
      link: "index_7e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
      {
      img: "../geo13.jpg",
      title: "Capitals of Mexico #3 ",
      size: "Flip and Discover the Capitals of Mexico.",
      link: "index_8e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
    {
      img: "../geo20.jpg",
      title: "Natural Wonders of the World 🗻",
      size: "Flip and Discover the Natural Wonders of the World.",
      link: "index_10e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: -20 Tries 🥈 Normal: -30 Tries 🥉 Insufficient: 31 + Tries"
    },
      {
      img: "../geo21.jpg",
      title: "Biomes and Climate 🌳",
      size: "Flip and Discover the Biomes and Climate.",
      link: "index_9e.html",
        info: "16 Cards 🂠<br><br>🥇 Excelent: -14 Tries 🥈 Normal: -21 Tries 🥉 Insufficient: 22 + Tries"
    },
      
  ],
   hollywood2: [
    {
      img: "../ana1.jpg",
      title: "Planets of the Solar System 🪐",
      size: "Flip and Discover the Planets of the Solar System.",
      link: "index_11e.html",
        info: "16 Cards 🂠<br><br>🥇 Excelent: -14 Tries  🥈 Normal: -21 Tries 🥉 Insufficient: 22 + Tries"
    },
    
    {
      img: "../anat3.jpg",
      title: " Quimical Elements ⚛️",
      size: "Flip and Discover the Chemical Elements.",
      link: "index_13e.html",
        info: "22 Cards 🂠<br><br>🥇 Excelent: - 23 Tries  🥈 Normal: - 35 Tries  🥉 Insufficient: 36 + Tries"
    },
      {
      img: "../ana4.jpg",
      title: "Organs of the Human Body",
      size: "Flip and Discover the Organs of the Human Body.",
      link: "index_12e.html",
        info: "18 Cards 🂠<br><br>🥇 Excelent: -17 Tries 🥈 Normal: -25 Tries 🥉 Insufficient: 26 + Tries"
    },
      {
      img: "../ana2.jpg",
      title: "Animal Kingdom 🐾",
      size: "Flip and Discover the Animal Kingdom.",
      link: "index_14e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
      {
      img: "../ana5.jpg",
      title: "Physical Quantities 📏",
      size: "Flip and Discover the Physical Quantities.",
      link: "index_15e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
       {
      img: "../anat6.jpg",
      title: " Geometric Figures 3D 📐",
      size: "Flip and Discover the Geometric Figures 3D.",
      link: "index_16e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
    {
      img: "../ana7.jpg",
      title: " Wonders of the Universe 🌌",
      size: "Flip and Discover the Wonders of the Universe.",
      link: "index_17e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
  ],

  sports2: [
    {
      img: "../hum1.jpg",
      title: "Universal History",
      size: "Flip and Discover the Universal History.",
      link: "index_21e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
     {
      img: "../hum4.jpg",
      title: "History of Mexico",
      size: "Flip and Discover the History of Mexico.",
      link: "index_22e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
      {
      img: "../hum3.jpg",
      title: " Tecnological Advances ⚙️",
      size: "Flip and Discover the Tecnological Advances.",
      link: "index_23e.html",
        info: "16 Cards 🂠<br><br>🥇 Excelent: -14 Tries 🥈 Normal: -21 Tries 🥉 Insufficient: 22 + Tries"
    },
     {
      img: "../hum2.jpg",
      title: " Historical Monuments  🏛",
      size: "Flip and Discover the Historical Monuments.",
      link: "index_24e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
	{
      img: "../hum5.jpg",
      title: "Fine Arts 🎨",
      size: "Flip and Discover the Fine Arts.",
      link: "index_25e.html",
        info: "16 Cards 🂠<br><br>🥇 Excelent: -14 Tries-🥈 Normal: -21 Tries 🥉 Insufficient: 22 + Tries"
    },
	{
      img: "../hum6.jpg",
      title: "Traditional Costumes 👗",
      size: "Flip and Discover the Traditional Costumes.",
      link: "index_26e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
      {
      img: "../hum7.jpg",
      title: " Musical Instruments 🎷",
      size: "Flip and Discover the Musical Instruments.",
      link: "index_27e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
    {
      img: "../hum8.jpg",
      title: "Dishes of the World 🍽",
      size: "Flip and Discover the Dishes of the World.",
      link: "index_28e.html",
        info: "20 Cards 🂠<br><br>🥇 Excelent: - 20 Tries  🥈 Normal: - 30 Tries  🥉 Insufficient: 31 + Tries"
    },
  ],
};

//Render Thumbnails
const thumbnailsContainer = document.getElementById("thumbnails");
const ACTIVE_PLAYER_KEY = "campanitaActivePlayer";
const PLAYER_IDS = ["1", "2", "3"];

function getActivePlayer() {
  try {
    const player = localStorage.getItem(ACTIVE_PLAYER_KEY);
    return PLAYER_IDS.includes(player) ? player : "1";
  } catch (e) {
    return "1";
  }
}

function getPlayerProgressKey(key, player = getActivePlayer()) {
  return player === "1" ? key : `${key}:player-${player}`;
}

function updatePlayerButtons() {
  const activePlayer = getActivePlayer();
  document.querySelectorAll(".player-btn").forEach(button => {
    const isSelected = button.dataset.player === activePlayer;
    button.setAttribute("aria-pressed", String(isSelected));
  });
}

function getProgress() {
  try {
    const key = getPlayerProgressKey("campanitaProgress");
    return JSON.parse(localStorage.getItem(key)) || {};
  }
  catch (e) { return {}; }
}

function getGameProgress(progress, gameId) {
  return progress[gameId];
}

function renderThumbnails(list) {
  thumbnailsContainer.innerHTML = "";
  const progress = getProgress();

  list.forEach((art) => {
    const wrap = document.createElement("span");
    wrap.className = "thumb-wrap";

    const thumb = document.createElement("img");
    thumb.src = art.img;
    thumb.className = "thumbnail";

    thumb.addEventListener("click", () => {
      document.querySelectorAll(".thumbnail").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
      loadArtwork(art);
    });

    wrap.appendChild(thumb);

    const best = getGameProgress(progress, art.link);
    if (best) {
      const badge = document.createElement("span");
      badge.className = "medal-badge";
      badge.textContent = best.medal;
      badge.title = `Mejor resultado: ${best.tries} intentos`;
      wrap.appendChild(badge);
    }

    thumbnailsContainer.appendChild(wrap);
  });
}

//Load Category
function loadCategory(category) {
  const list = artworks[category];

  renderThumbnails(list);

  if (list.length > 0) {
    loadArtwork(list[0]);

    // Highlight first thumbnail
    setTimeout(() => {
      const firstThumb = document.querySelector(".thumbnail");
      if (firstThumb) firstThumb.classList.add("active");
    }, 0);
  }
}

updatePlayerButtons();

document.querySelectorAll(".player-btn").forEach(button => {
  button.addEventListener("click", () => {
    const selectedPlayer = button.dataset.player;
    if (!PLAYER_IDS.includes(selectedPlayer)) return;

    if (selectedPlayer === getActivePlayer()) return;

    try {
      localStorage.setItem(ACTIVE_PLAYER_KEY, selectedPlayer);
    } catch (e) {
      console.error("Could not save the selected player.", e);
      return;
    }

    updatePlayerButtons();
    const selectedCategory = document.querySelector('input[name="category"]:checked');
    if (selectedCategory) loadCategory(selectedCategory.value);
  });
});

const radios = document.querySelectorAll('input[name="category"]');

radios.forEach(radio => {
  radio.addEventListener("change", () => {
    loadCategory(radio.value);
  });
});


//FLIP
function setupCardFlip() {
  const card = document.getElementById("card1");

  let startX = 0;

  card.addEventListener("touchstart", e => {
    startX = e.touches[0].clientX;
  });

  card.addEventListener("touchend", e => {
    let endX = e.changedTouches[0].clientX;

    if (Math.abs(startX - endX) > 50) {
      card.classList.toggle("flip1");
    }
  });

  card.addEventListener("click", () => {
    card.classList.toggle("flip1");
  });
}
//WELCOME
const welcomeScreen = document.getElementById("welcomeScreen");

welcomeScreen.addEventListener("click", () => {
  try { sessionStorage.setItem("welcomeSeen", "1"); } catch (e) {}
  welcomeScreen.classList.add("fade-out");
  setTimeout(() => { welcomeScreen.style.display = "none"; }, 900);
});

function goBack() {
  window.location.href = "english/index_e.html";
}
function goBack2() {
  window.location.href = "../index.html";
}

// Check if Service Workers are supported
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("./service-worker.js")
      .then((registration) => {
        console.log("Service Worker registered with scope:", registration.scope);
      })
      .catch((error) => {
        console.error("Service Worker registration failed:", error);
      });
  });
}
