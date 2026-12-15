'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const copyBtn = document.getElementById('copy-btn');
const copyStatus = document.getElementById('copy-status');
let resetTimer;
copyBtn.addEventListener('click', async () => {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(location.href);
    copyBtn.textContent = '已複製，貼到 LINE 看看';
    copyStatus.textContent = '網址已複製到剪貼簿';
  } catch {
    copyBtn.textContent = '複製失敗，請從網址列複製';
    copyStatus.textContent = '請選取瀏覽器網址列，手動複製網址。';
  }
  resetTimer = setTimeout(() => {
    copyBtn.textContent = '複製這個網址';
    copyStatus.textContent = '';
  }, 2000);
});
