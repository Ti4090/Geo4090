// Wide global pool of road-level locations. A shuffled deck prevents repeated
// countries and nearby points from dominating consecutive rounds.
const navigableStreetViewLocations = [
  // Rural, highway and landscape points for more varied visual rounds.
  { lat: 46.8182, lng: 8.2275, country: "CH", kind: "rural" },
  { lat: 45.8901, lng: 6.3180, country: "FR", kind: "rural" },
  { lat: 44.6970, lng: 6.0550, country: "FR", kind: "rural" },
  { lat: 42.6042, lng: -1.9570, country: "ES", kind: "rural" },
  { lat: 39.4800, lng: -3.2200, country: "ES", kind: "rural" },
  { lat: 52.4860, lng: -1.8900, country: "GB", kind: "rural" },
  { lat: 54.5970, lng: -5.9300, country: "GB", kind: "rural" },
  { lat: 51.4400, lng: 7.0300, country: "DE", kind: "rural" },
  { lat: 48.5400, lng: 11.6800, country: "DE", kind: "rural" },
  { lat: 45.1900, lng: 11.3100, country: "IT", kind: "rural" },
  { lat: 43.7700, lng: 11.2500, country: "IT", kind: "rural" },
  { lat: 43.6090, lng: 1.3910, country: "FR", kind: "rural" },
  { lat: 47.7000, lng: 13.3500, country: "AT", kind: "rural" },
  { lat: 49.9000, lng: 15.4000, country: "CZ", kind: "rural" },
  { lat: 52.1800, lng: 19.3200, country: "PL", kind: "rural" },
  { lat: 46.6300, lng: 24.5700, country: "RO", kind: "rural" },
  { lat: 42.6700, lng: 23.2900, country: "BG", kind: "rural" },
  { lat: 39.9200, lng: 32.8500, country: "TR", kind: "rural" },
  { lat: 40.7300, lng: -8.6600, country: "PT", kind: "rural" },
  { lat: 37.3900, lng: -5.9900, country: "ES", kind: "rural" },
  { lat: 36.1400, lng: -86.6800, country: "US", kind: "rural" },
  { lat: 39.1000, lng: -94.5800, country: "US", kind: "rural" },
  { lat: 40.7100, lng: -74.4000, country: "US", kind: "rural" },
  { lat: 34.7300, lng: -92.3300, country: "US", kind: "rural" },
  { lat: 45.4200, lng: -75.7000, country: "CA", kind: "rural" },
  { lat: 53.9330, lng: -116.5800, country: "CA", kind: "rural" },
  { lat: 20.6000, lng: -100.3900, country: "MX", kind: "rural" },
  { lat: -25.4300, lng: -49.2700, country: "BR", kind: "rural" },
  { lat: -34.9200, lng: -57.9500, country: "AR", kind: "rural" },
  { lat: -33.5900, lng: -70.5800, country: "CL", kind: "rural" },
  { lat: -31.4200, lng: -64.1900, country: "AR", kind: "rural" },
  { lat: -1.8300, lng: -78.1800, country: "EC", kind: "rural" },
  { lat: 5.0700, lng: -75.5200, country: "CO", kind: "rural" },
  { lat: 10.4500, lng: -84.6500, country: "CR", kind: "rural" },
  { lat: 36.2048, lng: 138.2529, country: "JP", kind: "rural" },
  { lat: 35.8500, lng: 137.9500, country: "JP", kind: "rural" },
  { lat: 36.6513, lng: 127.4890, country: "KR", kind: "rural" },
  { lat: 24.1500, lng: 120.6700, country: "TW", kind: "rural" },
  { lat: 14.5800, lng: 120.9800, country: "PH", kind: "rural" },
  { lat: -7.7956, lng: 110.3695, country: "ID", kind: "rural" },
  { lat: 15.8700, lng: 100.9925, country: "TH", kind: "rural" },
  { lat: 21.2200, lng: 105.8000, country: "VN", kind: "rural" },
  { lat: 22.7800, lng: 78.7100, country: "IN", kind: "rural" },
  { lat: -33.8600, lng: 151.1000, country: "AU", kind: "rural" },
  { lat: -37.8400, lng: 144.9400, country: "AU", kind: "rural" },
  { lat: -36.8900, lng: 174.7100, country: "NZ", kind: "rural" },
  { lat: -33.5500, lng: 18.4600, country: "ZA", kind: "rural" },
  { lat: -1.9400, lng: 30.0600, country: "RW", kind: "rural" },
  { lat: -29.6000, lng: 28.0000, country: "LS", kind: "rural" },
  { lat: 31.2000, lng: 29.9200, country: "EG", kind: "rural" },
  { lat: 31.0500, lng: -7.1300, country: "MA", kind: "rural" },
  { lat: 40.7550, lng: -73.9865, country: "US" },
  { lat: 34.0522, lng: -118.2437, country: "US" },
  { lat: 41.8781, lng: -87.6298, country: "US" },
  { lat: 29.7604, lng: -95.3698, country: "US" },
  { lat: 47.6062, lng: -122.3321, country: "US" },
  { lat: 39.7392, lng: -104.9903, country: "US" },
  { lat: 37.7749, lng: -122.4194, country: "US" },
  { lat: 33.7488, lng: -84.3880, country: "US" },
  { lat: 43.6532, lng: -79.3832, country: "CA" },
  { lat: 45.5017, lng: -73.5673, country: "CA" },
  { lat: 49.2827, lng: -123.1207, country: "CA" },
  { lat: 51.0447, lng: -114.0719, country: "CA" },
  { lat: 19.4326, lng: -99.1332, country: "MX" },
  { lat: 20.6760, lng: -103.3475, country: "MX" },
  { lat: 21.1619, lng: -86.8515, country: "MX" },

  { lat: 48.8566, lng: 2.3522, country: "FR" },
  { lat: 45.7640, lng: 4.8357, country: "FR" },
  { lat: 43.2965, lng: 5.3698, country: "FR" },
  { lat: 44.8378, lng: -0.5792, country: "FR" },
  { lat: 51.5074, lng: -0.1278, country: "GB" },
  { lat: 53.4808, lng: -2.2426, country: "GB" },
  { lat: 55.9533, lng: -3.1883, country: "GB" },
  { lat: 52.5200, lng: 13.4050, country: "DE" },
  { lat: 48.1351, lng: 11.5820, country: "DE" },
  { lat: 50.1109, lng: 8.6821, country: "DE" },
  { lat: 41.9028, lng: 12.4964, country: "IT" },
  { lat: 45.4642, lng: 9.1900, country: "IT" },
  { lat: 40.4168, lng: -3.7038, country: "ES" },
  { lat: 41.3874, lng: 2.1686, country: "ES" },
  { lat: 38.7223, lng: -9.1393, country: "PT" },
  { lat: 52.3676, lng: 4.9041, country: "NL" },
  { lat: 50.8503, lng: 4.3517, country: "BE" },
  { lat: 47.3769, lng: 8.5417, country: "CH" },
  { lat: 48.2082, lng: 16.3738, country: "AT" },
  { lat: 50.0755, lng: 14.4378, country: "CZ" },
  { lat: 52.2297, lng: 21.0122, country: "PL" },
  { lat: 47.4979, lng: 19.0402, country: "HU" },
  { lat: 59.3293, lng: 18.0686, country: "SE" },
  { lat: 55.6761, lng: 12.5683, country: "DK" },
  { lat: 60.1699, lng: 24.9384, country: "FI" },
  { lat: 59.9139, lng: 10.7522, country: "NO" },
  { lat: 41.0082, lng: 28.9784, country: "TR" },
  { lat: 37.9838, lng: 23.7275, country: "GR" },

  { lat: -23.5505, lng: -46.6333, country: "BR" },
  { lat: -22.9068, lng: -43.1729, country: "BR" },
  { lat: -15.7939, lng: -47.8828, country: "BR" },
  { lat: -34.6037, lng: -58.3816, country: "AR" },
  { lat: -33.4489, lng: -70.6693, country: "CL" },
  { lat: -12.0464, lng: -77.0428, country: "PE" },
  { lat: -0.1807, lng: -78.4678, country: "EC" },
  { lat: 4.7110, lng: -74.0721, country: "CO" },
  { lat: 9.9281, lng: -84.0907, country: "CR" },
  { lat: 18.4861, lng: -69.9312, country: "DO" },

  { lat: 35.6762, lng: 139.6503, country: "JP" },
  { lat: 34.6937, lng: 135.5023, country: "JP" },
  { lat: 43.0618, lng: 141.3545, country: "JP" },
  { lat: 37.5665, lng: 126.9780, country: "KR" },
  { lat: 35.1796, lng: 129.0756, country: "KR" },
  { lat: 25.0330, lng: 121.5654, country: "TW" },
  { lat: 22.3193, lng: 114.1694, country: "HK" },
  { lat: 1.3521, lng: 103.8198, country: "SG" },
  { lat: 3.1390, lng: 101.6869, country: "MY" },
  { lat: 13.7563, lng: 100.5018, country: "TH" },
  { lat: 21.0278, lng: 105.8342, country: "VN" },
  { lat: 14.5995, lng: 120.9842, country: "PH" },
  { lat: -6.2088, lng: 106.8456, country: "ID" },
  { lat: 28.6139, lng: 77.2090, country: "IN" },
  { lat: 19.0760, lng: 72.8777, country: "IN" },
  { lat: 12.9716, lng: 77.5946, country: "IN" },
  { lat: 13.0827, lng: 80.2707, country: "IN" },
  { lat: 31.5204, lng: 74.3587, country: "PK" },
  { lat: 23.8103, lng: 90.4125, country: "BD" },

  { lat: 25.2048, lng: 55.2708, country: "AE" },
  { lat: 24.7136, lng: 46.6753, country: "SA" },
  { lat: 31.7683, lng: 35.2137, country: "IL" },
  { lat: 31.9539, lng: 35.9106, country: "JO" },
  { lat: 33.8938, lng: 35.5018, country: "LB" },
  { lat: 33.3152, lng: 44.3661, country: "IQ" },
  { lat: 35.6892, lng: 51.3890, country: "IR" },

  { lat: -33.8688, lng: 151.2093, country: "AU" },
  { lat: -37.8136, lng: 144.9631, country: "AU" },
  { lat: -27.4698, lng: 153.0251, country: "AU" },
  { lat: -31.9505, lng: 115.8605, country: "AU" },
  { lat: -34.9285, lng: 138.6007, country: "AU" },
  { lat: -36.8485, lng: 174.7633, country: "NZ" },
  { lat: -41.2866, lng: 174.7756, country: "NZ" },

  { lat: -33.9249, lng: 18.4241, country: "ZA" },
  { lat: -26.2041, lng: 28.0473, country: "ZA" },
  { lat: -29.8587, lng: 31.0218, country: "ZA" },
  { lat: 30.0444, lng: 31.2357, country: "EG" },
  { lat: 33.5731, lng: -7.5898, country: "MA" },
  { lat: -1.2921, lng: 36.8219, country: "KE" },
  { lat: 6.5244, lng: 3.3792, country: "NG" },
  { lat: 5.6037, lng: -0.1870, country: "GH" }
];

