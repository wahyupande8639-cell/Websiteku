const usernameInput = document.getElementById('minecraft-name');
const tiktokLink = document.getElementById('tiktok-link');
const continueButton = document.getElementById('continue-button');
const claimButton = document.getElementById('claim-button');
const statusBox = document.getElementById('status');
const claimPanel = document.getElementById('claim-panel');
const claimMessage = document.getElementById('claim-message');

let currentUsername = '';

const TIKTOK_VISIT_KEY = 'bansos_tiktok_button_clicked_v1';

document.getElementById('year').textContent = new Date().getFullYear();

function isValidMinecraftName(name) {
  return /^[A-Za-z0-9_]{3,16}$/.test(name);
}

function hasClickedTikTok() {
  try {
    return localStorage.getItem(TIKTOK_VISIT_KEY) === 'true';
  } catch (error) {
    // Fallback for browsers where localStorage is unavailable.
    return false;
  }
}

function updateTikTokStep() {
  const visited = hasClickedTikTok();
  continueButton.disabled = !visited;

  if (visited && !statusBox.textContent) {
    statusBox.textContent = 'Tombol TikTok sudah ditekan. Kamu bisa kembali melanjutkan.';
  }
}

// Save the state before the browser opens TikTok.
// localStorage survives page reloads and returning from another app/tab.
tiktokLink.addEventListener('click', () => {
  try {
    localStorage.setItem(TIKTOK_VISIT_KEY, 'true');
  } catch (error) {
    statusBox.textContent = 'Penyimpanan browser tidak tersedia. Izinkan penyimpanan situs lalu coba lagi.';
    return;
  }

  updateTikTokStep();
  statusBox.textContent = 'TikTok dibuka. Setelah selesai, kembali ke halaman ini dan lanjutkan.';
});

continueButton.addEventListener('click', () => {
  if (!hasClickedTikTok()) {
    statusBox.textContent = 'Tekan tombol TikTok admin terlebih dahulu.';
    updateTikTokStep();
    return;
  }

  const name = usernameInput.value.trim();
  if (!isValidMinecraftName(name)) {
    statusBox.textContent = 'Username harus 3–16 karakter dan hanya boleh berisi huruf, angka, atau underscore.';
    usernameInput.focus();
    claimPanel.hidden = true;
    return;
  }

  currentUsername = name;
  statusBox.textContent = 'Langkah kunjungan TikTok selesai. Status follow tidak diperiksa.';
  claimPanel.hidden = false;
  claimMessage.textContent = 'Demo tampilan: belum ada uang yang dikirim ke server.';
});

claimButton.addEventListener('click', () => {
  if (!currentUsername) return;
  claimMessage.textContent = `Username ${currentUsername} siap diproses. Integrasi backend dan plugin Minecraft belum dipasang, jadi ini belum membuat klaim atau mengirim money.`;
});

// Re-check when the browser restores the page from the background/back-forward cache.
window.addEventListener('pageshow', updateTikTokStep);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateTikTokStep();
});

updateTikTokStep();
