/*
setTimeout -> Executa uma vez
setInterval -> Executa infinitas ve
clearInterval -> Vai pausar o setInterval
*/

const minutesEl = document.querySelector("#minutes")
const secondsEl = document.querySelector("#seconds")
const millisecondsEl = document.querySelector("#milliseconds")
const startButton = document.querySelector("#startButton")
const stopButton = document.querySelector("#stopButton")
const resetButton = document.querySelector("#resetButton")

let minutes = 0;
let seconds = 0;
let milliseconds = 0;
let


let number = 0 let
let cron
let h2 = document.querySelector("#timeNumber")

function start() {
    cron = setInterval (function() {
        number++
        h2.innerHTML = number
    }, 1000)
}

function stop() {
    clearInterval(cron)
}