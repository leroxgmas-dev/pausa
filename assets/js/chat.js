(function () {
  "use strict";
  var form=document.getElementById("chatForm");
  var input=document.getElementById("chatInput");
  var messages=document.getElementById("chatMessages");
  var mode=document.getElementById("chatMode");
  var sendButton=form.querySelector("button[type=submit]");
  var crisis=/(suicid|quiero morir|no quiero vivir|hacerme daño|hacerme dano|quitarme la vida|matarme|autolesion|lastimarme)/i;
  var patterns=[
    {re:/(ansiedad|ansioso|ansiosa|nervios|p[aá]nico|angustia)/i,text:"Gracias por contármelo. La ansiedad puede sentirse intensa. Si te sirve, prueba mirar a tu alrededor y nombrar tres cosas que ves. No tienes que controlar todo ahora. ¿Qué es lo que más te está preocupando en este momento?",resource:"respirar"},
    {re:/(triste|llor|desanim|vac[ií]o|deprim)/i,text:"Siento que estés pasando por un momento así. No voy a minimizar lo que sientes. A veces ayuda ponerle nombre a lo que pesa y pensar qué apoyo necesitas hoy. ¿Hay alguien de confianza con quien puedas hablar?",resource:"diario"},
    {re:/(estr[eé]s|agob|muchas cosas|presi[oó]n|saturad)/i,text:"Cuando se juntan muchas cosas, puede costar saber por dónde empezar. ¿Te parece si elegimos una sola cosa pequeña que puedas atender primero? También puedes probar una pausa corporal.",resource:"organizar"},
    {re:/(solo|sola|soledad|nadie)/i,text:"Sentirse desconectado puede doler. Mereces compañía y escucha. ¿Hay alguien con quien te sentirías relativamente seguro hablando, aunque sea por un mensaje corto?",resource:"red-apoyo"},
    {re:/(dormir|sueño|insomnio|cansad)/i,text:"El cansancio puede hacer que todo se sienta más difícil. No te exijas resolverlo todo esta noche. ¿Hay algo pequeño que pueda hacer tu descanso un poco más cómodo?",resource:"descanso"}
  ];
  function add(text,kind){
    var el=document.createElement("div");el.className="chat-message "+(kind==="user"?"user-message":"bot-message");
    var label=document.createElement("span");label.className="message-label";label.textContent=kind==="user"?"TÚ":"RESPIRA";
    var p=document.createElement("p");p.textContent=text;el.append(label,p);messages.appendChild(el);messages.scrollTop=messages.scrollHeight;
  }
  function localReply(text){
    if(crisis.test(text))return "Gracias por confiarme algo tan importante. No tienes que atravesar esto a solas. Si crees que podrías hacerte daño o no puedes mantenerte a salvo, busca ahora a una persona de confianza que pueda estar físicamente contigo y llama a emergencias (123 en Colombia). Si estás en Bogotá, también puedes llamar al 106. Aléjate de objetos o situaciones con los que pudieras lastimarte. Este chat no puede atender una emergencia ni sustituir ayuda profesional.";
    for(var i=0;i<patterns.length;i++)if(patterns[i].re.test(text))return patterns[i].text;
    if(/gracias|bien|mejor/i.test(text))return "Me alegra que hayas podido expresarlo. ¿Qué te gustaría hacer ahora: seguir hablando de esto, explorar un recurso o pensar en alguien con quien compartirlo?";
    return "Gracias por ponerlo en palabras. Quiero entenderte mejor: ¿qué parte de lo que estás viviendo te está pesando más ahora mismo? Puedes tomarte tu tiempo.";
  }
  async function reply(text){
    var endpoint=window.PAUSA_CONFIG&&window.PAUSA_CONFIG.getAiEndpoint();
    if(endpoint){
      try{
        var response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","apikey":window.PAUSA_CONFIG.supabaseAnonKey},body:JSON.stringify({message:text})});
        if(!response.ok)throw new Error("El asistente IA no está disponible.");
        var data=await response.json();if(data.reply&&typeof data.reply==="string")return data.reply;
      }catch(error){console.warn("Se usará el modo de respuestas guiadas.",error);}
    }
    return localReply(text);
  }
  form.addEventListener("submit",async function(event){
    event.preventDefault();var text=input.value.trim();if(!text)return;
    add(text,"user");input.value="";input.disabled=true;sendButton.disabled=true;
    var pending=document.createElement("div");pending.className="chat-message bot-message";pending.textContent="Pausa está preparando una respuesta…";messages.appendChild(pending);messages.scrollTop=messages.scrollHeight;
    var answer=await reply(text);pending.remove();add(answer,"bot");
    input.disabled=false;sendButton.disabled=false;input.focus();
  });
  document.querySelectorAll("[data-prompt]").forEach(function(button){button.addEventListener("click",function(){input.value=button.dataset.prompt;form.requestSubmit();});});
  if(window.PAUSA_CONFIG&&window.PAUSA_CONFIG.getAiEndpoint())mode.textContent="Asistente IA · conexión configurada";
}());