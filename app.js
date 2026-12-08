// Seed road panoramas with confirmed outgoing Street View navigation links.
const navigableStreetViewLocations = [
  { lat: 40.7550, lng: -73.9865 },
  { lat: 48.8698, lng: 2.3078 },
  { lat: 43.6709, lng: -79.3860 },
  { lat: -23.5631, lng: -46.6546 },
  { lat: 35.6595, lng: 139.7005 },
  { lat: -22.9711, lng: -43.1822 },
  { lat: 25.7828, lng: -80.1301 },
  { lat: 55.7601, lng: 37.6057 },
  { lat: 50.0865, lng: 14.4114 },
  { lat: 41.010052, lng: 28.969986 },
  { lat: 40.420519, lng: -3.699690 },
  { lat: -33.920027, lng: 18.420387 },
  { lat: 22.3027, lng: 114.1772 },
  { lat: 37.4981, lng: 127.0276 },
  { lat: -33.8731, lng: 151.2062 },
  { lat: 18.9440, lng: 72.8230 }
];

const photoAssets = [
  ...Array.from({ length: 20 }, (_, index) => ({
    type: "image",
    src: `assets/slideshow/slide-${String(index + 2).padStart(2, "0")}.jpeg`,
    thumbnail: `assets/gallery/thumb-${String(index + 1).padStart(3, "0")}.jpeg`
  })),
  ...Array.from({ length: 87 }, (_, index) => ({
    type: "image",
    src: `assets/gallery/photo-${String(index + 21).padStart(3, "0")}.jpeg`,
    thumbnail: `assets/gallery/thumb-${String(index + 21).padStart(3, "0")}.jpeg`
  }))
];
const videoAssets = [
  { type: "video", src: "assets/slideshow/slide-01.mp4" },
  ...Array.from({ length: 3 }, (_, index) => ({
    type: "video",
    src: `assets/gallery/video-${String(index + 1).padStart(2, "0")}.mp4`
  }))
];
const galleryAssets = [...photoAssets, ...videoAssets];

let selected = null;
let currentLocation = null;
let guessMarker = null;
let answerMarker = null;
let answerLine = null;
let gameStarted = false;
let galleryIndex = 0;
let galleryPlaying = false;
let galleryTimer = null;
let galleryReturnScreen = "menu";

const elements = {
  startScreen: document.querySelector("#startScreen"),
  gameScreen: document.querySelector("#gameScreen"),
  galleryScreen: document.querySelector("#galleryScreen"),
  startGameButton: document.querySelector("#startGameButton"),
  openGalleryButton: document.querySelector("#openGalleryButton"),
  gameMenuButton: document.querySelector("#gameMenuButton"),
  sideGalleryButton: document.querySelector("#sideGalleryButton"),
  topbarSlideshow: document.querySelector("#topbarSlideshow"),
  sideFilmstrip: document.querySelector("#sideFilmstripWindow"),
  streetView: document.querySelector("#streetView"),
  viewLoading: document.querySelector("#viewLoading"),
  worldMap: document.querySelector("#worldMap"),
  guessButton: document.querySelector("#guessButton"),
  guessPanel: document.querySelector("#guessPanel"),
  collapseMap: document.querySelector("#collapseMap"),
  resultPanel: document.querySelector("#resultPanel"),
  distanceText: document.querySelector("#distanceText"),
  realCoords: document.querySelector("#realCoords"),
  nextButton: document.querySelector("#nextButton"),
  galleryBackButton: document.querySelector("#galleryBackButton"),
  galleryPlayButton: document.querySelector("#galleryPlayButton"),
  galleryPreviousButton: document.querySelector("#galleryPreviousButton"),
  galleryNextButton: document.querySelector("#galleryNextButton"),
  galleryCounter: document.querySelector("#galleryCounter"),
  galleryCaption: document.querySelector("#galleryCaption"),
  galleryImage: document.querySelector("#galleryImage"),
  galleryVideo: document.querySelector("#galleryVideo"),
  galleryThumbnails: document.querySelector("#galleryThumbnails")
};

