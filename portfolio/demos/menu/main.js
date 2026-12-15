// 課間練習：改標題
const title = document.querySelector('h1');
title.textContent = '高宇辰｜漢堡選單練習';
const count = title.textContent.length;
if (count > 10) {
  console.log('標題有 ' + count + ' 個字，有點長');
} else {
  console.log('標題長度剛好');
}
// 選單開關與 aria-expanded 同步
const menuButton = document.querySelector('.menu-toggle');
const closeButton = document.querySelector('.menu-close');
const nav = document.querySelector('nav');
menuButton.addEventListener('click', () => {
  nav.classList.add('is-open');
  menuButton.setAttribute('aria-expanded', true);
});
closeButton.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', false);
});
// 進階：點導覽收起選單
nav.addEventListener('click', () => {
  nav.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', false);
});
