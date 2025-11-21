let mode = "stopwatch";
let ms = 0;
let interval = null;

const display = document.getElementById("display");
const laps = document.getElementById("laps");
const progress = document.getElementById("progress");
const alarm = document.getElementById("alarm");
const beep = document.getElementById("beep");

document.body.classList.toggle(
  "light",
  localStorage.getItem("theme") === "light"
);

document.getElementById("themeToggle").onclick = () => {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
};

document.getElementById("stopwatchTab").onclick = () => switchMode("stopwatch");
document.getElementById("timerTab").onclick = () => switchMode("timer");

function switchMode(newMode) {
  mode = newMode;
  clearInterval(interval);
  ms = 0;
  updateDisplay();
  laps.innerHTML = "";

  document.getElementById("timerInput").style.display =
    mode === "timer" ? "block" : "none";

  document
    .getElementById("stopwatchTab")
    .classList.toggle("active", mode === "stopwatch");
  document
    .getElementById("timerTab")
    .classList.toggle("active", mode === "timer");
}

// Format HH:MM:SS.mmm
function format(ms) {
  let total = ms;

  let h = Math.floor(total / 3600000);
  total %= 3600000;

  let m = Math.floor(total / 60000);
  total %= 60000;

  let s = Math.floor(total / 1000);
  let milli = total % 1000;

  return (
    String(h).padStart(2, "0") +
    ":" +
    String(m).padStart(2, "0") +
    ":" +
    String(s).padStart(2, "0") +
    "." +
    String(milli).padStart(3, "0")
  );
}

function updateDisplay() {
  display.textContent = format(ms);
  progress.style.strokeDashoffset = 753 - (ms % 753);
}

document.getElementById("start").onclick = () => {
  clearInterval(interval);

  interval = setInterval(() => {
    if (mode === "stopwatch") {
      ms += 10;
    } else {
      ms -= 10;
      if (ms <= 0) {
        ms = 0;
        clearInterval(interval);
        alarm.play();
        navigator.vibrate?.(300);
      }
    }
    updateDisplay();
  }, 10);

  navigator.vibrate?.(50);
};

document.getElementById("pause").onclick = () => {
  clearInterval(interval);
  navigator.vibrate?.(30);
};

document.getElementById("reset").onclick = () => {
  ms = 0;
  clearInterval(interval);
  updateDisplay();
  laps.innerHTML = "";
  navigator.vibrate?.(30);
};

document.getElementById("lap").onclick = () => {
  if (mode !== "stopwatch") return;

  const lapTime = document.createElement("div");
  lapTime.textContent = format(ms);
  laps.prepend(lapTime);
  beep.play();
  navigator.vibrate?.(20);
};

document.getElementById("setTimer").onclick = () => {
  let min = parseInt(document.getElementById("min").value || 0);
  let sec = parseInt(document.getElementById("sec").value || 0);
  let milli = parseInt(document.getElementById("ms").value || 0);

  ms = min * 60000 + sec * 1000 + milli;
  updateDisplay();
  navigator.vibrate?.(20);
};
