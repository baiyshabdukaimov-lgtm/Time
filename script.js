document.addEventListener('DOMContentLoaded', () => {
    let timer = null;
    let startTime = 0;
    let elapsedTime = 0;
    let running = false;

    const display = document.getElementById('display');
    const startBtn = document.getElementById('startBtn');
    const stopBtn = document.getElementById('stopBtn');
    const resetBtn = document.getElementById('resetBtn');

    function updateTime() {
        const now = Date.now();
        const diff = elapsedTime + (now - startTime);

        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        const deciseconds = Math.floor((diff % 1000) / 100);

        const m = minutes.toString().padStart(2, '0');
        const s = seconds.toString().padStart(2, '0');

        display.textContent = `${m}:${s}:${deciseconds};`
    }

    startBtn.onclick = function() {
        if (!running) {
            startTime = Date.now();
            timer = setInterval(updateTime, 100);
            running = true;
            startBtn.style.backgroundColor = "#cccccc"; 
            startBtn.disabled = true;
        }
    };

    stopBtn.onclick = function() {
        if (running) {
            clearInterval(timer);
            elapsedTime += Date.now() - startTime;
            running = false;
            startBtn.disabled = false;
            startBtn.style.backgroundColor = "#0000ff"; 
        }
    };

    resetBtn.onclick = function() {
        clearInterval(timer);
        running = false;
        startTime = 0;
        elapsedTime = 0;
        display.textContent = "00:00:0";
        startBtn.disabled = false;
        startBtn.style.backgroundColor = "#0000ff";
    };
}); 