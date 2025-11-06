let hr = 0, min = 0, sec = 0, ms = 0;
let timer = false;

const hrElem  = document.getElementById('hr');
const minElem = document.getElementById('min');
const secElem = document.getElementById('sec');
const msElem  = document.getElementById('ms');

document.getElementById('start').addEventListener('click', () => {
    if (!timer) {
        timer = true;
        stopwatch();
    }
});

document.getElementById('stop').addEventListener('click', () => {
    timer = false;
});

document.getElementById('reset').addEventListener('click', () => {
    timer = false;
    hr = min = sec = ms = 0;
    hrElem.innerHTML  = "00";
    minElem.innerHTML = "00";
    secElem.innerHTML = "00";
    msElem.innerHTML  = "00";
});

function stopwatch() {
    if (!timer) return;
    ms += 10;
    if (ms >= 1000) {
        ms = 0;
        sec++;
    }
    if (sec >= 60) {
        sec = 0;
        min++;
    }
    if (min >= 60) {
        min = 0;
        hr++;
    }

    let hrString  = hr  < 10 ? "0"+hr  : hr;
    let minString = min < 10 ? "0"+min : min;
    let secString = sec < 10 ? "0"+sec : sec;
    let msString  = (ms < 10 ? "00"+ms :
                     ms < 100 ? "0"+ms : ms);

    hrElem.innerHTML  = hrString;
    minElem.innerHTML = minString;
    secElem.innerHTML = secString;
    msElem.innerHTML  = msString;

    setTimeout(stopwatch, 10);  // repeat every 10ms
}
