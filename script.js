console.log("Spotify Clone Loaded");

let songIndex = 0;
let audioElement = new Audio("1.mp3.mp3");

let masterPlay = document.getElementById("masterPlay");
let myProgressBar = document.getElementById("myProgressBar");
let gif = document.getElementById("gif");
let masterSongName = document.getElementById("masterSongName");

let songItems = Array.from(document.getElementsByClassName("songItem"));

let songs = [
    {songName: "Deva Deva", filePath: "1.mp3.mp3", coverPath: "cover 1.jpg"},
    {songName: "Teri Chahat Mein", filePath: "2.mp3.mp3", coverPath: "cover 2.jpg"},
    {songName: "Let Me Love You", filePath: "3.mp3.mp3", coverPath: "cover 3.jpg"},
    {songName: "Drunk N High", filePath: "4.mp3.mp3", coverPath: "cover 4.jpg"},
    {songName: "Dil Ki Baat", filePath: "5.mp3.mp3", coverPath: "cover 5.jpg"},
];

// Load song data
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Play / Pause
masterPlay.addEventListener("click", () => {
    if (audioElement.paused) {
        audioElement.play();
        masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.replace("fa-circle-pause", "fa-circle-play");
        gif.style.opacity = 0;
    }
});

// Update progress bar
audioElement.addEventListener("timeupdate", () => {
    if (!isNaN(audioElement.duration)) {
        let progress = (audioElement.currentTime / audioElement.duration) * 100;
        myProgressBar.value = progress;
    }
});

// Seek
myProgressBar.addEventListener("change", () => {
    audioElement.currentTime = (myProgressBar.value * audioElement.duration) / 100;
});

// Reset all play icons
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName("songItemPlay")).forEach(el => {
        el.classList.replace("fa-circle-pause", "fa-circle-play");
    });
};

// Individual song play
Array.from(document.getElementsByClassName("songItemPlay")).forEach(element => {
    element.addEventListener("click", (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.replace("fa-circle-play", "fa-circle-pause");

        audioElement.src = songs[songIndex].filePath;
        masterSongName.innerText = songs[songIndex].songName;
        audioElement.currentTime = 0;
        audioElement.play();

        masterPlay.classList.replace("fa-circle-play", "fa-circle-pause");
        gif.style.opacity = 1;
    });
});

// Next
document.getElementById("next").addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});

// Previous
document.getElementById("previous").addEventListener("click", () => {
    songIndex = songIndex <= 0 ? 0 : songIndex - 1;
    audioElement.src = songs[songIndex].filePath;
    masterSongName.innerText = songs[songIndex].songName;
    audioElement.currentTime = 0;
    audioElement.play();
});
