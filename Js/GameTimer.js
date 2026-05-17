
let order = JSON.parse(localStorage.getItem("lastOrder"));

let remainingTime = order?.estimatedTime || 0; // minutes
remainingTime = remainingTime * 60; // convert to seconds

const timerEl = document.getElementById("time");

function formatTime(seconds) {
    let min = Math.floor(seconds / 60);
    let sec = seconds % 60;

    return `${String(min).padStart(2,'0')}:${String(sec).padStart(2,'0')}`;
}

function startTimer() {
    if (!order) {
        timerEl.innerText = "No Order Found";
        return;
    }

    timerEl.innerText = formatTime(remainingTime);

    let interval = setInterval(() => {

        remainingTime--;

        timerEl.innerText = formatTime(remainingTime);

        // finished
        if (remainingTime <= 0) {
            clearInterval(interval);
            timerEl.innerText = "00:00";

            setTimeout(() => {
                alert("Your Order is Ready! 🍔");
            }, 500);
        }

    }, 1000);
}

startTimer();


