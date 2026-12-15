'use strict';
document.getElementById('year').textContent = new Date().getFullYear();
const copyBtn = document.getElementById('copy-btn');
const copyStatus = document.getElementById('copy-status');
let resetTimer;
copyBtn.addEventListener('click', async () => {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(location.href);
    copyBtn.textContent = '�w�ƻs�A�K�� LINE �ݬ�';
    copyStatus.textContent = '���}�w�ƻs��ŶKï';
  } catch {
    copyBtn.textContent = '�ƻs���ѡA�бq���}�C�ƻs';
    copyStatus.textContent = '�п���s�������}�C�A��ʽƻs���}�C';
  }
  resetTimer = setTimeout(() => {
    copyBtn.textContent = '�ƻs�o�Ӻ��}';
    copyStatus.textContent = '';
  }, 2000);
});
