const compatibility = {
  'O+':  { donate: 'O+, A+, B+, AB+', receive: 'O+, O−' },
  'O-':  { donate: 'Todos los grupos (Donante universal)', receive: 'O−' },
  'A+':  { donate: 'A+, AB+', receive: 'A+, A−, O+, O−' },
  'A-':  { donate: 'A+, A−, AB+, AB−', receive: 'A−, O−' },
  'B+':  { donate: 'B+, AB+', receive: 'B+, B−, O+, O−' },
  'B-':  { donate: 'B+, B−, AB+, AB−', receive: 'B−, O−' },
  'AB+': { donate: 'AB+', receive: 'Todos los grupos (Receptor universal)' },
  'AB-': { donate: 'AB+, AB−', receive: 'AB−, A−, B−, O−' }
};

let selectedRadius = '10 km';

document.getElementById('bloodGrid').addEventListener('click', (e) => {
  const btn = e.target.closest('.blood-opt');
  if (!btn) return;

  document.querySelectorAll('.blood-opt').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');

  const data = compatibility[btn.dataset.blood];
  document.getElementById('donateToText').textContent = data.donate;
  document.getElementById('receiveFromText').textContent = data.receive;
});

document.getElementById('lastDonationInput').addEventListener('change', (e) => {
  const picked = new Date(e.target.value);
  const today = new Date();
  const diffDays = Math.floor((today - picked) / (1000 * 60 * 60 * 24));
  const box = document.getElementById('eligibilityBox');

  if (Number.isNaN(diffDays)) return;

  if (diffDays >= 90) {
    box.className = 'status-box status-ok';
    box.innerHTML = `<strong>Estado orientativo: Apto para consultar nueva donación.</strong> Han transcurrido ${diffDays} días (mínimo recomendado: 90 días). Esta información no sustituye la evaluación médica presencial.`;
  } else {
    const remaining = Math.max(1, 90 - diffDays);
    box.className = 'status-box status-wait';
    box.innerHTML = `<strong>En periodo de descanso orientativo.</strong> Faltan aproximadamente ${remaining} días para completar el intervalo de 90 días. Consulta siempre con el banco de sangre.`;
  }
});

document.getElementById('availabilityToggle').addEventListener('change', (e) => {
  const label = document.getElementById('availabilityLabel');
  label.innerHTML = e.target.checked
    ? '<strong>Disponible para donar</strong> · Recibiendo alertas en tu zona'
    : '<strong>No disponible</strong> · Convocatorias pausadas temporalmente';
});

document.getElementById('radiusGroup').addEventListener('click', (e) => {
  const btn = e.target.closest('.radius-btn');
  if (!btn) return;
  document.querySelectorAll('.radius-btn').forEach((b) => b.classList.remove('active'));
  btn.classList.add('active');
  selectedRadius = btn.dataset.radius;
});

document.getElementById('savePrefsBtn').addEventListener('click', () => {
  const feedback = document.getElementById('prefsFeedback');
  feedback.textContent = `Preferencias guardadas correctamente (radio activo: ${selectedRadius}).`;
});

document.getElementById('markReadBtn').addEventListener('click', () => {
  document.querySelectorAll('#alertsList .alert-item').forEach((item) => {
    item.classList.remove('unread');
  });
  document.getElementById('unreadCount').textContent = '0';
});