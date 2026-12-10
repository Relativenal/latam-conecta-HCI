// Cambio entre las 3 pantallas principales desde la barra inferior
function switchScreen(screenId, navButton) {
  document.querySelectorAll('.screen').forEach(screen => {
    screen.classList.remove('active');
  });
  document.getElementById(screenId).classList.add('active');

  document.querySelectorAll('.nav-item').forEach(btn => {
    btn.classList.remove('active');
  });
  if (navButton) {
    navButton.classList.add('active');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Accesibilidad: Alternar modo de lectura fácil / alto contraste
document.getElementById('btn-contrast').addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
});

// Control humano sobre alertas de IA (Descartar con posibilidad de ver feedback)
function dismissAlert(cardId) {
  const card = document.getElementById(cardId);
  if (card) {
    card.style.display = 'none';
  }
}

// Pantalla 1: Confirmar cambio de vuelo sugerido por IA
function confirmFlightChange() {
  const meta = document.querySelector('#screen-inicio .flight-meta');
  if (meta) {
    meta.innerHTML = '<span>📅 12 dic.</span> <span>🕒 9:15 am (Reprogramado)</span> <span class="badge-ok">Confirmado</span>';
  }
  dismissAlert('ai-delay-card');
  closeAllModals();
}

// Pantalla 2: Selección transparente de tarifas
function selectFare(type) {
  const basica = document.getElementById('fare-basica');
  const estandar = document.getElementById('fare-estandar');
  const feedback = document.getElementById('fare-feedback');

  if (type === 'basica') {
    basica.classList.add('selected');
    basica.setAttribute('aria-pressed', 'true');
    estandar.classList.remove('selected');
    estandar.setAttribute('aria-pressed', 'false');
    feedback.innerHTML = 'Tarifa seleccionada: <strong>Básica ($350)</strong>. No incluye equipaje de cabina ni bodega.';
  } else {
    estandar.classList.add('selected');
    estandar.setAttribute('aria-pressed', 'true');
    basica.classList.remove('selected');
    basica.setAttribute('aria-pressed', 'false');
    feedback.innerHTML = 'Tarifa seleccionada: <strong>Estándar ($450)</strong>. Incluye 1 maleta de mano (12 kg) sin cargos extra.';
  }
}

// Pantalla 2: Actualización dinámica de requisitos según destino
const destinationsData = {
  SCL: {
    city: 'Santiago - Chile',
    lang: 'Idioma: español',
    reqs: [
      '🪪 <strong>Documento:</strong> DNI vigente o Pasaporte (mín. 6 meses).',
      '📋 <strong>Aduanas:</strong> Declaración Jurada Digital SAG obligatoria.',
      '💉 <strong>Salud:</strong> Sin restricciones sanitarias vigentes.'
    ]
  },
  BOG: {
    city: 'Bogotá - Colombia',
    lang: 'Idioma: español',
    reqs: [
      '🪪 <strong>Documento:</strong> DNI vigente o Pasaporte.',
      '📲 <strong>Migración:</strong> Formulario Check-Mig 24h antes del vuelo.',
      '💉 <strong>Salud:</strong> Vacuna fiebre amarilla solo si viajas a zonas selváticas.'
    ]
  },
  MIA: {
    city: 'Miami - Estados Unidos',
    lang: 'Idioma: inglés / español',
    reqs: [
      '🛂 <strong>Documento:</strong> Pasaporte vigente + Visa americana (B1/B2).',
      '🧳 <strong>Equipaje:</strong> Líquidos en cabina máx. 100 ml en bolsa transparente.',
      '📍 <strong>Dirección:</strong> Registrar dirección de hospedaje en EE. UU.'
    ]
  }
};

function updateDestinationInfo() {
  const code = document.getElementById('route-select').value;
  const info = destinationsData[code];
  document.getElementById('dest-city').innerHTML = `<strong>${info.city}</strong>`;
  document.getElementById('dest-lang').textContent = info.lang;
  document.getElementById('req-title').textContent = `Requisitos oficiales: ${info.city}`;
  document.getElementById('req-list').innerHTML = info.reqs.map(item => `<li>${item}</li>`).join('');
}

// Pantalla 2: Validación manual de medidas de equipaje
function checkManualBag() {
  const h = Number(document.getElementById('bag-h').value);
  const w = Number(document.getElementById('bag-w').value);
  const d = Number(document.getElementById('bag-d').value);
  const result = document.getElementById('manual-result');

  if (h <= 55 && w <= 35 && d <= 25 && h > 0 && w > 0 && d > 0) {
    result.innerHTML = '<strong style="color:#0f6b38;">✓ Aprobado:</strong> Tu maleta cumple con las medidas de cabina (55×35×25 cm).';
  } else {
    result.innerHTML = '<strong style="color:#b80d2d;">⚠ Excede cabina:</strong> Deberás documentarla en bodega (Tarifa Estándar o superior).';
  }
}

// Pantalla 3: Aplicar ahorro del optimizador IA
function applyFamilySavings() {
  document.getElementById('family-extras').textContent = '$100 (Ahorro IA aplicado)';
  document.getElementById('family-total').textContent = '$1,300';
  dismissAlert('ai-optimizer-card');
  closeAllModals();
}

// Pantalla 3: Cambiar fila de asientos familiares
function changeFamilySeats(seats) {
  const container = document.getElementById('family-seats-display');
  container.innerHTML = seats.map(seat => `<div class="seat-box">${seat}</div>`).join('');
  closeAllModals();
}

// Gestión de modales
function openModal(modalId) {
  closeAllModals();
  document.getElementById('modal-backdrop').classList.remove('hidden');
  document.getElementById(modalId).classList.remove('hidden');
}

function closeAllModals() {
  document.getElementById('modal-backdrop').classList.add('hidden');
  document.querySelectorAll('.modal').forEach(m => m.classList.add('hidden'));
}