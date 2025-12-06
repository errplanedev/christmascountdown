const load = new Date();
if (load.getMonth() != 12) {
  load.innerText = "Wait until December!";
}

const day = document.getElementById("day");
const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

function updateCountdown() {
  const now = new Date();
  const daysLeft = 25 - now.getDay();
  const hoursLeft = 24 - now.getHours();
  const minutesLeft = 60 - now.getMinutes();
  const secondsLeft = 60 - now.getSeconds();
  day.innerText = daysLeft;
  hour.innerText = hoursLeft;
  minute.innerText = minutesLeft;
  second.innerText = secondsLeft;
}

updateCountdown();
setInterval(updateCountdown, 1000);
