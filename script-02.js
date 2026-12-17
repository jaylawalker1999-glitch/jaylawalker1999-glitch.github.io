
(()=>{'use strict';
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const main=document.getElementById('main');
let pendingFrame=0, generation=0;
const motionClasses=['wsa-detail-motion','wsa-result-motion'];
function clearMotion(){if(pendingFrame)cancelAnimationFrame(pendingFrame);pendingFrame=0;generation++;main.querySelectorAll('.wsa-detail-motion,.wsa-result-motion').forEach(el=>el.classList.remove(...motionClasses));}
function setOrder(){main.querySelectorAll('.steps').forEach(group=>group.querySelectorAll('.step').forEach((el,i)=>el.style.setProperty('--wsa-order',String(Math.min(i,5)))));}
function play(nodes,cls='wsa-detail-motion'){if(reduced.matches||!nodes.length)return;nodes.forEach(el=>el.classList.remove(cls));const stamp=++generation;if(pendingFrame)cancelAnimationFrame(pendingFrame);pendingFrame=requestAnimationFrame(()=>{pendingFrame=requestAnimationFrame(()=>{pendingFrame=0;if(stamp!==generation||reduced.matches)return;nodes.forEach((el,i)=>{if(el.isConnected){el.style.setProperty('--wsa-order',String(i));el.classList.add(cls);}});});});}
main.addEventListener('animationend',e=>{if(e.animationName==='wsa-detail-arrive')e.target.classList.remove('wsa-detail-motion');if(e.animationName==='wsa-value-arrive')e.target.classList.remove('wsa-result-motion');});
// The existing handlers own rendering/state; this listener only animates their finished output.
document.addEventListener('click',e=>{const t=e.target.closest('button');if(!t||reduced.matches)return;
if(t.matches('[data-step],[data-scenario]'))play(Array.from(document.querySelectorAll('#demo-body .conversation > :last-child')));
else if(t.matches('[data-brand],[data-studio-palette],[data-studio-view]'))play(Array.from(document.querySelectorAll('#brand-view .studio-site')));
else if(t.matches('[data-theme]'))play(Array.from(document.querySelectorAll('#calendar-view .calendar')));
else if(t.matches('[data-booking-role]'))play(Array.from(document.querySelectorAll('#booking-role-view .role-stage')));
else if(t.matches('[data-assist-role],[data-assist-offer],[data-assist-topic]'))play(Array.from(document.querySelectorAll('#assist-workspace .assist-thread')));
});
document.addEventListener('submit',e=>{if(e.target.id==='opportunity-form'&&e.target.checkValidity())play(Array.from(document.querySelectorAll('.op-metrics strong')),'wsa-result-motion');});
window.addEventListener('hashchange',()=>{clearMotion();setOrder();});
if(reduced.addEventListener)reduced.addEventListener('change',clearMotion);else if(reduced.addListener)reduced.addListener(clearMotion);
setOrder();
})();
