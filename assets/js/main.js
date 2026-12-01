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
document.addEventListener("keydown",function(e){if(e.key==="Escape"&& !$("resourceModal").hidden)closeModal();});
function closeModal(){$("resourceModal").hidden=true;document.body.classList.remove("modal-open");}
var seconds=60,interval=null,phaseTimer=null,phase=0,phases=[{name:"Inhala",duration:4},{name:"Exhala",duration:6}];
function stopBreathing(){clearInterval(interval);clearTimeout(phaseTimer);interval=null;phaseTimer=null;$("breathRing").classList.remove("active");$("breathPhase").textContent="Pausa";$("breathTimer").textContent="60";$("breathStart").disabled=false;$("breathStop").disabled=true;$("breathStatus").textContent="Ejercicio detenido. Puedes volver a comenzar cuando quieras.";}
function startBreathing(){if(interval)return;seconds=60;phase=0;$("breathStart").disabled=true;$("breathStop").disabled=false;$("breathStatus").textContent="Sigue un ritmo suave. No fuerces la respiración.";function tick(){if(seconds<=0){stopBreathing();$("breathStatus").textContent="Terminaste. Tómate un momento y vuelve a respirar con normalidad.";return;}var current=phases[phase];$("breathPhase").textContent=current.name;$("breathRing").classList.toggle("active",phase===0);phaseTimer=setTimeout(function(){phase=(phase+1)%2;},current.duration*1000);}tick();interval=setInterval(function(){seconds--;$("breathTimer").textContent=seconds;var elapsed=60-seconds;if(elapsed%10===0){phase=(phase+1)%2;$("breathPhase").textContent=phases[phase].name;$("breathRing").classList.toggle("active",phase===0);}if(seconds<=0){clearInterval(interval);interval=null;stopBreathing();$("breathStatus").textContent="Terminaste. Tómate un momento y vuelve a respirar con normalidad.";}},1000);}
$("breathStart").addEventListener("click",startBreathing);$("breathStop").addEventListener("click",stopBreathing);
window.addEventListener("beforeunload",function(){clearInterval(interval);clearTimeout(phaseTimer);});
window.PAUSA_DB.hasSession().then(function(active){if(active){$("adminLoginCard").hidden=true;$("adminDashboard").hidden=false;window.PAUSA_ADMIN.refresh();$("dashboardMode").textContent=window.PAUSA_DB.mode()==="local"?"Modo demostración local.":"Conectado a Supabase.";}}).catch(function(){});
}());