let locationDeck = [];
const recentLocationKeys = [];
let streetViewUnavailableRetries = 0;

const globalStreetViewRegions = [
  { name: "US West", lat: [32, 49], lng: [-124, -104], kind: "rural" },
  { name: "US Central", lat: [31, 48], lng: [-104, -84], kind: "rural" },
  { name: "US East", lat: [25, 47], lng: [-84, -70], kind: "city" },
  { name: "Canada West", lat: [49, 58], lng: [-123, -114], kind: "rural" },
  { name: "Canada East", lat: [43, 51], lng: [-79, -61], kind: "rural" },
  { name: "Alaska", lat: [55, 70], lng: [-155, -130], kind: "rural" },
  { name: "Mexico", lat: [16, 31], lng: [-115, -87], kind: "rural" },
  { name: "Central America", lat: [7, 18], lng: [-92, -77], kind: "rural" },
  { name: "Caribbean", lat: [18, 23], lng: [-82, -68], kind: "city" },
  { name: "Brazil South", lat: [-34, -15], lng: [-58, -38], kind: "rural" },
  { name: "Brazil North", lat: [-15, 5], lng: [-73, -34], kind: "rural" },
  { name: "Argentina Chile", lat: [-54, -22], lng: [-73, -53], kind: "rural" },
  { name: "Peru Ecuador", lat: [-18, 1], lng: [-81, -68], kind: "rural" },
  { name: "Colombia Venezuela", lat: [0, 12], lng: [-75, -60], kind: "rural" },
  { name: "UK Ireland", lat: [50, 58], lng: [-10, 2], kind: "rural" },
  { name: "France", lat: [43, 51], lng: [-5, 8], kind: "rural" },
  { name: "Iberia", lat: [36, 44], lng: [-9, 3], kind: "rural" },
  { name: "Benelux Germany", lat: [47, 55], lng: [2, 15], kind: "rural" },
  { name: "Alps", lat: [45, 48], lng: [5, 16], kind: "rural" },
  { name: "Italy Balkans", lat: [36, 46], lng: [12, 29], kind: "rural" },
  { name: "Central Europe", lat: [48, 55], lng: [12, 25], kind: "rural" },
  { name: "Scandinavia", lat: [55, 71], lng: [4, 31], kind: "rural" },
  { name: "Baltics", lat: [53, 59], lng: [20, 30], kind: "rural" },
  { name: "Eastern Europe", lat: [44, 55], lng: [22, 40], kind: "rural" },
  { name: "Greece Turkey", lat: [35, 43], lng: [19, 44], kind: "rural" },
  { name: "North Africa", lat: [27, 37], lng: [-17, 32], kind: "rural" },
  { name: "West Africa", lat: [4, 18], lng: [-16, 15], kind: "rural" },
  { name: "East Africa", lat: [-12, 16], lng: [29, 51], kind: "rural" },
  { name: "Southern Africa", lat: [-35, -17], lng: [10, 33], kind: "rural" },
  { name: "Caucasus", lat: [39, 44], lng: [39, 51], kind: "rural" },
  { name: "Middle East", lat: [12, 35], lng: [35, 60], kind: "rural" },
  { name: "Central Asia", lat: [35, 54], lng: [60, 88], kind: "rural" },
  { name: "India", lat: [8, 33], lng: [68, 89], kind: "rural" },
  { name: "Sri Lanka Nepal", lat: [5, 30], lng: [77, 89], kind: "rural" },
  { name: "Bangladesh Myanmar", lat: [10, 27], lng: [88, 101], kind: "rural" },
  { name: "Thailand Indochina", lat: [8, 23], lng: [100, 109], kind: "rural" },
  { name: "Malaysia Indonesia", lat: [-8, 8], lng: [95, 141], kind: "rural" },
  { name: "Philippines", lat: [5, 20], lng: [120, 126], kind: "rural" },
  { name: "China East", lat: [20, 45], lng: [104, 122], kind: "rural" },
  { name: "China West", lat: [30, 50], lng: [75, 104], kind: "rural" },
  { name: "Japan Korea", lat: [31, 43], lng: [127, 145], kind: "rural" },
  { name: "Taiwan Hong Kong", lat: [21, 26], lng: [114, 122], kind: "city" },
  { name: "Australia East", lat: [-38, -25], lng: [143, 154], kind: "rural" },
  { name: "Australia West", lat: [-35, -20], lng: [114, 130], kind: "rural" },
  { name: "Australia Central", lat: [-29, -20], lng: [130, 143], kind: "rural" },
  { name: "New Zealand", lat: [-47, -34], lng: [166, 178], kind: "rural" }
];

