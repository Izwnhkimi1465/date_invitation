// ===============================
// Romantic Website Music Controller
// ===============================


const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

let isPlaying = false;


// Default volume
music.volume = 0;


// ===============================
// Play Music Function
// ===============================

function playMusic() {

    music.play()
        .then(() => {

            isPlaying = true;

            fadeInMusic();

            musicBtn.innerHTML = `
                <i class="fa-solid fa-pause"></i>
            `;

            musicBtn.classList.add("playing");


        })
        .catch(error => {

            console.log("Music cannot play:", error);

        });

}



// ===============================
// Pause Music Function
// ===============================

function pauseMusic() {

    music.pause();

    isPlaying = false;


    musicBtn.innerHTML = `
        <i class="fa-solid fa-music"></i>
    `;


    musicBtn.classList.remove("playing");

}



// ===============================
// Volume Fade In Effect
// ===============================

function fadeInMusic(){

    let volume = 0;

    let fade = setInterval(() => {


        if(volume < 0.5){

            volume += 0.02;

            music.volume = volume;

        }

        else {

            clearInterval(fade);

        }


    },100);

}



// ===============================
// Music Button Click
// ===============================


musicBtn.addEventListener("click",()=>{


    if(isPlaying){

        pauseMusic();

    }

    else{

        playMusic();

    }


});



// ===============================
// Start Button Trigger
// ===============================
// Bila user tekan "Open My Surprise"
// muzik akan mula


const startBtn = document.getElementById("startBtn");


startBtn.addEventListener("click",()=>{


    if(!isPlaying){

        playMusic();

    }


});