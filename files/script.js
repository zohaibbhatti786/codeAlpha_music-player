const playlist = [
  {
    title: "Tum Hi Ho",
    artist: "Chachu arigit",
    album: "Aashiqui 2",
    genre: "bollywood",
    icon: "♬",
    dur: "5:09",
    src: "songs/ashqi2.mp3"
  },
  {
    title: "Pal Pal",
    artist: "Affan Khan",
    album: "Kal Ho Naa Ho",
    genre: "bollywood",
    icon: "♪",
    dur: "2:27",
    src: "songs/pal pal.mp3"
  },
  {
    title: "Zammana lage",
    artist: "Arigit singh",
    album: "Dil Se",
    genre: "bollywood",
    icon: "♫",
    dur: "3:15",
    src: "songs/zammana lage.mp3"
  },
  {
    title: "Teray hawalay kr dia",
    artist: "Daler Mehndi",
    album: "Chachu argit",
    genre: "bollywood",
    icon: "♬",
    dur: "5:30",
    src: "songs/hawalay.mp3"
  },

  {
    title: "i m so lonly",
    artist: "Celine Dion",
    album: "Titanic OST",
    genre: "hollywood",
    icon: "♩",
    dur: "3:11",
    src: "songs/1.mp3"
  },
  {
    title: "Eye of the Tiger",
    artist: "Survivor",
    album: "Rocky III OST",
    genre: "hollywood",
    icon: "♪",
    dur: "4:05",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3"
  },
  {
    title: "Shallow",
    artist: "Lady Gaga & Bradley Cooper",
    album: "A Star Is Born",
    genre: "hollywood",
    icon: "♫",
    dur: "3:36",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-7.mp3"
  },

  {
    title: "Love me like you do",
    artist: "Ed Sheeran",
    album: "Divide",
    genre: "english",
    icon: "♬",
    dur: "3:11",
    src: "songs/1.mp3"
  },
  {
    title: "Pain (Believer)",
    artist: "The Weeknd",
    album: "After Hours",
    genre: "english",
    icon: "♩",
    dur: "3:24",
    src: "songs/3.mp3"
  },
  {
    title: "New one",
    artist: "Adele",
    album: "21",
    genre: "english",
    icon: "♪",
    dur: "3:59",
    src: "songs/2.mp3"
  },
  {
    title: "I m so lonely",
    artist: "Bruno Mars",
    album: "Uptown Special",
    genre: "english",
    icon: "♫",
    dur: "4:09",
    src: "songs/4.mp3"
  },
  {
  }
];



let currentIndex = 0;
let isPlaying = false;
let isShuffle = false;
let isRepeat = false;
let currentFilter = "all";
let filteredList = [...playlist];



const audio = document.getElementById("audioPlayer");
const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const shuffleBtn = document.getElementById("shuffleBtn");
const repeatBtn = document.getElementById("repeatBtn");
const progressFill = document.getElementById("progressFill");
const progressThumb = document.getElementById("progressThumb");
const progressCont = document.getElementById("progressContainer");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const volumeFill = document.getElementById("volumeFill");
const volumeCont = document.getElementById("volumeContainer");
const trackListEl = document.getElementById("trackList");
const songTitle = document.getElementById("songTitle");
const songArtist = document.getElementById("songArtist");
const songAlbum = document.getElementById("songAlbum");
const vinyl = document.getElementById("vinyl");
const autoplayToggle = document.getElementById("autoplayToggle");
const playlistCount = document.getElementById("playlistCount");
const tabs = document.querySelectorAll(".tab");



