let count = 0;
let target = 33;

// Inisialisasi Suara menggunakan Web Audio API
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playSound(frequency = 440) {
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.type = "sine";
  oscillator.frequency.setValueAtTime(frequency, audioCtx.currentTime);
  gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.start();
  gainNode.gain.exponentialRampToValueAtTime(
    0.00001,
    audioCtx.currentTime + 0.1,
  );
  oscillator.stop(audioCtx.currentTime + 0.1);
}

function updateDhikr() {
  const choice = document.getElementById("dhikr-choice").value;
  document.querySelector(".dhikr-text").innerText = choice;
  playSound(600); // Suara saat ganti pilihan
}

function showInternalPopUp() {
  const msg = document.getElementById("internal-msg");
  msg.classList.add("show");
  setTimeout(() => msg.classList.remove("show"), 2000);
}

function increment() {
  count++;
  playSound(800); // Suara klik tinggi
  updateDisplay();

  if (count === target) {
    playSound(1200); // Suara berbeda saat target
    showInternalPopUp();
  }
}

function decrement() {
  if (count > 0) {
    count--;
    playSound(400); // Suara rendah
    updateDisplay();
  }
}

function resetCounter() {
  count = 0;
  playSound(300);
  updateDisplay();
}

function changeTarget(val) {
  if (target + val >= 1) {
    target += val;
    document.getElementById("target-value").innerText = target;
    playSound(500);
  }
}

function updateDisplay() {
  document.getElementById("counter").innerText = count;
}
