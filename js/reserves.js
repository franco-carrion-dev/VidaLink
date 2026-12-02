const campaigns = [
  {
    id: 'camp-1',
    title: 'Gran Campaña Solidaria Parque de la Amistad',
    date: 'Domingo 20 de octubre · 08:00 a 16:00',
    location: 'Parque de la Amistad, Santiago de Surco',
    enrolled: 68,
    goal: 100,
    joined: false
  },
  {
    id: 'camp-2',
    title: 'Campaña Universitaria PUCP — Dar es Vida',
    date: 'Jueves 24 de octubre · 09:00 a 17:00',
    location: 'Polideportivo PUCP, San Miguel',
    enrolled: 42,
    goal: 80,
    joined: false
  },
  {
    id: 'camp-3',
    title: 'Jornada Móvil Hemocentro Parque Kennedy',
    date: 'Sábado 26 de octubre · 08:30 a 15:30',
    location: 'Parque Kennedy, Miraflores',
    enrolled: 42,
    goal: 80,
    joined: false
  }
];

const campaignsGrid = document.getElementById('campaignsGrid');

function renderCampaigns() {
  campaignsGrid.innerHTML = campaigns.map((camp) => {
    const pct = Math.min(100, Math.round((camp.enrolled / camp.goal) * 100));
    return `
      <article class="campaign-card">
        <div>
          <p class="campaign-meta">${camp.date}</p>
          <h3 style="margin: 6px 0;">${camp.title}</h3>
          <p class="muted-text" style="margin-bottom: 14px;">${camp.location}</p>
          <div class="progress-meta">
            <strong>${camp.enrolled} de ${camp.goal} inscritos</strong>
            <span>${pct}%</span>
          </div>
          <div class="progress-bar">
            <div class="progress-fill" style="width: ${pct}%;"></div>
          </div>
        </div>
        <button
          type="button"
          class="btn ${camp.joined ? 'btn-outline' : 'btn-primary'} btn-full"
          data-join="${camp.id}"
          ${camp.joined ? 'disabled' : ''}
        >
          ${camp.joined ? 'Asistencia registrada' : 'Confirmar asistencia'}
        </button>
      </article>
    `;
  }).join('');
}

campaignsGrid.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-join]');
  if (!btn) return;
  const camp = campaigns.find((c) => c.id === btn.dataset.join);
  if (camp && !camp.joined) {
    camp.joined = true;
    camp.enrolled += 1;
    renderCampaigns();
  }
});

renderCampaigns();