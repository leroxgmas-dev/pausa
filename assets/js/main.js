(function(){
"use strict";
var $=function(id){return document.getElementById(id);};
window.PAUSA_UI={toast:function(message){var toast=$("toast");toast.textContent=message;toast.classList.add("show");clearTimeout(window.__pausaToastTimer);window.__pausaToastTimer=setTimeout(function(){toast.classList.remove("show");},2600);}};
$("year").textContent=new Date().getFullYear();
var menu=$("menuToggle"),links=$("navLinks");
menu.addEventListener("click",function(){var open=links.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
links.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){links.classList.remove("open");menu.setAttribute("aria-expanded","false");});});
window.PAUSA_RESOURCES.render("todos");
document.querySelectorAll("[data-filter]").forEach(function(button){button.addEventListener("click",function(){document.querySelectorAll("[data-filter]").forEach(function(b){b.classList.remove("active");});button.classList.add("active");window.PAUSA_RESOURCES.render(button.dataset.filter);});});
$("resourceGrid").addEventListener("click",function(e){var button=e.target.closest("[data-resource]");if(button)window.PAUSA_RESOURCES.open(button.dataset.resource);});
document.querySelectorAll("[data-close-modal]").forEach(function(el){el.addEventListener("click",closeModal);});
document.addEventListener("keydown",function(e){if(e.key==="Escape"&&!$("resourceModal").hidden)closeModal();});
function closeModal(){$("resourceModal").hidden=true;document.body.classList.remove("modal-open");}
var seconds=60,interval=null,phaseRemaining=4,phase=0,phases=[{name:"Inhala",duration:4},{name:"Exhala",duration:6}];
function stopBreathing(){clearInterval(interval);interval=null;$("breathRing").classList.remove("active");$("breathPhase").textContent="Pausa";$("breathTimer").textContent="60";$("breathStart").disabled=false;$("breathStop").disabled=true;$("breathStatus").textContent="Ejercicio detenido. Puedes volver a comenzar cuando quieras.";}
function startBreathing(){
if(interval)return;seconds=60;phase=0;phaseRemaining=phases[phase].duration;$("breathStart").disabled=true;$("breathStop").disabled=false;$("breathStatus").textContent="Sigue un ritmo suave. No fuerces la respiración.";
function setPhase(){$("breathPhase").textContent=phases[phase].name;$("breathRing").classList.toggle("active",phase===0);}
setPhase();
interval=setInterval(function(){
seconds--;$("breathTimer").textContent=seconds;phaseRemaining--;
if(phaseRemaining<=0){phase=(phase+1)%phases.length;phaseRemaining=phases[phase].duration;setPhase();}
if(seconds<=0){clearInterval(interval);interval=null;stopBreathing();$("breathStatus").textContent="Terminaste. Tómate un momento y vuelve a respirar con normalidad.";}
},1000);
}
$("breathStart").addEventListener("click",startBreathing);$("breathStop").addEventListener("click",stopBreathing);
window.addEventListener("beforeunload",function(){clearInterval(interval);});
window.PAUSA_DB.hasSession().then(function(active){if(active){$("adminLoginCard").hidden=true;$("adminDashboard").hidden=false;window.PAUSA_ADMIN.refresh();$("dashboardMode").textContent=window.PAUSA_DB.mode()==="local"?"Modo demostración local.":"Conectado a Supabase.";}}).catch(function(){});
}());