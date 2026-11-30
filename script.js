/* ==========================================================================
   PERSONALIZA AQUÍ TU CARTA
   Solo cambia los textos de este objeto y guarda el archivo.
   ========================================================================== */
const CARTA_CONFIG = {
  // Nombre en la portada del sobre (ej: "Para Sofía" o "Para ti")
  portadaDestinataria: "Para ti",

  // Fecha o pequeño encabezado dentro de la carta
  fecha: "Un detalle pensado para ti",

  // Saludo inicial
  saludo: "Querida tú,",

  // Párrafos del mensaje escrito (puedes agregar o quitar los que quieras)
  parrafos: [
    "Quise escribirte estas líneas porque hay personas que, sin darse cuenta, hacen que los días se sientan más bonitos solo con existir.",
    "Me encanta tu forma de ser, la luz que llevas contigo y lo especial que se vuelve cualquier momento cuando estás cerca. A veces las palabras se quedan cortas, pero hoy no quería dejar pasar la oportunidad de recordarte lo valiosa que eres.",
    "Por eso quise dejarte esta pequeña carta y un ramo de flores pensado especialmente para ti, esperando sacarte al menos una sonrisa."
  ],

  // Despedida y firma
  despedida: "Con todo mi cariño,",
  remitente: "Tu admirador",

  // Pregunta al final de la carta
  preguntaFlores: "¿Aceptas tomar estas flores?",

  // Mensajes divertidos si intenta pulsar "No"
  mensajesNo: [
    "¿Segura? Las elegí pensando en ti...",
    "Mira que están recién cortadas para ti",
    "¡Vamos, di que sí! No muerden",
    "El botón de «Sí» te está esperando con cariño"
  ],

  // Mensaje final al elegir "Sí"
  tituloCelebracion: "¡Son todas tuyas!",
  textoCelebracion:
    "Gracias por aceptarlas. Espero que estas flores te recuerden hoy y siempre lo especial que eres y lo bonito que es coincidir contigo."
};

/* ==========================================================================
   LÓGICA INTERACTIVA DE LA CARTA
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const envelopeView = document.getElementById("envelope-view");
  const letterView = document.getElementById("letter-view");
  const celebrationView = document.getElementById("celebration-view");

  const envelopeTrigger = document.getElementById("envelope-trigger");
  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const btnReread = document.getElementById("btn-reread");
  const offerFeedback = document.getElementById("offer-feedback");

  // Cargar textos configurables
  document.getElementById("cover-recipient").textContent = CARTA_CONFIG.portadaDestinataria;
  document.getElementById("letter-date").textContent = CARTA_CONFIG.fecha;
  document.getElementById("letter-greeting").textContent = CARTA_CONFIG.saludo;
  document.getElementById("letter-closing").textContent = CARTA_CONFIG.despedida;
  document.getElementById("letter-sender").textContent = CARTA_CONFIG.remitente;
  document.getElementById("offer-question").textContent = CARTA_CONFIG.preguntaFlores;
  document.getElementById("celebration-title").textContent = CARTA_CONFIG.tituloCelebracion;
  document.getElementById("celebration-text").textContent = CARTA_CONFIG.textoCelebracion;

  const letterBody = document.getElementById("letter-body");
  CARTA_CONFIG.parrafos.forEach((texto, index) => {
    const p = document.createElement("p");
    p.textContent = texto;
    p.style.animationDelay = `${0.25 + index * 0.22}s`;
    letterBody.appendChild(p);
  });

  // Cambio de vistas
  function showView(viewToShow) {
    [envelopeView, letterView, celebrationView].forEach((view) => {
      if (view === viewToShow) {
        view.hidden = false;
        view.classList.add("active");
      } else {
        view.hidden = true;
        view.classList.remove("active");
      }
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // Abrir el sobre al hacer clic
  envelopeTrigger.addEventListener("click", () => {
    if (envelopeTrigger.classList.contains("is-opening")) return;
    envelopeTrigger.classList.add("is-opening");

    setTimeout(() => {
      showView(letterView);
    }, 950);
  });

  // Respuesta "No": reacción tierna/juguetona
  let noClicks = 0;

  btnNo.addEventListener("click", () => {
    const msgIndex = Math.min(noClicks, CARTA_CONFIG.mensajesNo.length - 1);
    offerFeedback.textContent = CARTA_CONFIG.mensajesNo[msgIndex];
    noClicks += 1;

    // El botón "Sí" crece ligeramente y "No" se vuelve un poco más tímido
    const yesScale = Math.min(1 + noClicks * 0.08, 1.32);
    btnYes.style.transform = `scale(${yesScale})`;

    if (noClicks >= 3) {
      const noScale = Math.max(1 - (noClicks - 2) * 0.14, 0.72);
      const offsetX = (noClicks % 2 === 0 ? 1 : -1) * Math.min(noClicks * 12, 42);
      btnNo.style.transform = `translateX(${offsetX}px) scale(${noScale})`;
      btnNo.style.opacity = String(Math.max(1 - (noClicks - 2) * 0.18, 0.45));
    }
  });

  // Respuesta "Sí": aceptar las flores
  btnYes.addEventListener("click", () => {
    burstPetals();
    showView(celebrationView);
  });

  // Volver a leer la carta
  btnReread.addEventListener("click", () => {
    noClicks = 0;
    offerFeedback.textContent = "";
    btnYes.style.transform = "";
    btnNo.style.transform = "";
    btnNo.style.opacity = "";
    showView(letterView);
  });

  /* ========================================================================
     ANIMACIÓN DE PÉTALOS EN CANVAS
     ======================================================================== */
  const canvas = document.getElementById("petals-canvas");
  const ctx = canvas.getContext("2d");
  const petals = [];
  const colors = ["#e7a1ad", "#d87c8a", "#f2c6cd", "#c95b6c", "#f7e3e6"];

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function createPetal(fromTop = true, burst = false) {
    return {
      x: burst ? canvas.width * (0.3 + Math.random() * 0.4) : Math.random() * canvas.width,
      y: burst ? canvas.height * 0.45 : fromTop ? -20 - Math.random() * 120 : Math.random() * canvas.height,
      size: 6 + Math.random() * 8,
      speedY: burst ? -2.5 - Math.random() * 4 : 0.45 + Math.random() * 0.85,
      speedX: burst ? (Math.random() - 0.5) * 6 : (Math.random() - 0.5) * 0.6,
      gravity: burst ? 0.08 : 0,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.035,
      sway: Math.random() * 0.02 + 0.01,
      swayOffset: Math.random() * Math.PI * 2,
      color: colors[Math.floor(Math.random() * colors.length)],
      opacity: 0.45 + Math.random() * 0.4,
      isBurst: burst
    };
  }

  for (let i = 0; i < 22; i += 1) {
    petals.push(createPetal(false, false));
  }

  function burstPetals() {
    for (let i = 0; i < 42; i += 1) {
      petals.push(createPetal(false, true));
    }
  }

  function animatePetals() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (let i = petals.length - 1; i >= 0; i -= 1) {
      const p = petals[i];
      p.swayOffset += p.sway;
      p.angle += p.spin;
      p.speedY += p.gravity;
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.swayOffset) * 0.45;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.5, p.size * 0.8, p.size * 0.7, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.7, -p.size * 0.9, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();

      if (p.y > canvas.height + 30) {
        if (p.isBurst) {
          petals.splice(i, 1);
        } else {
          Object.assign(p, createPetal(true, false));
        }
      }
    }

    requestAnimationFrame(animatePetals);
  }

  animatePetals();
});
