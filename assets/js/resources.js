(function () {
  "use strict";
  var resources = [
    { id: "respirar", icon: "◌", category: "calma", label: "CALMA", title: "Respiración consciente", time: "2–3 min", summary: "Una pausa suave para volver al momento presente.", description: "Una práctica sencilla para observar la respiración sin forzarla. Si contar o concentrarte en el aire te incomoda, detente y prueba otra herramienta.", steps: ["Si te resulta cómodo, apoya los pies en el suelo y relaja los hombros.", "Inhala con suavidad por la nariz, sin llenar demasiado los pulmones.", "Exhala lentamente, dejando que el aire salga sin esfuerzo.", "Repite durante uno o dos minutos. Puedes volver a respirar con normalidad cuando quieras."] },
    { id: "sentidos", icon: "✳", category: "calma", label: "CALMA", title: "Anclaje 5-4-3-2-1", time: "3–5 min", summary: "Usa tus sentidos para reconectar con el entorno.", description: "Este ejercicio de anclaje dirige la atención hacia lo que está a tu alrededor. Adáptalo a tus sentidos y a tu contexto.", steps: ["Nombra 5 cosas que puedas ver.", "Identifica 4 sensaciones físicas o cosas que puedas tocar.", "Escucha 3 sonidos.", "Reconoce 2 olores, si están disponibles.", "Nombra 1 sabor o una sensación agradable. No necesitas completar todos los pasos."] },
    { id: "diario", icon: "✎", category: "emociones", label: "EMOCIONES", title: "Diario emocional", time: "5 min", summary: "Dale un nombre a lo que estás sintiendo.", description: "Escribir puede ayudarte a ordenar ideas. No hay respuestas correctas y no necesitas compartir lo que escribas.", steps: ["¿Qué emoción está más presente ahora?", "¿Qué ocurrió antes de sentirla?", "¿Qué necesitas en este momento?", "¿Qué pequeño gesto de cuidado podrías darte hoy?"] },
    { id: "pausa-cuerpo", icon: "↟", category: "habitos", label: "HÁBITOS", title: "Pausa corporal", time: "2–4 min", summary: "Suelta tensión con movimientos tranquilos.", description: "Una pausa breve de movimiento suave. Evita los movimientos que te causen dolor y adapta el ejercicio a tus posibilidades.", steps: ["Cambia de postura y apoya los pies con comodidad.", "Haz círculos pequeños con los hombros, sin forzar.", "Estira brazos y manos suavemente.", "Mira a un punto lejano y deja descansar la vista.", "Toma agua si lo necesitas."] },
    { id: "descanso", icon: "☾", category: "habitos", label: "HÁBITOS", title: "Preparar el descanso", time: "5 min", summary: "Construye una rutina nocturna amable y realista.", description: "El descanso no siempre se controla por completo. En lugar de exigirte dormir, crea condiciones que te ayuden a bajar el ritmo.", steps: ["Elige una hora aproximada para comenzar a bajar el ritmo.", "Reduce estímulos intensos cuando sea posible.", "Prepara agua, ropa cómoda o lo que uses para descansar.", "Si no puedes dormir, evita culparte: intenta una actividad tranquila."] },
    { id: "red-apoyo", icon: "♡", category: "conexion", label: "CONEXIÓN", title: "Activar tu red de apoyo", time: "5 min", summary: "Identifica a alguien con quien puedas hablar.", description: "Pedir compañía no te hace una carga. Puedes empezar con un mensaje corto y concreto.", steps: ["Piensa en una persona con quien te sientas relativamente seguro.", "Escribe qué te gustaría pedir: escucha, compañía o ayuda práctica.", "Envía un mensaje sencillo, por ejemplo: “¿Tienes un momento para hablar?”.", "Si la primera persona no está disponible, piensa en otra opción."] },
    { id: "autocompasion", icon: "❋", category: "emociones", label: "EMOCIONES", title: "Hablarte con amabilidad", time: "3 min", summary: "Prueba cambiar el juicio por una frase más compasiva.", description: "La autocompasión no significa negar lo difícil. Significa tratarte con respeto mientras atraviesas una situación.", steps: ["Nota cómo te estás hablando internamente.", "Pregúntate qué le dirías a alguien que quieres en la misma situación.", "Cambia una frase dura por otra más justa y amable.", "Elige una acción pequeña que te ayude ahora."] },
    { id: "organizar", icon: "☷", category: "habitos", label: "HÁBITOS", title: "Un paso a la vez", time: "4 min", summary: "Divide una preocupación grande en una acción pequeña.", description: "Cuando todo parece demasiado, reducir el tamaño del siguiente paso puede hacerlo más manejable.", steps: ["Escribe qué es lo que más te preocupa.", "Separa lo que depende de ti de lo que no depende de ti.", "Elige una acción que puedas hacer en menos de diez minutos.", "Decide cuándo la intentarás y reconoce el esfuerzo."] },
    { id: "escucha", icon: "☏", category: "conexion", label: "CONEXIÓN", title: "Pedir escucha", time: "2 min", summary: "Una guía breve para iniciar una conversación difícil.", description: "Puedes explicar qué necesitas sin contar todos los detalles de inmediato.", steps: ["Elige un momento y una persona de confianza.", "Empieza con “Me está pasando algo y quisiera hablarlo”.", "Aclara si buscas consejo o solamente que te escuchen.", "Tómate tu tiempo. Puedes hacer pausas."] }
  ];

  function render(filter) {
    var grid = document.getElementById("resourceGrid");
    if (!grid) return;
    var selected = filter || "todos";
    var list = resources.filter(function (r) { return selected === "todos" || r.category === selected; });
    grid.innerHTML = list.map(function (r) {
      return '<article class="resource-card"><div class="resource-icon" aria-hidden="true">' + r.icon + '</div><span class="resource-category">' + r.label + ' · ' + r.time + '</span><h3>' + r.title + '</h3><p>' + r.summary + '</p><button class="resource-open" type="button" data-resource="' + r.id + '">Ver herramienta <span aria-hidden="true">↗</span></button></article>';
    }).join("");
  }
  function open(id) {
    var r = resources.find(function (item) { return item.id === id; });
    if (!r) return;
    document.getElementById("modalIcon").textContent = r.icon;
    document.getElementById("modalCategory").textContent = r.label + " · " + r.time;
    document.getElementById("modalTitle").textContent = r.title;
    document.getElementById("modalDescription").textContent = r.description;
    document.getElementById("modalSteps").innerHTML = "<ol>" + r.steps.map(function (step) { return "<li>" + step + "</li>"; }).join("") + "</ol>";
    document.getElementById("modalAction").textContent = "Listo, gracias";
    document.getElementById("modalAction").onclick = function () {
      document.getElementById("modalFeedback").textContent = "¡Bien hecho! Puedes volver a este recurso cuando lo necesites.";
    };
    document.getElementById("modalFeedback").textContent = "";
    document.getElementById("resourceModal").hidden = false;
    document.body.classList.add("modal-open");
    document.getElementById("modalClose")?.focus();
  }
  window.PAUSA_RESOURCES = { all: resources, render: render, open: open };
}());