function shuffleLocationDeck() {
  locationDeck = [...navigableStreetViewLocations];
  for (let index = locationDeck.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [locationDeck[index], locationDeck[swapIndex]] =
      [locationDeck[swapIndex], locationDeck[index]];
  }
}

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
let filmstripsInitialized = false;
let galleryThumbnailsInitialized = false;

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
  streetViewErrorMask: document.querySelector("#streetViewErrorMask"),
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
  // Combine the verified seed deck with a much larger set of worldwide land
  // regions. Seeds keep navigation reliable; regional sampling provides variety.
  if (Math.random() < 0.88) {
    const region = globalStreetViewRegions[
      Math.floor(Math.random() * globalStreetViewRegions.length)
    ];
    const lat = region.lat[0] + Math.random() * (region.lat[1] - region.lat[0]);
    const lng = region.lng[0] + Math.random() * (region.lng[1] - region.lng[0]);
    const location = { lat, lng, kind: region.kind };
    const key = `${lat.toFixed(3)},${lng.toFixed(3)}`;
    if (!recentLocationKeys.includes(key)) {
      recentLocationKeys.push(key);
      if (recentLocationKeys.length > 18) recentLocationKeys.shift();
      return location;
    }
  }

  if (locationDeck.length === 0) shuffleLocationDeck();

  const preferRural = Math.random() < 0.58;
  let area = null;
  let areaIndex = -1;
  const preferredKind = preferRural ? "rural" : "city";
  for (let index = 0; index < locationDeck.length; index += 1) {
    const candidate = locationDeck[index];
    const key = `${candidate.lat.toFixed(3)},${candidate.lng.toFixed(3)}`;
    if (!recentLocationKeys.includes(key) &&
      ((preferredKind === "rural" && candidate.kind === "rural") ||
       (preferredKind === "city" && candidate.kind !== "rural"))) {
      area = candidate;
      areaIndex = index;
      break;
    }
  }
  if (!area) {
    shuffleLocationDeck();
    area = locationDeck[0];
    areaIndex = 0;
  }
  locationDeck.splice(areaIndex, 1);
  recentLocationKeys.push(`${area.lat.toFixed(3)},${area.lng.toFixed(3)}`);
  if (recentLocationKeys.length > 12) recentLocationKeys.shift();

  const angle = Math.random() * Math.PI * 2;
  const radius = Math.sqrt(Math.random()) * 0.0008;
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

