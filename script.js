
const usernameInput = document.getElementById('minecraft-name');
const tiktokLink = document.getElementById('tiktok-link');
const continueButton = document.getElementById('continue-button');
const claimButton = document.getElementById('claim-button');
const statusBox = document.getElementById('status');
const claimPanel = document.getElementById('claim-panel');
const claimMessage = document.getElementById('claim-message');

const API_URL = 'https://nansmp-bansos-61f8.wahyupande8639.workers.dev';
const TIKTOK_VISIT_KEY = 'bansos_tiktok_button_clicked_v1';

let currentUsername = '';
let claimInProgress = false;

document.getElementById('year').textContent = new Date().getFullYear();

function isValidMinecraftName(name) {
  return /^[A-Za-z0-9_]{3,16}$/.test(name);
}

function hasClickedTikTok() {
  try {
    return localStorage.getItem(TIKTOK_VISIT_KEY) === 'true';
  } catch (error) {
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
  claimMessage.textContent = `Username ${currentUsername} siap diajukan. Tekan tombol klaim untuk mengirim permintaan ke server.`;
});

claimButton.addEventListener('click', async () => {
  if (!currentUsername || claimInProgress) return;

  if (!isValidMinecraftName(currentUsername)) {
    claimMessage.textContent = 'Username Minecraft tidak valid. Periksa kembali nama akunmu.';
    return;
  }

  claimInProgress = true;
  claimButton.disabled = true;
  claimButton.textContent = 'MENGIRIM KLAIM...';
  claimMessage.textContent = 'Menghubungi server. Jangan tutup halaman dulu.';

  try {
    const response = await fetch(`${API_URL}/claim`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: currentUsername })
    });

    let result = {};
    try {
      result = await response.json();
    } catch (error) {}

    if (response.ok && result.success) {
      claimMessage.textContent = `Klaim untuk ${currentUsername} berhasil dikirim dan masuk antrean. Hadiah belum tentu langsung diterima; tunggu konfirmasi server.`;
      statusBox.textContent = 'Permintaan klaim berhasil dikirim.';
    } else if (response.status === 409) {
      claimMessage.textContent = 'Username ini sudah pernah mengajukan klaim.';
      statusBox.textContent = 'Klaim tidak dikirim karena username sudah terdaftar.';
    } else {
      const message = result.error || result.message || `Server membalas dengan kode ${response.status}.`;
      claimMessage.textContent = `Klaim belum berhasil: ${message}`;
      statusBox.textContent = 'Terjadi masalah saat mengirim klaim.';
    }
  } catch (error) {
    claimMessage.textContent = 'Tidak dapat menghubungi server. Periksa koneksi internet lalu coba lagi.';
    statusBox.textContent = 'Koneksi ke backend gagal.';
  } finally {
    claimInProgress = false;
    claimButton.disabled = false;
    claimButton.textContent = 'KLAIM SEKARANG';
  }
});

window.addEventListener('pageshow', updateTikTokStep);
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) updateTikTokStep();
});

updateTikTokStep();
