const user_input = document.getElementById("i1");
const button = document.getElementById("b1");
const day_feed = document.getElementById("day-feed");
const night_feed = document.getElementById("night-feed");

const NIGHT = 22;
const DAY = 6;


function feeding(){
    const day_freq = Number(document.getElementById("pocet").value) || 0;
    const night_freq = Number(document.getElementById("pocet2").value) || 0;

    const [hStr, mStr] = (user_input.value || "00:00").split(':');
    let h = parseInt(hStr, 10) || 0;
    let m = parseInt(mStr, 10) || 0;

    const dayTimes = [];
    const nightTimes = [];

    const format = (hour, min) => `${String(hour % 24).padStart(2,'0')}:${String(min).padStart(2,'0')}`;
    const isDay = (hour) => hour >= DAY && hour < NIGHT;
    const isNight = (hour) => hour >= NIGHT || hour < DAY;

    const addTime = (hours, minutes, freq) => {
        const totalMinutes = minutes + freq * 60;
        const newHours = (hours + Math.floor(totalMinutes / 60)) % 24;
        const newMinutes = Math.floor(totalMinutes % 60);
        return [newHours, newMinutes];
    };

    let safety = 0;
    let reachedEnd = false;

    while (!reachedEnd && safety < 1000) {
        if (isDay(h)) {
            dayTimes.push(format(h, m));
            [h, m] = addTime(h, m, day_freq);
            if (h >= NIGHT) {
                while (isNight(h) && safety < 1000) {
                    nightTimes.push(format(h, m));
                    [h, m] = addTime(h, m, night_freq);
                    safety++;
                    if (h >= DAY && h < NIGHT) {
                        reachedEnd = true;
                        break;
                    }
                }
            }
        } else if (isNight(h)) {
            nightTimes.push(format(h, m));
            [h, m] = addTime(h, m, night_freq);
            if (h >= DAY && h < NIGHT) {
                while (isDay(h) && safety < 1000) {
                    dayTimes.push(format(h, m));
                    [h, m] = addTime(h, m, day_freq);
                    safety++;
                    if (h >= NIGHT) {
                        reachedEnd = true;
                        break;
                    }
                }
            }
        }
        safety++;
    }

    day_feed.innerHTML = `Denní Krmení:<br>${dayTimes.join('<br>') || '—'}`;
    night_feed.innerHTML = `Noční Krmení:<br>${nightTimes.join('<br>') || '—'}`;
}