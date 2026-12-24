const usernameInput = document.getElementById('minecraft-name');
const continueButton = document.getElementById('continue-button');
const claimButton = document.getElementById('claim-button');
const statusBox = document.getElementById('status');
const claimPanel = document.getElementById('claim-panel');
const claimMessage = document.getElementById('claim-message');
let currentUsername = '';

document.getElementById('year').textContent = new Date().getFullYear();

function isValidMinecraftName(name) {
  return /^[A-Za-z0-9_]{3,16}$/.test(name);
}

continueButton.addEventListener('click', () => {
  const name = usernameInput.value.trim();
  if (!isValidMinecraftName(name)) {
    statusBox.textContent = 'Username harus 3–16 karakter dan hanya boleh berisi huruf, angka, atau underscore.';
    usernameInput.focus();
    claimPanel.hidden = true;
    return;
  }

  currentUsername = name;
  statusBox.textContent = 'Nama berhasil diperiksa formatnya.';
  claimPanel.hidden = false;
  claimMessage.textContent = 'Demo tampilan: belum ada uang yang dikirim ke server.';
});

claimButton.addEventListener('click', () => {
  if (!currentUsername) return;
  claimMessage.textContent = `Username ${currentUsername} siap diproses. Integrasi backend dan plugin Minecraft belum dipasang, jadi ini belum membuat klaim atau mengirim money.`;
});
