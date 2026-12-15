'use strict';
const workDialog=document.getElementById('work-dialog');
const menuDialog=document.getElementById('mobile-menu');
const feedbackDialog=document.getElementById('feedback-dialog');
const menuToggle=document.getElementById('menu-toggle');
function syncModalState(){document.body.classList.toggle('modal-open',Boolean(document.querySelector('dialog[open]')));}
function openDialog(dialog){dialog.showModal();syncModalState();}
document.getElementById('year').textContent=new Date().getFullYear();
menuToggle.addEventListener('click',()=>{menuToggle.setAttribute('aria-expanded','true');openDialog(menuDialog);});
menuDialog.addEventListener('close',()=>{menuToggle.setAttribute('aria-expanded','false');syncModalState();});
menuDialog.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>menuDialog.close()));
document.querySelectorAll('[data-close]').forEach(button=>button.addEventListener('click',()=>document.getElementById(button.dataset.close).close()));
document.querySelectorAll('dialog').forEach(dialog=>{
 dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close();});
 dialog.addEventListener('close',syncModalState);
});
document.querySelectorAll('.work-open').forEach(button=>button.addEventListener('click',()=>{
 const fields={title:'lightbox-title',desc:'lightbox-desc',process:'lightbox-process',role:'lightbox-role',tools:'lightbox-tools'};
 Object.entries(fields).forEach(([key,id])=>{document.getElementById(id).textContent=button.dataset[key];});
 const img=document.getElementById('lightbox-img');img.src=button.dataset.img;img.alt=button.dataset.title+'實際展示截圖';
 document.getElementById('lightbox-demo').href=button.dataset.demo;
 openDialog(workDialog);
}));
const filterButtons=document.querySelectorAll('[data-filter]');
const cards=document.querySelectorAll('.work-card');
const search=document.getElementById('work-search');
let currentFilter='all';
function filterWorks(){
 const keyword=search.value.trim().toLocaleLowerCase('zh-TW');let count=0;
 cards.forEach(card=>{const match=(currentFilter==='all'||card.dataset.category===currentFilter)&&card.dataset.search.toLocaleLowerCase('zh-TW').includes(keyword);card.hidden=!match;if(match)count+=1;});
 document.getElementById('result-count').textContent='顯示 '+count+' 項作品';
 document.getElementById('empty-state').hidden=count!==0;
}
filterButtons.forEach(button=>button.addEventListener('click',()=>{currentFilter=button.dataset.filter;filterButtons.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));filterWorks();}));
search.addEventListener('input',filterWorks);
document.getElementById('reset-search').addEventListener('click',()=>{currentFilter='all';search.value='';filterButtons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter==='all')));filterWorks();search.focus({preventScroll:true});});
document.getElementById('feedback-open').addEventListener('click',()=>{
 const frame=document.getElementById('feedback-frame');
 if(!frame.getAttribute('src'))frame.src='https://docs.google.com/forms/d/e/1FAIpQLSdw8Ub-WzYWadLhaGWrGpg61UiT8ub0tjfPWHVS8cGcQV5WYg/viewform?embedded=true';
 openDialog(feedbackDialog);
});
let toastTimer;
function showToast(message){const toast=document.getElementById('toast');clearTimeout(toastTimer);toast.textContent=message;toast.classList.add('is-visible');toastTimer=setTimeout(()=>toast.classList.remove('is-visible'),2600);}
document.getElementById('copy-url').addEventListener('click',async()=>{try{await navigator.clipboard.writeText('https://gao737382-pixel.github.io/portfolio/');showToast('作品集網址已複製');}catch{showToast('請從瀏覽器網址列手動複製');}});
