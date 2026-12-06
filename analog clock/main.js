function updateClock() {
    const now = new Date();
    const hours = (now.getHours()%12)* 30 +
        now.getMinutes()*0.5;
    const minutes = now.getMinutes()*6;
    const seconds = now.getSeconds()*6;

    document.getElementById('hourHand').style.transform = `rotate(${hours}deg)`;
    document.getElementById('minuteHand').style.transform = `rotate(${minutes}deg)`;
    document.getElementById('secondHand').style.transform = `rotate(${seconds}deg)`;
}

updateClock();
setInterval(updateClock, 1000);