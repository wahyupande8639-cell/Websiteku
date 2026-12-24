const usernameInput = document.getElementById('minecraft-name');
const tiktokLink = document.getElementById('tiktok-link');
const continueButton = document.getElementById('continue-button');
const claimButton = document.getElementById('claim-button');
const statusBox = document.getElementById('status');
const claimPanel = document.getElementById('claim-panel');
const claimMessage = document.getElementById('claim-message');
let currentUsername = '';
let openedTikTok = false;

document.getElementById('year').textContent = new Date().getFullYear();

function isValidMinecraftName(name) {
  return /^[A-Za-z0-9_]{3,16}$/.test(name);
}

// Tombol kembali baru aktif setelah player menekan tautan TikTok.
tiktokLink.addEventListener('click', () => {
  openedTikTok = true;
  continueButton.disabled = false;
  statusBox.textContent = 'Tautan TikTok sudah dibuka. Kembali ke sini untuk melanjutkan.';
});

continueButton.addEventListener('click', () => {
  if (!openedTikTok) {
    statusBox.textContent = 'Buka profil TikTok admin terlebih dahulu.';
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

const followButton = document.getElementById("followButton");
const returnButton = document.getElementById("returnButton");

const storageKey = "tiktok_visited";

function updateButton() {
    const visited = sessionStorage.getItem(storageKey) === "true";

    returnButton.disabled = !visited;
    returnButton.style.opacity = visited ? "1" : "0.5";
}

followButton.addEventListener("click", () => {
    sessionStorage.setItem(storageKey, "true");
    updateButton();
});

returnButton.addEventListener("click", () => {
    if (sessionStorage.getItem(storageKey) === "true") {
        // Lanjutkan ke tahap berikutnya
        window.location.href = "klaim.html";
    }
});

updateButton();
