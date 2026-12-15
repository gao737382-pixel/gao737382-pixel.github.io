'use strict';
const screens = document.querySelectorAll('.screen');
const steps = document.querySelectorAll('.steps li');
const from = document.getElementById('from');
const to = document.getElementById('to');
const travelDate = document.getElementById('travel-date');
const today = new Date();
const dateString = [today.getFullYear(), String(today.getMonth()+1).padStart(2,'0'), String(today.getDate()).padStart(2,'0')].join('-');
travelDate.value = dateString;
travelDate.min = dateString;
const stepMap={start:0,results:1,confirm:2,payment:3,pending:3,success:3,ticket:3,empty:0,failed:3};
function showScreen(id) {
  screens.forEach(screen=>{screen.hidden=screen.id!==id;});
  steps.forEach((step,index)=>{
    step.classList.toggle('current',index===stepMap[id]);
    if(index===stepMap[id]) step.setAttribute('aria-current','step');
    else step.removeAttribute('aria-current');
  });
  document.querySelectorAll('.route-summary').forEach(el=>{el.textContent=from.value+' → '+to.value+' · '+travelDate.value;});
  const screen=document.getElementById(id);
  if(id!=='start') screen.focus({preventScroll:true});
  window.scrollTo({top:0,behavior:'auto'});
}
document.querySelector('.brand').addEventListener('click',event=>{event.preventDefault();showScreen('start');});
document.getElementById('journey-form').addEventListener('submit',event=>{
  event.preventDefault();
  const error=document.getElementById('journey-error');
  if(from.value===to.value){error.textContent='出發站與抵達站不能相同，請重新選擇。';to.focus();return;}
  error.textContent='';showScreen('results');
});
document.getElementById('swap').addEventListener('click',()=>{const old=from.value;from.value=to.value;to.value=old;});
document.querySelectorAll('[data-next]').forEach(button=>button.addEventListener('click',()=>{
  if(button.closest('.train-card')) {
    const second=button.closest('.train-card')===document.querySelectorAll('.train-card')[1];
    document.querySelectorAll('.selected-train').forEach(el=>{el.textContent=second?'自強 123 · 示意班次':'自強 111 · 示意班次';});
    document.querySelectorAll('.selected-time').forEach(el=>{el.textContent=second?'10:20 → 11:00':'09:18 → 09:58';});
  }
  showScreen(button.dataset.next);
}));
const paymentHelp={
 '超商付款':'將示意付款代碼交給超商店員，完成現金付款。此代碼不具實際付款效力。',
 '車站付款':'到車站提供訂單資訊，再使用現金付款。此處只展示保留訂單的流程。',
 '親友代付':'將訂單資訊提供給信任的親友，請對方協助付款。此展示不會傳送任何訊息。',
 '信用卡／行動支付':'此處展示線上付款的流程入口，不會收集卡號或付款資料。'
};
document.querySelectorAll('[data-pay]').forEach(button=>button.addEventListener('click',()=>{
  document.getElementById('pay-name').textContent=button.dataset.pay;
  document.getElementById('pay-help').textContent=paymentHelp[button.dataset.pay];
  document.getElementById('deadline').textContent=new Date(Date.now()+30*60*1000).toLocaleTimeString('zh-TW',{hour:'2-digit',minute:'2-digit'})+' 前（示意）';
  showScreen('pending');
}));