function createFilmstripItem(record) {
  const item = document.createElement("button");
  item.className = "filmstrip-item";
  item.type = "button";
  item.setAttribute("aria-label", `${record.asset.type === "video" ? "Video" : "Fotoğraf"} ${record.index + 1}`);
  item.addEventListener("click", () => openGallery(record.index, "game"));

  if (record.asset.type === "video") {
    const video = document.createElement("video");
    video.src = record.asset.src;
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    video.preload = "none";
    video.addEventListener("error", () => {
      console.error("Şerit videosu yüklenemedi:", record.asset.src);
    }, { once: true });
    item.append(video);
  } else {
    const image = document.createElement("img");
    image.src = record.asset.thumbnail;
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    image.draggable = false;
    image.addEventListener("error", () => {
      console.error("Şerit görseli yüklenemedi:", record.asset.thumbnail);
    }, { once: true });
    item.append(image);
  }

  return item;
}

function initializeFilmstrip(container, records, vertical = false) {
  const track = document.createElement("div");
  track.className = vertical ? "filmstrip-track side-filmstrip-track" : "filmstrip-track";
  track.setAttribute("role", "list");

  for (let copy = 0; copy < 2; copy += 1) {
    records.forEach(record => track.append(createFilmstripItem(record)));
  }

  container.append(track);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        const video = entry.target;
        if (entry.isIntersecting) {
          video.play().catch(error => {
            if (error.name !== "AbortError") {
              console.warn("Şerit videosu otomatik oynatılamadı:", error);
            }
          });
        } else {
          video.pause();
        }
      });
    }, { root: container, threshold: 0.1 });
    track.querySelectorAll("video").forEach(video => observer.observe(video));
  } else {
    track.querySelectorAll("video").forEach(video => {
      video.play().catch(error => {
        if (error.name !== "AbortError") console.warn("Şerit videosu otomatik oynatılamadı:", error);
      });
    });
  }
}

function initializeGalleryThumbnails() {
  galleryAssets.forEach((asset, index) => {
    const button = document.createElement("button");
    button.className = "gallery-thumbnail";
    button.type = "button";
    button.dataset.index = String(index);
    button.setAttribute("aria-label", `${asset.type === "video" ? "Video" : "Fotoğraf"} ${index + 1}`);
    button.addEventListener("click", () => showGalleryItem(index));

    if (asset.type === "video") {
      const videoLabel = document.createElement("span");
      videoLabel.className = "video-thumbnail";
      videoLabel.textContent = "▶";
      button.append(videoLabel);
    } else {
      const image = document.createElement("img");
      image.src = asset.thumbnail;
      image.alt = "";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", () => {
        console.error("Galeri küçük resmi yüklenemedi:", asset.thumbnail);
      }, { once: true });
      image.addEventListener("load", () => {
        const aspectRatio = image.naturalWidth / image.naturalHeight;
        const width = Math.max(44, Math.min(136, Math.round(76 * aspectRatio)));
        button.style.width = `${width}px`;
      }, { once: true });
      button.append(image);
    }

    elements.galleryThumbnails.append(button);
  });
}

const map = L.map(elements.worldMap, {
  minZoom: 2,
  maxZoom: 18,
  worldCopyJump: true,
  zoomControl: true,
  touchZoom: true,
  dragging: true,
  scrollWheelZoom: true,
  doubleClickZoom: true
}).setView([20, 0], 2);

const tileLayer = L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

tileLayer.on("tileerror", () => {
  if (elements.worldMap.querySelector(".map-error")) return;
  const error = document.createElement("div");
  error.className = "map-error";
  error.textContent = "Harita döşemeleri yüklenemedi. İnternet bağlantınızı kontrol edin.";
  elements.worldMap.append(error);
});

function randomStreetViewLocation() {
  const area = navigableStreetViewLocations[
    Math.floor(Math.random() * navigableStreetViewLocations.length)
  ];
  const angle = Math.random() * Math.PI * 2;
  const radius = Math.sqrt(Math.random()) * 0.00001;
  const lat = area.lat + Math.sin(angle) * radius;
  const lng = area.lng + Math.cos(angle) * radius / Math.cos(area.lat * Math.PI / 180);
  return { lat, lng };
}

function markerIcon(className) {
  return L.divIcon({
    className,
    html: "<span></span>",
    iconSize: [20, 20],
    iconAnchor: [10, 18]
  });
}

function clearResultMarkers() {
  [guessMarker, answerMarker, answerLine].forEach(layer => {
    if (layer) map.removeLayer(layer);
  });
  guessMarker = null;
  answerMarker = null;
  answerLine = null;
}

