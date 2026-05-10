const songs = [

  {
    title: "Bairan",
    artist: "Banjaare",
    src: "songs/Bairan.mp3",
    cover: "images/Bairan.jpeg",
    
  },

  {
    title: "Pal Pal",
    artist: "Affan Khan",
    src: "songs/Pal Pal.mp3",
    cover: "images/Pal Pal.jpg"
  },

  {
    title: "Breathless",
    artist: "Shankar Mahadevan",
    src: "songs/Breathless.mp3",
    cover: "images/breathless.jpeg"
  },

  {
    title: "Gata Only",
    artist: "FloyyMenor and Cris MJ",
    src: "songs/Gata Only.mp3",
    cover: "images/gata only.jpg"
  },

  {
    title: "Hayat Şaşırtır!",
    artist: "Aydilge",
    src: "songs/Hayat Sasirtir!.mp3",
    cover: "images/Hayat.jpg"
  },

  {
    title: "Hua Main x Finding Her",
    artist: "Shubhadip Dey",
    src: "songs/Hua Main x Finding Her.mp3",
    cover: "images/hua main x finding her.jpg"
  },

  {
    title: "Jo Tum Mere Ho",
    artist: "Anuv Jain",
    src: "songs/Jo Tum Mere Ho.mp3",
    cover: "images/jo tum mere ho.jpg"
  },

  {
    title: "Mann Mera",
    artist: "Gajendra Verma",
    src: "songs/Mann Mera.mp3",
    cover: "images/mann mera.jpeg"
  },

  {
    title: "That's My Life",
    artist: "Gracie Abrams",
    src: "songs/Thats my life.mp3",
    cover: "images/thats my life.jpg"
  }

];

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const Duration = document.getElementById("Duration");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");

const progress = document.getElementById("progress");
const volume = document.getElementById("volume");

const playlist = document.getElementById("playlist");

let songIndex = 0;
let isPlaying = false;

/* LOAD SONG */

function loadSong(song){

  title.innerText = song.title;
  artist.innerText = song.artist;
  cover.src = song.cover;

  audio.src = song.src;

}

loadSong(songs[songIndex]);


function playSong(){

  audio.play();

  isPlaying = true;

  playBtn.innerText = "⏸";

}


function pauseSong(){

  audio.pause();

  isPlaying = false;

  playBtn.innerText = "▶";

}


playBtn.addEventListener("click", ()=>{

  if(isPlaying){
    pauseSong();
  }

  else{
    playSong();
  }

});


nextBtn.addEventListener("click", ()=>{

  songIndex++;

  if(songIndex > songs.length - 1){
    songIndex = 0;
  }

  loadSong(songs[songIndex]);

  playSong();

});


prevBtn.addEventListener("click", ()=>{

  songIndex--;

  if(songIndex < 0){
    songIndex = songs.length - 1;
  }

  loadSong(songs[songIndex]);

  playSong();

});


audio.addEventListener("timeupdate", () => {

  const currentTime = audio.currentTime;
  const duration = audio.duration;


  progress.value = (currentTime / duration) * 100;

  progress.style.setProperty(
  "--progress",
  (currentTime / duration) * 100 + "%"
    );


  let currentMinutes = Math.floor(currentTime / 60);

  let currentSeconds = Math.floor(currentTime % 60);

  if(currentSeconds < 10){
    currentSeconds = "0" + currentSeconds;
  }

  document.getElementById("current").innerText =
  `${currentMinutes}:${currentSeconds}`;


  let durationMinutes = Math.floor(duration / 60);

  let durationSeconds = Math.floor(duration % 60);

  if(durationSeconds < 10){
    durationSeconds = "0" + durationSeconds;
  }

  document.getElementById("duration").innerText =
  `${durationMinutes}:${durationSeconds}`;

});


progress.addEventListener("input", ()=>{

  audio.currentTime =
  (progress.value / 100) * audio.duration;

});


volume.addEventListener("input", ()=>{

  audio.volume = volume.value;

});


songs.forEach((song, index)=>{

  const div = document.createElement("div");

  div.classList.add("song");

  div.innerHTML = `

    <img src="${song.cover}">

    <div class="song-info">

      <h3>${song.title}</h3>

      <p>${song.artist}</p>

    </div>

  `;

  div.addEventListener("click", ()=>{

    songIndex = index;

    loadSong(song);

    playSong();

  });

  playlist.appendChild(div);

});

function togglePlaylist() {
  document.getElementById("playlist").classList.toggle("active");
}


audio.addEventListener("ended", ()=>{

  nextBtn.click();

});

