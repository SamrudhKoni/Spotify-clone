console.log("Welcome to Spotify");

let songIndex = 0;
let audioElement = new Audio('test2.mp3');
let masterPlay = document.getElementById('masterPlay');
let progressbar = document.getElementById('progressbar');

let songs = [
    {songName: "Tauba Tauba", filePath: "test.mp3", coverPath: "cover.jpg"},
    {songName: "Dhundala", filePath: "test2.mp3", coverPath: "cover.jpg"},
    {songName: "Tout Donner", filePath: "test3.mp3", coverPath: "cover.jpg"},
    {songName: "Let me love you", filePath: "test4.mp3", coverPath: "cover.jpg"},
    {songName: "Let me love you", filePath: "test5.mp3", coverPath: "cover.jpg"},
    {songName: "Let me love you", filePath: "test6.mp3", coverPath: "cover.jpg"},
    {songName: "Let me love you", filePath: "test7.mp3", coverPath: "cover.jpg"},
    {songName: "Let me love you", filePath: "test8.mp3", coverPath: "cover.jpg"}
];

// Get all song item play buttons
let songItems = Array.from(document.getElementsByClassName('songItem'));
let bottomGif = document.getElementById('bottomGif');

songItems.forEach((element, i) => {
    let playBtn = element.querySelector('.play-button');
    let rowGif = element.querySelector('.gif');

    playBtn.addEventListener('click', () => {
        if (audioElement.src.includes(songs[i].filePath)) {
            // Same song already selected
            if (audioElement.paused) {
                audioElement.play();
                playBtn.classList.remove('fa-play');
                playBtn.classList.add('fa-pause');
                masterPlay.classList.remove('fa-play');
                masterPlay.classList.add('fa-pause');
                rowGif.style.opacity = 1;
                bottomGif.style.opacity = 1;
            } else {
                audioElement.pause();
                playBtn.classList.remove('fa-pause');
                playBtn.classList.add('fa-play');
                masterPlay.classList.remove('fa-pause');
                masterPlay.classList.add('fa-play');
                rowGif.style.opacity = 0;
                bottomGif.style.opacity = 0;
            }
        } else {
            // New song selected
            audioElement.src = songs[i].filePath;
            audioElement.currentTime = 0;   // reset playback
            progressbar.value = 0;          // reset progress bar immediately
            audioElement.play();

            // Reset all buttons + gifs
            document.querySelectorAll('.play-button').forEach(btn => {
                btn.classList.remove('fa-pause');
                btn.classList.add('fa-play');
            });
            document.querySelectorAll('.songItem .gif').forEach(g => g.style.opacity = 0);

            // Set current row + bottom gif
            playBtn.classList.remove('fa-play');
            playBtn.classList.add('fa-pause');
            rowGif.style.opacity = 1;
            bottomGif.style.opacity = 1;

            // Sync master play + bottom info
            masterPlay.classList.remove('fa-play');
            masterPlay.classList.add('fa-pause');
            document.querySelector('.songname').innerText = songs[i].songName;
        }
    });
});
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause');
        bottomGif.style.opacity = 1;

        // Highlight the correct row button + gif
        document.querySelectorAll('.play-button').forEach(btn => {
            btn.classList.remove('fa-pause');
            btn.classList.add('fa-play');
        });
        document.querySelectorAll('.songItem .gif').forEach(g => g.style.opacity = 0);

        let currentRow = songItems[songIndex];
        currentRow.querySelector('.play-button').classList.remove('fa-play');
        currentRow.querySelector('.play-button').classList.add('fa-pause');
        currentRow.querySelector('.gif').style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
        bottomGif.style.opacity = 0;

        // Reset row gif + button
        let currentRow = songItems[songIndex];
        currentRow.querySelector('.play-button').classList.remove('fa-pause');
        currentRow.querySelector('.play-button').classList.add('fa-play');
        currentRow.querySelector('.gif').style.opacity = 0;
    }
});
let forwardBtn = document.querySelector('.forward-button');
let backwardBtn = document.querySelector('.backward-button');

forwardBtn.addEventListener('click', () => {
    songIndex = (songIndex + 1) % songs.length; // cycle forward
    playSong(songIndex);
});

backwardBtn.addEventListener('click', () => {
    songIndex = (songIndex - 1 + songs.length) % songs.length; // cycle backward
    playSong(songIndex);
});

// Helper function to play a song by index
function playSong(i) {
    audioElement.src = songs[i].filePath;
    audioElement.currentTime = 0;
    progressbar.value = 0;
    audioElement.play();

    // Reset all buttons + gifs
    document.querySelectorAll('.play-button').forEach(btn => {
        btn.classList.remove('fa-pause');
        btn.classList.add('fa-play');
    });
    document.querySelectorAll('.songItem .gif').forEach(g => g.style.opacity = 0);

    // Set current row + bottom gif
    let currentRow = songItems[i];
    currentRow.querySelector('.play-button').classList.remove('fa-play');
    currentRow.querySelector('.play-button').classList.add('fa-pause');
    currentRow.querySelector('.gif').style.opacity = 1;
    bottomGif.style.opacity = 1;

    // Sync master play + bottom info
    masterPlay.classList.remove('fa-play');
    masterPlay.classList.add('fa-pause');
    document.querySelector('.songname').innerText = songs[i].songName;
}

// Progress bar update
audioElement.addEventListener('timeupdate', () => {
    if (audioElement.duration) {
        let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
        progressbar.value = progress;
    }
});

// Seek bar change
progressbar.addEventListener('change', () => {
    audioElement.currentTime = progressbar.value * audioElement.duration / 100;
});
// Master play/pause button
