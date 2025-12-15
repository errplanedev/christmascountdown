const now = new Date();

// months are 0-based. december = 11. javascript moment
if (now.getMonth() !== 11) {
  document.body.innerText = "wait until december!";
  throw new Error("too early bro");
}

const day = document.getElementById("day");
const hour = document.getElementById("hour");
const minute = document.getElementById("minute");
const second = document.getElementById("second");

function updateCountdown() {
  const now = new Date();

  // target: december 25 of current year
  const target = new Date(now.getFullYear(), 11, 25, 0, 0, 0);

  const diff = target - now;

  if (diff <= 0) {
    day.innerText = 0;
    hour.innerText = 0;
    minute.innerText = 0;
    second.innerText = 0;
    return;
  }

  const totalSeconds = Math.floor(diff / 1000);

  const daysLeft = Math.floor(totalSeconds / 86400);
  const hoursLeft = Math.floor((totalSeconds % 86400) / 3600);
  const minutesLeft = Math.floor((totalSeconds % 3600) / 60);
  const secondsLeft = totalSeconds % 60;

  day.innerText = daysLeft;
  hour.innerText = hoursLeft;
  minute.innerText = minutesLeft;
  second.innerText = secondsLeft;
}

updateCountdown();
setInterval(updateCountdown, 1000);
