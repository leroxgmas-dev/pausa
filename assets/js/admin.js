(function(){
"use strict";
var loginCard=document.getElementById("adminLoginCard"),dashboard=document.getElementById("adminDashboard"),loginForm=document.getElementById("adminLoginForm"),feedback=document.getElementById("adminFeedback"),list=document.getElementById("requestList");
var total=document.getElementById("totalRequests"),pending=document.getElementById("pendingRequests"),done=document.getElementById("doneRequests"),mode=document.getElementById("dashboardMode");
function showFeedback(message,error){feedback.textContent=message;feedback.classList.toggle("error",Boolean(error));}
function make(tag,cls,text){var el=document.createElement(tag);if(cls)el.className=cls;if(text!==undefined)el.textContent=text;return el;}
function formatDate(value){var date=new Date(value);return isNaN(date.getTime())?"Fecha no disponible":date.toLocaleString("es-CO");}
async function render(){
list.innerHTML="";var rows=await window.PAUSA_DB.listRequests();
total.textContent=rows.length;pending.textContent=rows.filter(function(r){return r.status!=="gestionada";}).length;done.textContent=rows.filter(function(r){return r.status==="gestionada";}).length;
if(!rows.length){list.appendChild(make("p","request-meta","Todavía no hay solicitudes registradas."));return;}
rows.forEach(function(row){
var card=make("article","request-item"),head=make("div","request-item-head"),left=make("div"),title=make("h4","",row.full_name),pill=make("span","status-pill "+(row.status==="gestionada"?"gestionada":""),row.status==="gestionada"?"Gestionada":"Pendiente");
left.append(title,make("div","request-meta",row.email+" · "+row.topic+" · "+formatDate(row.created_at)));head.append(left,pill);
var message=make("p","",row.message),tools=make("div","request-tools"),select=make("select"),option1=make("option","","Pendiente"),option2=make("option","","Gestionada"),del=make("button","","Eliminar solicitud");
option1.value="pendiente";option2.value="gestionada";select.append(option1,option2);select.value=row.status||"pendiente";
select.addEventListener("change",async function(){try{await window.PAUSA_DB.updateRequest(row.id,select.value);await render();}catch(e){window.PAUSA_UI.toast("No se pudo actualizar la solicitud.");}});
del.addEventListener("click",async function(){if(!confirm("¿Eliminar esta solicitud?"))return;try{await window.PAUSA_DB.deleteRequest(row.id);await render();}catch(e){window.PAUSA_UI.toast("No se pudo eliminar.");}});
tools.append(select,del);card.append(head,message,tools);list.appendChild(card);
});
}
async function openDashboard(){loginCard.hidden=true;dashboard.hidden=false;mode.textContent=window.PAUSA_DB.mode()==="local"?"Modo demostración local: solicitudes visibles únicamente en este navegador.":"Conectado a Supabase: acceso protegido por autenticación y políticas RLS.";await render();}
loginForm.addEventListener("submit",async function(e){e.preventDefault();showFeedback("Verificando acceso…",false);try{await window.PAUSA_DB.signIn(document.getElementById("adminEmail").value,document.getElementById("adminPassword").value);await openDashboard();}catch(error){showFeedback(error.message||"No fue posible iniciar sesión.",true);}});
document.getElementById("adminLogout").addEventListener("click",async function(){await window.PAUSA_DB.signOut();dashboard.hidden=true;loginCard.hidden=false;loginForm.reset();});
document.getElementById("exportRequests").addEventListener("click",async function(){
var rows=await window.PAUSA_DB.listRequests();var columns=["full_name","email","topic","message","status","created_at"];
var csv=[columns.join("," )].concat(rows.map(function(row){return columns.map(function(key){return '"'+String(row[key]||"").replace(/"/g,'""')+'"';}).join(",");})).join("\r\n");
var blob=new Blob(["\uFEFF"+csv],{type:"text/csv;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="pausa-solicitudes.csv";a.click();URL.revokeObjectURL(url);
});
window.PAUSA_ADMIN={refresh:render};
}());