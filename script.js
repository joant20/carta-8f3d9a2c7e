/* ==========================================================================
   PERSONALIZA AQUÍ TU CARTA
   Solo cambia los textos de este objeto y guarda el archivo.
   ========================================================================== */
const CARTA_CONFIG = {
  // Nombre en la portada del sobre (ej: "Para Sofía" o "Para ti")
  portadaDestinataria: "Para ti, princesa",

  // Fecha o pequeño encabezado dentro de la carta
  fecha: "Con mucho amor y cariño",

  // Saludo inicial
  saludo: "Para la princesa más hermosa,",

  // Párrafos del mensaje escrito (puedes agregar o quitar los que quieras)
  parrafos: [
    "Esta carta es para la princesa más hermosa, tan especial y bonita como una flor. Quiero darte estas palabras con mucho amor y cariño.",
    "Como me dijiste que te encantan las cartas, quise escribirte este mensaje pensado especialmente para ti, porque mereces detalles hechos con el corazón y palabras que siempre te recuerden lo valiosa que eres.",
    "Eres una persona que me hace sentir emociones que nunca antes había sentido, y cada vez que hablo contigo me alegras el día. Eres como la luna de preciosa: me encanta tu sonrisa y la luz tan bonita que llevas contigo.",
    "Aunque todavía no haya conocido por completo tu forma de ser, sé que eres una mujer encantadora, cariñosa y amable. Quisiera decirte muchas cosas más, pero la verdad es que nunca he sido una persona a la que se le haga fácil demostrar cariño y amor; sin embargo, contigo estoy aprendiendo a hacerlo, porque tú haces que todo me salga del corazón.",
    "Por eso hoy quise dejarte esta pequeña carta y hacerte una pregunta especial, con la ilusión de darte un detalle bonito y sacarte esa sonrisa tan hermosa que tienes."
  ],

  // Despedida y firma
  despedida: "Con todo mi amor y cariño,",
  remitente: "Tu caballero JTB",

  // Pregunta al final de la carta
  preguntaFlores: "¿Te gustaría aceptar flores de este caballero?",

  // Mensajes divertidos si intenta pulsar "No"
  mensajesNo: [
    "¿Segura? Este caballero las eligió pensando en ti...",
    "Prometo elegir el ramo más bonito para ti",
    "¡Vamos, di que sí! Quiero sacarte una gran sonrisa",
    "El botón de «Sí» te está esperando con mucho cariño"
  ],

  // Mensaje final al elegir "Sí"
  tituloCelebracion: "¡Muy pronto serán tuyas!",
  textoCelebracion:
    "Me hiciste muy feliz. Prepárate, porque muy pronto recibirás tus flores con todo el amor y cariño de este caballero.",

  // Música instrumental de fondo (YouTube sin voz)
  musica: {
    youtubeIds: ["w8bMa1FqXog", "wN7lHGp3ymU"],
    titulo: "Coming Up Roses",
    volumen: 65
  }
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
    startMusic();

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
     MÚSICA INSTRUMENTAL DE FONDO (YOUTUBE IFRAME API)
     ======================================================================== */
  const musicToggle = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const trackIds = CARTA_CONFIG.musica.youtubeIds;
  let trackIndex = 0;
  let ytPlayer = null;
  let playerReady = false;
  let wantsMusic = true;
  let isPlaying = false;
  let needsUnlock = true;

  function updateMusicUI(playing) {
    isPlaying = playing;
    musicToggle.classList.toggle("is-playing", playing);
    musicToggle.setAttribute("aria-pressed", String(playing));
    musicLabel.textContent = playing
      ? `Sonando: ${CARTA_CONFIG.musica.titulo}`
      : "Escuchar música";
  }

  function removeUnlockListeners() {
    document.removeEventListener("pointerdown", unlockOnFirstInteraction);
    document.removeEventListener("touchstart", unlockOnFirstInteraction);
    document.removeEventListener("click", unlockOnFirstInteraction);
    document.removeEventListener("keydown", unlockOnFirstInteraction);
  }

  function unlockOnFirstInteraction(event) {
    if (!wantsMusic || !needsUnlock) {
      removeUnlockListeners();
      return;
    }
    if (event.target && musicToggle.contains(event.target)) {
      return;
    }
    startMusic();
  }

  document.addEventListener("pointerdown", unlockOnFirstInteraction, { passive: true });
  document.addEventListener("touchstart", unlockOnFirstInteraction, { passive: true });
  document.addEventListener("click", unlockOnFirstInteraction);
  document.addEventListener("keydown", unlockOnFirstInteraction);

  function startMusic() {
    wantsMusic = true;
    if (!playerReady || !ytPlayer) return;
    try {
      ytPlayer.unMute();
      ytPlayer.setVolume(CARTA_CONFIG.musica.volumen);
      ytPlayer.playVideo();
      if (ytPlayer.getPlayerState() === window.YT.PlayerState.PLAYING) {
        needsUnlock = false;
        removeUnlockListeners();
        updateMusicUI(true);
      }
    } catch {
      // El usuario puede pulsar el botón de música manualmente
    }
  }

  function pauseMusic() {
    wantsMusic = false;
    needsUnlock = false;
    removeUnlockListeners();
    if (!playerReady || !ytPlayer) return;
    try {
      ytPlayer.pauseVideo();
    } catch {
      // Ignorar si aún no está listo
    }
    updateMusicUI(false);
  }

  musicToggle.addEventListener("click", () => {
    if (isPlaying) {
      pauseMusic();
    } else {
      startMusic();
    }
  });

  function createYouTubePlayer() {
    const currentId = trackIds[trackIndex];
    const playerVars = {
      autoplay: 1,
      controls: 0,
      disablekb: 1,
      fs: 0,
      loop: 1,
      modestbranding: 1,
      playsinline: 1,
      playlist: currentId,
      rel: 0
    };

    if (window.location.protocol === "http:" || window.location.protocol === "https:") {
      playerVars.origin = window.location.origin;
    }

    ytPlayer = new window.YT.Player("yt-player", {
      height: "113",
      width: "200",
      videoId: currentId,
      playerVars,
      events: {
        onReady: () => {
          playerReady = true;
          startMusic();

          // Si el navegador bloquea el sonido automático antes del primer toque,
          // precarga en silencio para que suene al instante al tocar la pantalla.
          setTimeout(() => {
            if (!wantsMusic || !playerReady || !ytPlayer) return;
            const state = ytPlayer.getPlayerState();
            if (state !== window.YT.PlayerState.PLAYING) {
              try {
                ytPlayer.mute();
                ytPlayer.playVideo();
              } catch {
                // Esperar primer toque
              }
            }
          }, 800);
        },
        onStateChange: (event) => {
          if (event.data === window.YT.PlayerState.PLAYING) {
            if (ytPlayer && !ytPlayer.isMuted()) {
              needsUnlock = false;
              removeUnlockListeners();
              updateMusicUI(true);
            }
          } else if (event.data === window.YT.PlayerState.PAUSED) {
            updateMusicUI(false);
          } else if (event.data === window.YT.PlayerState.ENDED) {
            ytPlayer.playVideo();
          }
        },
        onError: () => {
          if (trackIndex + 1 < trackIds.length) {
            trackIndex += 1;
            const nextId = trackIds[trackIndex];
            ytPlayer.loadVideoById(nextId);
            if (!wantsMusic) {
              ytPlayer.pauseVideo();
            }
          } else {
            updateMusicUI(false);
          }
        }
      }
    });
  }

  window.onYouTubeIframeAPIReady = createYouTubePlayer;

  const ytScript = document.createElement("script");
  ytScript.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(ytScript);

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
