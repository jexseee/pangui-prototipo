// app.js - lógica: lee ?loc=, muestra texto, voz y offline notice
(() => {
  const params = new URLSearchParams(location.search);
  const loc = (params.get('loc') || 'generico').toLowerCase();

  const locNameElem = document.getElementById('locName');
  const msgElem = document.getElementById('msg');
  const speakBtn = document.getElementById('speakBtn');
  const guideBtn = document.getElementById('guideBtn');
  const text3d = document.getElementById('text3d');
  const offlineNotice = document.getElementById('offlineNotice');

  // Guiones por ubicación (edítalos según tu PDF)
  const scripts = {
    auditorio: {
      title: 'Auditorio',
      short: 'Agáchate bajo una mesa robusta. Aléjate de vidrios.',
      long: 'Hola — si hay sismo: agáchate, cúbrete y afírmate. Protege cabeza y cuello, busca una mesa robusta o asiento. Luego evacúa hacia la zona segura indicada.'
    },
    pasillo: {
      title: 'Pasillo',
      short: 'Busca una columna segura y cúbrete.',
      long: 'En el pasillo: aléjate de estanterías y ventanas. Colócate junto a una columna estructural y cúbrete la cabeza con los brazos.'
    },
    sala: {
      title: 'Sala de estudio',
      short: 'Agáchate y cúbrete bajo la mesa.',
      long: 'En sala: baja tu centro de gravedad, protégete bajo la mesa y cúbrete la cabeza hasta que termine el movimiento.'
    },
    generico: {
      title: 'Ubicación genérica',
      short: 'Agáchate, cúbrete y afírmate.',
      long: 'Si no estás seguro del lugar, recuerda: agáchate, cúbrete y afírmate. Evacúa con calma cuando corresponda.'
    }
  };

  const script = scripts[loc] || scripts.generico;

  locNameElem.textContent = script.title;
  msgElem.textContent = script.short;
  text3d.setAttribute('value', script.short);

  // Síntesis de voz (no requiere mp3)
  speakBtn.addEventListener('click', e => {
    e.preventDefault();
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(script.long);
      u.lang = 'es-CL'; // o 'es-ES' si prefieres
      u.rate = 0.95;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } else {
      alert('Tu navegador no soporta síntesis de voz.');
    }
  });

  guideBtn.addEventListener('click', e => {
    e.preventDefault();
    alert(script.long);
  });

  // Estado offline en UI
  function updateOnline() {
    offlineNotice.style.display = navigator.onLine ? 'none' : 'block';
  }
  window.addEventListener('online', updateOnline);
  window.addEventListener('offline', updateOnline);
  updateOnline();
})();
