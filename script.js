/*
setTimeout -> Executa uma vez
setInterval -> Executa infinitas ve
clearInterval -> Vai pausar o setInterval
*/

const minutesEl = document.querySelector("#minutes");
const secondsEl = document.querySelector("#seconds");
const millisecondsEl = document.querySelector("#milliseconds");
const startButton = document.querySelector("#startButton");
const pauseButton = document.querySelector("#pauseButton");
const resetButton = document.querySelector("#resetButton");
const resumeButton = document.querySelector("#resumeButton")

let interval = null;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let paused = false;

startButton.addEventListener("click", startTime);
pauseButton.addEventListener("click", pauseTime);
resumeButton.addEventListener("click", resumeTime);
resetButton.addEventListener("click", resetTime);

function startTime(){
    if (interval !== null) return;

    interval = setInterval(() => {
        if (!paused) {
            milliseconds += 5;

            if (milliseconds === 1000) {
                seconds++;
                milliseconds = 0;
            }

            if (seconds === 60) {
                minutes++;
                seconds = 0;
            }

            minutesEl.textContent = formatTime(minutes);
            secondsEl.textContent = formatTime(seconds);
            millisecondsEl.textContent = formatMilliseconds(milliseconds);
        }
    }, 7.025);

}

function pauseTime() {
    paused = true
    startButton.style.display = "none";
    resumeButton.style.display = "inline-flex";
}

function resumeTime(){
    startButton.style.display = "inline-flex";
    resumeButton.style.display = "none";
    paused = false;
}

function resetTime(){
    if (interval !== null) {
        clearInterval(interval);
        interval = null;
    }
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    minutesEl.textContent = "00";
    secondsEl.textContent = "00";
    millisecondsEl.textContent = "000";

    resumeButton.style.display = "none";
    startButton.style.display = "inline-flex";
   
    paused = false; 
}

function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

function formatMilliseconds(time) {
    return time < 100 ? `${time}` .padStart(3, "0") : time;
}




















// let number = 0 let
// let cron
// let h2 = document.querySelector("#timeNumber")

//     function start() {
//         cron = setInterval (function() {
//             number++
//             h2.innerHTML = number
//         }, 1000)
//     }

//     function stop() {
//         clearInterval(cron)
//     }