function haversineDistance(a, b) {
  const toRadians = degrees => degrees * Math.PI / 180;
  const earthRadiusKm = 6371;
  const latDiff = toRadians(b.lat - a.lat);
  const lngDiff = toRadians(b.lng - a.lng);
  const value =
    Math.sin(latDiff / 2) ** 2 +
    Math.cos(toRadians(a.lat)) * Math.cos(toRadians(b.lat)) *
    Math.sin(lngDiff / 2) ** 2;
  return earthRadiusKm * 2 * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function formatDistance(distanceKm) {
  if (distanceKm < 1) return `${Math.round(distanceKm * 1000)} m uzaklıkta`;
  return `${Math.round(distanceKm).toLocaleString("tr-TR")} km uzaklıkta`;
}

function formatCoords(location) {
  const lat = `${Math.abs(location.lat).toFixed(4)}°${location.lat >= 0 ? "K" : "G"}`;
  const lng = `${Math.abs(location.lng).toFixed(4)}°${location.lng >= 0 ? "D" : "B"}`;
  return `${lat}, ${lng}`;
}

function setGuessPanelCollapsed(collapsed) {
  elements.guessPanel.classList.toggle("collapsed", collapsed);
  elements.collapseMap.textContent = collapsed ? "+" : "−";
  elements.collapseMap.setAttribute("aria-label", collapsed ? "Haritayı aç" : "Haritayı küçült");
}

function loadRound() {
  selected = null;
  currentLocation = randomStreetViewLocation();
  clearResultMarkers();
  setGuessPanelCollapsed(true);
  elements.guessButton.disabled = true;
  elements.resultPanel.hidden = true;
  map.setView([20, 0], 2);
  elements.viewLoading.textContent = "Konum yükleniyor...";
  elements.viewLoading.classList.remove("hidden");

  elements.streetView.src =
    `https://www.google.com/maps?q=&layer=c&cbll=${currentLocation.lat},${currentLocation.lng}` +
    `&cbp=11,${Math.floor(Math.random() * 360)},0,0,0&output=svembed`;

  window.setTimeout(() => elements.viewLoading.classList.add("hidden"), 900);
}

function updateGalleryPlayButton() {
  elements.galleryPlayButton.textContent = galleryPlaying ? "❚❚ Duraklat" : "▶ Oynat";
  elements.galleryPlayButton.setAttribute("aria-pressed", String(galleryPlaying));
}

function scheduleGalleryAdvance() {
  window.clearTimeout(galleryTimer);
  if (!galleryPlaying) return;

  const asset = galleryAssets[galleryIndex];
  const wait = asset.type === "video" && Number.isFinite(elements.galleryVideo.duration)
    ? Math.max(4000, elements.galleryVideo.duration * 1000 + 500)
    : 5000;
  galleryTimer = window.setTimeout(() => showGalleryItem(galleryIndex + 1), wait);
}

function showGalleryItem(index) {
  window.clearTimeout(galleryTimer);
  galleryIndex = (index + galleryAssets.length) % galleryAssets.length;
  const asset = galleryAssets[galleryIndex];

  elements.galleryVideo.pause();
  elements.galleryVideo.hidden = asset.type !== "video";
  elements.galleryImage.hidden = asset.type === "video";
  elements.galleryImage.removeAttribute("src");
  elements.galleryVideo.onloadedmetadata = null;
  elements.galleryVideo.onended = null;

  if (asset.type === "video") {
    elements.galleryVideo.src = asset.src;
    elements.galleryVideo.currentTime = 0;
    elements.galleryVideo.muted = true;
    elements.galleryVideo.loop = false;
    elements.galleryVideo.onloadedmetadata = scheduleGalleryAdvance;
    elements.galleryVideo.onended = () => {
      if (galleryPlaying) showGalleryItem(galleryIndex + 1);
    };
    if (galleryPlaying) {
      elements.galleryVideo.play().catch(error => {
        if (error.name !== "AbortError") {
          console.warn("Galeri videosu oynatılamadı:", error);
        }
      });
    }
  } else {
    elements.galleryImage.src = asset.src;
  }

  const label = asset.type === "video" ? "Video" : "Fotoğraf";
  elements.galleryCounter.textContent = `${galleryIndex + 1} / ${galleryAssets.length}`;
  elements.galleryCaption.textContent = `${label} ${galleryIndex + 1}`;
  elements.galleryThumbnails.querySelector('[aria-current="true"]')?.removeAttribute("aria-current");
  const activeThumbnail = elements.galleryThumbnails.querySelector(`[data-index="${galleryIndex}"]`);
  activeThumbnail?.setAttribute("aria-current", "true");
  activeThumbnail?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });

  if (asset.type !== "video") scheduleGalleryAdvance();
}

