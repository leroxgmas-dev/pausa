(function(){
"use strict";
var form=document.getElementById("contactForm"),feedback=document.getElementById("contactFeedback"),button=document.getElementById("contactSubmit"),mode=document.getElementById("contactMode");
if(window.PAUSA_DB&&window.PAUSA_DB.isConfigured())mode.textContent="Conectado a Supabase: las solicitudes se almacenan en la base de datos.";
form.addEventListener("submit",async function(event){
event.preventDefault();feedback.textContent="";feedback.classList.remove("error");
if(!form.reportValidity())return;
var payload={full_name:document.getElementById("fullName").value,email:document.getElementById("email").value,topic:document.getElementById("topic").value,message:document.getElementById("message").value};
if(payload.message.length<8){feedback.textContent="Cuéntanos un poco más (mínimo 8 caracteres).";feedback.classList.add("error");return;}
button.disabled=true;button.textContent="Enviando…";
try{
var result=await window.PAUSA_DB.createRequest(payload);
form.reset();
feedback.textContent=result.mode==="supabase"?"Solicitud recibida. Gracias por escribir a Pausa.":"Solicitud guardada en este navegador (modo demostración). Para que el equipo la vea desde otros dispositivos, conecta Supabase.";
if(result.mode==="local")mode.textContent="Modo local: los datos quedan en este navegador y no se comparten con otros dispositivos.";
}else{}
}catch(error){feedback.textContent="No pudimos guardar tu solicitud. Inténtalo de nuevo más tarde.";feedback.classList.add("error");console.error(error);}
finally{button.disabled=false;button.innerHTML='Enviar solicitud <span aria-hidden="true">↗</span>';}
});
}());