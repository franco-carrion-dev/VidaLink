let requests = [
  {
    id: 'SOL-2026-9041',
    hospital: 'Hospital Nacional Dos de Mayo',
    district: 'Cercado de Lima',
    bloodType: 'O+',
    urgency: 'Código Rojo',
    context: 'Cirugía cardiovascular de emergencia · Pabellón UCI-C · Glóbulos rojos.',
    unitsNeeded: 3,
    unitsCovered: 1,
    status: 'Activa'
  },
  {
    id: 'SOL-2026-9042',
    hospital: 'Hospital Edgardo Rebagliati Martins',
    district: 'Jesús María',
    bloodType: 'O-',
    urgency: 'Prioridad Alta',
    context: 'Unidad oncológica · Requerimiento de plaquetas por aféresis.',
    unitsNeeded: 2,
    unitsCovered: 0,
    status: 'Activa'
  },
  {
    id: 'SOL-2026-9043',
    hospital: 'Clínica San Pablo Surco',
    district: 'Santiago de Surco',
    bloodType: 'O+',
    urgency: 'Código Rojo',
    context: 'Servicio de traumatología · Reposición prioritaria de reserva.',
    unitsNeeded: 2,
    unitsCovered: 1,
    status: 'Activa'
  },
  {
    id: 'SOL-2026-9044',
    hospital: 'Instituto Nacional de Enfermedades Neoplásicas',
    district: 'Surquillo',
    bloodType: 'A+',
    urgency: 'Programada',
    context: 'Banco de sangre general para tratamiento oncológico regular.',
    unitsNeeded: 4,
    unitsCovered: 2,
    status: 'Activa'
  },
  {
    id: 'SOL-2026-9038',
    hospital: 'Instituto Nacional de Salud del Niño',
    district: 'San Borja',
    bloodType: 'A+',
    urgency: 'Prioridad Alta',
    context: 'Atención pediátrica cubierta mediante donantes voluntarios.',
    unitsNeeded: 2,
    unitsCovered: 2,
    status: 'Atendida'
  }
];

let activeStatus = 'Activa';

const grid = document.getElementById('requestsGrid');
const filterBlood = document.getElementById('filterBlood');
const filterDistrict = document.getElementById('filterDistrict');
const filterUrgency = document.getElementById('filterUrgency');
const tabActive = document.getElementById('tabActive');
const tabClosed = document.getElementById('tabClosed');

function renderRequests() {
  document.getElementById('countActive').textContent = requests.filter((r) => r.status === 'Activa').length;
  document.getElementById('countClosed').textContent = requests.filter((r) => r.status === 'Atendida').length;

  const filtered = requests.filter((req) => {
    const byStatus = req.status === activeStatus;
    const byBlood = filterBlood.value === 'ALL' || req.bloodType === filterBlood.value;
    const byDistrict = filterDistrict.value === 'ALL' || req.district === filterDistrict.value;
    const byUrgency = filterUrgency.value === 'ALL' || req.urgency === filterUrgency.value;
    return byStatus && byBlood && byDistrict && byUrgency;
  });

  if (filtered.length === 0) {
    grid.innerHTML = '<p class="muted-text">No hay solicitudes que coincidan con los filtros seleccionados.</p>';
    return;
  }

  grid.innerHTML = filtered.map((req) => {
    const pct = Math.min(100, Math.round((req.unitsCovered / req.unitsNeeded) * 100));
    const badgeClass = req.urgency === 'Código Rojo' ? 'badge-red' : 'badge-blue';
    const isClosed = req.status === 'Atendida';

    return `
      <article class="request-card ${isClosed ? 'is-closed' : ''}">
        <div>
          <div class="request-top">
            <span class="badge ${badgeClass}">${req.urgency}</span>
            <span class="muted-text">#${req.id} · ${req.district}</span>
          </div>
          <h3 style="margin: 10px 0 12px;">${req.hospital}</h3>
          <div class="blood-row" style="margin-bottom: 14px;">
            <div class="blood-box">${req.bloodType}</div>
            <p>${req.context}</p>
          </div>
          <div class="progress-meta">
            <strong>${req.unitsCovered} de ${req.unitsNeeded} unidades cubiertas</strong>
            <span>${pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill ${isClosed ? 'is-green' : ''}" style="width: ${pct}%;"></div>
          </div>
        </div>

        <div class="card-actions-row">
          ${!isClosed ? `
            <button type="button" class="btn btn-primary btn-sm" data-help="${req.id}">Quiero ayudar</button>
            <button type="button" class="btn btn-outline btn-sm" data-close="${req.id}">Marcar atendida</button>
            <a href="centers.html" class="btn btn-outline btn-sm">Ver centro</a>
          ` : `
            <span class="badge badge-green">Solicitud atendida</span>
          `}
        </div>
      </article>
    `;
  }).join('');
}

grid.addEventListener('click', (e) => {
  const helpBtn = e.target.closest('[data-help]');
  const closeBtn = e.target.closest('[data-close]');

  if (helpBtn) {
    const item = requests.find((r) => r.id === helpBtn.dataset.help);
    if (item && item.unitsCovered < item.unitsNeeded) {
      item.unitsCovered += 1;
      if (item.unitsCovered >= item.unitsNeeded) {
        item.status = 'Atendida';
      }
      renderRequests();
    }
  }

  if (closeBtn) {
    const item = requests.find((r) => r.id === closeBtn.dataset.close);
    if (item && window.confirm(`¿Confirmas marcar como atendida la solicitud #${item.id}?`)) {
      item.status = 'Atendida';
      renderRequests();
    }
  }
});

document.getElementById('newRequestForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const hospValue = document.getElementById('reqHospital').value;
  if (!hospValue) return;

  const [hospital, district] = hospValue.split('|');
  const newItem = {
    id: `SOL-2026-${Math.floor(9050 + Math.random() * 900)}`,
    hospital,
    district,
    bloodType: document.getElementById('reqBlood').value,
    urgency: document.getElementById('reqUrgency').value,
    context: document.getElementById('reqContext').value.trim(),
    unitsNeeded: parseInt(document.getElementById('reqUnits').value, 10) || 2,
    unitsCovered: 0,
    status: 'Activa'
  };

  requests.unshift(newItem);
  activeStatus = 'Activa';
  tabActive.classList.add('active');
  tabClosed.classList.remove('active');
  renderRequests();

  const feedback = document.getElementById('requestFeedback');
  feedback.textContent = `Solicitud #${newItem.id} publicada correctamente para ${hospital}.`;
  e.target.reset();
});

[filterBlood, filterDistrict, filterUrgency].forEach((el) => {
  el.addEventListener('change', renderRequests);
});

tabActive.addEventListener('click', () => {
  activeStatus = 'Activa';
  tabActive.classList.add('active');
  tabClosed.classList.remove('active');
  renderRequests();
});

tabClosed.addEventListener('click', () => {
  activeStatus = 'Atendida';
  tabClosed.classList.add('active');
  tabActive.classList.remove('active');
  renderRequests();
});

renderRequests();