function openGallery(index = 0, returnScreen = "menu") {
  galleryReturnScreen = returnScreen;
  elements.startScreen.hidden = true;
  elements.gameScreen.hidden = true;
  elements.galleryScreen.hidden = false;
  elements.galleryBackButton.textContent = returnScreen === "game" ? "← Oyuna dön" : "← Menüye dön";
  galleryPlaying = true;
  updateGalleryPlayButton();
  showGalleryItem(index);
}

function returnFromGallery() {
  window.clearTimeout(galleryTimer);
  galleryPlaying = false;
  elements.galleryVideo.pause();
  elements.galleryScreen.hidden = true;
  if (galleryReturnScreen === "game") {
    elements.gameScreen.hidden = false;
    window.requestAnimationFrame(() => map.invalidateSize());
  } else {
    elements.startScreen.hidden = false;
  }
}

function enterGame() {
  elements.startScreen.hidden = true;
  elements.galleryScreen.hidden = true;
  elements.gameScreen.hidden = false;
  setGuessPanelCollapsed(true);
  window.requestAnimationFrame(() => {
    map.invalidateSize();
    if (!gameStarted) {
      gameStarted = true;
      loadRound();
    }
  });
}

map.on("click", event => {
  if (!elements.resultPanel.hidden) return;
  selected = event.latlng;
  if (guessMarker) map.removeLayer(guessMarker);
  guessMarker = L.marker(selected, { icon: markerIcon("guess-marker") }).addTo(map);
  elements.guessButton.disabled = false;
});

elements.collapseMap.addEventListener("click", () => {
  setGuessPanelCollapsed(!elements.guessPanel.classList.contains("collapsed"));
});

elements.guessButton.addEventListener("click", () => {
  if (!selected || !elements.resultPanel.hidden) return;
  const real = currentLocation;
  const distance = haversineDistance(selected, real);
  elements.guessButton.disabled = true;

  answerMarker = L.marker([real.lat, real.lng], { icon: markerIcon("answer-marker") }).addTo(map);
  answerLine = L.polyline([selected, [real.lat, real.lng]], {
    color: "#334155",
    weight: 2,
    dashArray: "7 7"
  }).addTo(map);
  map.fitBounds(L.latLngBounds([selected, [real.lat, real.lng]]).pad(0.35), { maxZoom: 12 });

  elements.distanceText.textContent = formatDistance(distance);
  elements.realCoords.textContent = formatCoords(real);
  elements.resultPanel.hidden = false;
  setGuessPanelCollapsed(false);
});

elements.nextButton.addEventListener("click", loadRound);

elements.startGameButton.addEventListener("click", enterGame);
elements.openGalleryButton.addEventListener("click", () => openGallery());
elements.sideGalleryButton.addEventListener("click", () => openGallery(galleryIndex, "game"));
elements.gameMenuButton.addEventListener("click", () => {
  elements.gameScreen.hidden = true;
  elements.startScreen.hidden = false;
});
elements.galleryBackButton.addEventListener("click", returnFromGallery);
elements.galleryPreviousButton.addEventListener("click", () => showGalleryItem(galleryIndex - 1));
elements.galleryNextButton.addEventListener("click", () => showGalleryItem(galleryIndex + 1));
elements.galleryPlayButton.addEventListener("click", () => {
  galleryPlaying = !galleryPlaying;
  updateGalleryPlayButton();
  if (galleryPlaying) {
    if (galleryAssets[galleryIndex].type === "video") {
      elements.galleryVideo.play().catch(error => {
        if (error.name !== "AbortError") console.warn("Galeri videosu oynatılamadı:", error);
      });
    }
    scheduleGalleryAdvance();
  } else {
    window.clearTimeout(galleryTimer);
    elements.galleryVideo.pause();
  }
});

document.addEventListener("keydown", event => {
  if (elements.galleryScreen.hidden) return;
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    showGalleryItem(galleryIndex - 1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    showGalleryItem(galleryIndex + 1);
  } else if (event.key === "Escape") {
    returnFromGallery();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("Service worker kaydedilemedi:", error);
    });
  });
}

const filmstripRecords = galleryAssets.map((asset, index) => ({ asset, index }));
initializeFilmstrip(
  elements.topbarSlideshow,
  filmstripRecords.filter((_, index) => index % 2 === 0)
);
initializeFilmstrip(
  elements.sideFilmstrip,
  filmstripRecords.filter((_, index) => index % 2 === 1),
  true
);
initializeGalleryThumbnails();