function formatTime(sec) {
  if (isNaN(sec)) return "0:00";
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function getFilteredList() {
  return currentFilter === "all"
    ? playlist
    : playlist.filter(t => t.genre === currentFilter);
}



function loadTrack(index) {
  const track = filteredList[index];
  if (!track) return;

  audio.src = track.src;
  songTitle.textContent = track.title;
  songArtist.textContent = track.artist;
  songAlbum.textContent = `${track.album} · ${capitalize(track.genre)}`;


  progressFill.style.width = "0%";
  progressThumb.style.left = "0%";
  currentTimeEl.textContent = "0:00";
  totalTimeEl.textContent = track.dur || "0:00";


  updateActiveTrack();
}

function capitalize(s) { return s.charAt(0).toUpperCase() + s.slice(1); }



function playTrack() {
  audio.play().catch(() => { });
  isPlaying = true;
  playIcon.className = "fa-solid fa-pause";
  vinyl.classList.add("spinning");
  updateActiveTrack();
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playIcon.className = "fa-solid fa-play";
  vinyl.classList.remove("spinning");
  updateActiveTrack();
}

function togglePlay() {
  if (isPlaying) pauseTrack();
  else playTrack();
}



function nextTrack() {
  if (isShuffle) {
    let r;
    do { r = Math.floor(Math.random() * filteredList.length); } while (r === currentIndex && filteredList.length > 1);
    currentIndex = r;
  } else {
    currentIndex = (currentIndex + 1) % filteredList.length;
  }
  loadTrack(currentIndex);
  if (isPlaying) playTrack();
}

function prevTrack() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  currentIndex = (currentIndex - 1 + filteredList.length) % filteredList.length;
  loadTrack(currentIndex);
  if (isPlaying) playTrack();
}



audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = pct + "%";
  progressThumb.style.left = pct + "%";
  currentTimeEl.textContent = formatTime(audio.currentTime);
  totalTimeEl.textContent = formatTime(audio.duration);
});

progressCont.addEventListener("click", e => {
  const rect = progressCont.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.currentTime = pct * audio.duration;
});



audio.volume = 0.7;

volumeCont.addEventListener("click", e => {
  const rect = volumeCont.getBoundingClientRect();
  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
  audio.volume = pct;
  volumeFill.style.width = (pct * 100) + "%";
});



audio.addEventListener("ended", () => {
  if (isRepeat) {
    audio.currentTime = 0;
    playTrack();
  } else if (autoplayToggle.checked) {
    nextTrack();
  } else {
    isPlaying = false;
    playIcon.className = "fa-solid fa-play";
    vinyl.classList.remove("spinning");
    updateActiveTrack();
  }
});



shuffleBtn.addEventListener("click", () => {
  isShuffle = !isShuffle;
  shuffleBtn.classList.toggle("active", isShuffle);
});

repeatBtn.addEventListener("click", () => {
  isRepeat = !isRepeat;
  repeatBtn.classList.toggle("active", isRepeat);
});



function renderPlaylist() {
  filteredList = getFilteredList();
  playlistCount.textContent = `${filteredList.length} Tracks`;
  trackListEl.innerHTML = "";

  filteredList.forEach((track, i) => {
    const item = document.createElement("div");
    item.className = "track-item";
    item.dataset.index = i;

    const badgeClass = `badge-${track.genre}`;
    const badgeLabel = capitalize(track.genre);

    item.innerHTML = `
      <div class="eq-bars">
        <div class="eq-bar"></div>
        <div class="eq-bar"></div>
        <div class="eq-bar"></div>
      </div>
      <span class="track-num">${i + 1}</span>
      <div class="track-thumb">${track.icon}</div>
      <div class="track-meta">
        <div class="t-title">${track.title}</div>
        <div class="t-artist">${track.artist}</div>
      </div>
      <span class="track-badge ${badgeClass}">${badgeLabel}</span>
      <span class="track-dur">${track.dur}</span>
    `;

    item.addEventListener("click", () => {
      currentIndex = i;
      loadTrack(i);
      playTrack();
    });

    trackListEl.appendChild(item);
  });

  updateActiveTrack();
}



function updateActiveTrack() {
  document.querySelectorAll(".track-item").forEach((el, i) => {
    el.classList.remove("active", "playing");
    if (parseInt(el.dataset.index) === currentIndex) {
      el.classList.add("active");
      if (isPlaying) el.classList.add("playing");
      el.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });
}



tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentFilter = tab.dataset.filter;

    const wasActive = filteredList[currentIndex];
    renderPlaylist();


    const newIdx = filteredList.findIndex(t => t.title === (wasActive && wasActive.title));
    currentIndex = newIdx >= 0 ? newIdx : 0;
    if (filteredList.length > 0 && !isPlaying) loadTrack(currentIndex);
    updateActiveTrack();
  });
});



playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", prevTrack);



renderPlaylist();
loadTrack(0);