async function reverseGeocodeLocation(location) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 5000);
  try {
    const params = new URLSearchParams({
      lat: location.lat.toFixed(5),
      lon: location.lng.toFixed(5),
      format: "jsonv2",
      zoom: "10",
      addressdetails: "1",
      "accept-language": "tr"
    });
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`, {
      signal: controller.signal,
      headers: { "Accept-Language": "tr" }
    });
    if (!response.ok) throw new Error(`Reverse geocode failed: ${response.status}`);
    const data = await response.json();
    const address = data.address || {};
    const city = address.city ||
      address.town ||
      address.village ||
      address.municipality ||
      address.county ||
      address.state ||
      "";
    const country = address.country || "";
    return [city, country].filter(Boolean).join(", ");
  } catch (error) {
    if (error.name !== "AbortError") {
      console.warn("Gerçek konum adı alınamadı:", error);
    }
    return "";
  } finally {
    window.clearTimeout(timeout);
  }
}

function setGuessPanelCollapsed(collapsed) {
  elements.guessPanel.classList.toggle("collapsed", collapsed);
  elements.collapseMap.textContent = collapsed ? "+" : "−";
  elements.collapseMap.setAttribute("aria-label", collapsed ? "Haritayı aç" : "Haritayı küçült");
}

async function probeStreetViewAvailability(streetViewUrl) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 6500);
  try {
    const response = await fetch(streetViewUrl, {
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "no-referrer"
    });
    if (!response.ok) return;
    const html = await response.text();
    const unavailable = /No Street View (available|imagery)|Street View could not be found|Sokak Görünümü bulunamadı/i.test(html);
    if (unavailable && streetViewUnavailableRetries < 4) {
      streetViewUnavailableRetries += 1;
      elements.streetViewErrorMask.classList.add("active");
      window.setTimeout(loadRound, 350);
    } else if (!unavailable) {
      streetViewUnavailableRetries = 0;
    }
  } catch (error) {
    // Cross-origin restrictions do not expose the embedded page. The mask
    // and fallback locations still keep the on-screen error hidden.
  } finally {
    window.clearTimeout(timeout);
  }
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

  const streetViewUrl =
    `https://www.google.com/maps?q=&layer=c&cbll=${currentLocation.lat},${currentLocation.lng}` +
    `&cbp=11,${Math.floor(Math.random() * 360)},0,0,0&output=svembed`;

  elements.streetViewErrorMask.classList.add("active");
  elements.streetView.src = streetViewUrl;
  probeStreetViewAvailability(streetViewUrl);

  window.setTimeout(() => elements.viewLoading.classList.add("hidden"), 900);
  window.setTimeout(() => elements.streetViewErrorMask.classList.remove("active"), 5200);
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
  if (!galleryThumbnailsInitialized) {
    initializeGalleryThumbnails();
    galleryThumbnailsInitialized = true;
  }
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
  if (!filmstripsInitialized) {
    const filmstripRecords = galleryAssets.map((asset, recordIndex) => ({
      asset,
      index: recordIndex
    }));
    initializeFilmstrip(
      elements.topbarSlideshow,
      filmstripRecords.filter((_, recordIndex) => recordIndex % 2 === 0)
    );
    initializeFilmstrip(
      elements.sideFilmstrip,
      filmstripRecords.filter((_, recordIndex) => recordIndex % 2 === 1),
      true
    );
    filmstripsInitialized = true;
  }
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
  elements.realCoords.textContent = "Konum adı bulunuyor...";
  elements.resultPanel.hidden = false;
  setGuessPanelCollapsed(false);
  reverseGeocodeLocation(real).then(label => {
    if (currentLocation === real) {
      elements.realCoords.textContent = label || "Ülke bilgisi alınamadı";
    }
  });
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
  if (!elements.galleryScreen.hidden && event.key === "ArrowLeft") {
    event.preventDefault();
    showGalleryItem(galleryIndex - 1);
  } else if (!elements.galleryScreen.hidden && event.key === "ArrowRight") {
    event.preventDefault();
    showGalleryItem(galleryIndex + 1);
  } else if (!elements.galleryScreen.hidden && event.key === "Escape") {
    returnFromGallery();
  } else if (!elements.gameScreen.hidden && elements.galleryScreen.hidden &&
    event.key.toLowerCase() === "n" && !elements.resultPanel.hidden) {
    loadRound();
  } else if (!elements.gameScreen.hidden && elements.galleryScreen.hidden &&
    event.key === "Enter" && selected && elements.resultPanel.hidden) {
    elements.guessButton.click();
  }
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    window.clearTimeout(galleryTimer);
    elements.galleryVideo.pause();
  } else if (!elements.galleryScreen.hidden && galleryPlaying) {
    if (galleryAssets[galleryIndex].type === "video") {
      elements.galleryVideo.play().catch(() => {});
    }
    scheduleGalleryAdvance();
  }
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("Service worker kaydedilemedi:", error);
    });
  });
}
