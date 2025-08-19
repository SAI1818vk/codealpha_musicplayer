// DOM Elements
const cover = document.getElementById('cover');
const title = document.getElementById('title');
const artist = document.getElementById('artist');
const audio = document.createElement('audio'); // hidden audio element
const progressContainer = document.getElementById('progress-container');
const progress = document.getElementById('progress');
const currentTimeEl = document.getElementById('current-time');
const durationEl = document.getElementById('duration');
const prevBtn = document.getElementById('prev');
const playBtn = document.getElementById('play');
const nextBtn = document.getElementById('next');
const volumeSlider = document.getElementById('volume');
const playlistEl = document.getElementById('playlist');
const albumFrame = document.querySelector('.album-frame');

// Song List
const songs = [
    {
        title: 'POWERHOUSE',
        artist: 'Aniruth',
        src: 'music/song1.mp3',
        cover: 'images/song1.jpg'
    },
    {
        title: 'NERUPPU DA',
        artist: 'Sana',
        src: 'music/song2.mp3',
        cover: 'images/song2.jpg'
    },
    {
        title: 'HEERIYE',
        artist: 'Arjit Singh',
        src: 'music/song3.mp3',
        cover: 'images/song3.jpg'
    },
    {
        title: 'CHIKITU',
        artist: 'Anirudh ',
        src: 'music/song4.mp3',
        cover: 'images/song4.jpg'
    }
];

let songIndex = 0;
let isPlaying = false;

// Load Song
function loadSong(song) {
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    cover.src = song.cover;
    updatePlaylistHighlight();
}

// Play Song
function playSong() {
    isPlaying = true;
    audio.play();
    playBtn.innerHTML = '<i class="fas fa-pause"></i>';
    albumFrame.classList.add('playing');
}

// Pause Song
function pauseSong() {
    isPlaying = false;
    audio.pause();
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    albumFrame.classList.remove('playing');
}

// Toggle Play/Pause
playBtn.addEventListener('click', () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

// Previous Song
prevBtn.addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
});

// Next Song
nextBtn.addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length;
    loadSong(songs[songIndex]);
    playSong();
});

// Update Progress Bar
audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        const progressPercent = (audio.currentTime / audio.duration) * 100;
        progress.style.width = `${progressPercent}%`;

        // Format time
        const currentMinutes = Math.floor(audio.currentTime / 60);
        const currentSeconds = Math.floor(audio.currentTime % 60).toString().padStart(2, '0');
        const durationMinutes = Math.floor(audio.duration / 60);
        const durationSeconds = Math.floor(audio.duration % 60).toString().padStart(2, '0');

        currentTimeEl.textContent = `${currentMinutes}:${currentSeconds}`;
        durationEl.textContent = `${durationMinutes}:${durationSeconds}`;
    }
});

// Seek in song
progressContainer.addEventListener('click', (e) => {
    const width = progressContainer.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX / width) * duration;
});

// Auto Next
audio.addEventListener('ended', () => {
    nextBtn.click();
});

// Volume Control
volumeSlider.addEventListener('input', () => {
    audio.volume = volumeSlider.value;
});

// Create Playlist
function createPlaylist() {
    playlistEl.innerHTML = '';
    songs.forEach((song, index) => {
        const li = document.createElement('li');
        li.textContent = `${song.title} - ${song.artist}`;
        li.addEventListener('click', () => {
            songIndex = index;
            loadSong(songs[songIndex]);
            playSong();
        });
        playlistEl.appendChild(li);
    });
}

// Highlight Active Song
function updatePlaylistHighlight() {
    const allItems = playlistEl.querySelectorAll('li');
    allItems.forEach((item, index) => {
        item.classList.toggle('active', index === songIndex);
    });
}

// Init
createPlaylist();
loadSong(songs[songIndex]);
// Initial Volume
audio.volume = volumeSlider.value;  