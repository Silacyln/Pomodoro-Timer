const strbtn=document.getElementById("startbtn");
const stopbtn=document.getElementById("stopbtn");
const resetbtn=document.getElementById("resetbtn");
const timerbtn=document.getElementById("timer");

let interval;
let timeleft=1500;

function updateTimer(){
    let minutes=Math.floor(timeleft / 60);
    let seconds=timeleft % 60;
    let formatted=`${minutes.toString().padStart(2,"0")}:${seconds.toString().padStart(2,"0")}`;
    timerbtn.innerHTML=formatted;
}
function startTimer() {
  interval = setInterval(() => {timeleft--;
    updateTimer();
    if (timeleft === 0) {
      clearInterval(interval);
      alert("Time's up!");
      timeleft = 1500;
      updateTimer();
    }
  }, 1000);
}
function stopTimer() {
  clearInterval(interval);
}
function resetTimer() {
  clearInterval(interval);
  timeleft = 1500;
  updateTimer();
}

strbtn.addEventListener("click", startTimer);
stopbtn.addEventListener("click", stopTimer);
resetbtn.addEventListener("click", resetTimer);