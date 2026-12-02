const centers = [
  {
    id: 'c1',
    name: 'Hospital Nacional Dos de Mayo',
    shortName: 'Dos de Mayo',
    district: 'Cercado de Lima',
    address: 'Av. Miguel Grau 1300, Cercado de Lima',
    hours: 'Lun a Dom · 07:00 - 18:00 (Urgencias 24 h)',
    tag: 'Habilitado · MINSA',
    demand: 'O+ y O− (Alta demanda)',
    route: '3.5 km · 18 min en auto vía Av. Grau',
    openNow: true,
    path: 'M 48 140 Q 170 125 225 80 T 340 42'
  },
  {
    id: 'c2',
    name: 'Centro de Hemoterapia San Miguel',
    shortName: 'San Miguel',
    district: 'San Miguel',
    address: 'Av. La Marina 2040, San Miguel',
    hours: 'Lun a Dom · 07:00 - 18:00',
    tag: 'Oficial · MINSA',
    demand: 'O+ y O− (Cirugía de emergencia)',
    route: '1.8 km · 12 min en auto vía Av. La Marina',
    openNow: true,
    path: 'M 48 140 Q 120 110 210 100 T 340 48'
  },
  {
    id: 'c3',
    name: 'Hospital Nacional Edgardo Rebagliati Martins',
    shortName: 'Rebagliati',
    district: 'Jesús María',
    address: 'Av. Edgardo Rebagliati 490, Jesús María',
    hours: 'Lun a Sáb · 07:00 - 17:00',
    tag: 'Habilitado · EsSalud',
    demand: 'O− y A+ (Alta demanda)',
    route: '3.8 km · 16 min en auto vía Av. Salaverry',
    openNow: true,
    path: 'M 48 140 Q 140 65 250 85 T 340 42'
  },
  {
    id: 'c4',
    name: 'Instituto Nacional de Salud del Niño (INSN)',
    shortName: 'INSN San Borja',
    district: 'San Borja',
    address: 'Av. Javier Prado Este 3101, San Borja',
    hours: 'Lun a Dom · 08:00 - 16:30',
    tag: 'Instituto Especializado',
    demand: 'O+ y plaquetas por aféresis',
    route: '2.1 km · 12 min en auto vía Av. Javier Prado',
    openNow: true,
    path: 'M 48 140 Q 200 135 280 95 T 340 44'
  },
  {
    id: 'c5',
    name: 'Instituto Nacional de Enfermedades Neoplásicas (INEN)',
    shortName: 'INEN Surquillo',
    district: 'Surquillo',
    address: 'Av. Angamos Este 2520, Surquillo',
    hours: 'Lun a Vie · 07:30 - 15:30',
    tag: 'Banco Especializado',
    demand: 'Plaquetas y sangre total',
    route: '5.4 km · 20 min en auto vía Av. Angamos',
    openNow: false,
    path: 'M 48 140 Q 180 150 265 110 T 340 50'
  }
];

let selectedId = 'c1';

const listEl = document.getElementById('centersList');
const districtEl = document.getElementById('centerDistrict');
const searchEl = document.getElementById('centerSearch');
const openOnlyEl = document.getElementById('openNowOnly');
const routeStatus = document.getElementById('routeStatus');

function renderCenters() {
  const query = searchEl.value.trim().toLowerCase();
  const filtered = centers.filter((c) => {
    const byDistrict = districtEl.value === 'ALL' || c.district === districtEl.value;
    const byQuery = !query || c.name.toLowerCase().includes(query) || c.district.toLowerCase().includes(query);
    const byOpen = !openOnlyEl.checked || c.openNow;
    return byDistrict && byQuery && byOpen;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = '<p class="muted-text">No se encontraron centros con los criterios ingresados.</p>';
    return;
  }

  listEl.innerHTML = filtered.map((c) => `
    <button type="button" class="center-item ${c.id === selectedId ? 'active' : ''}" data-center="${c.id}">
      <span class="badge ${c.openNow ? 'badge-green' : 'badge-neutral'}">${c.openNow ? 'Abierto hoy' : 'Horario regular'}</span>
      <h3>${c.name}</h3>
      <p>${c.address}</p>
      <p>${c.hours}</p>
    </button>
  `).join('');
}

function showDetail(id) {
  const center = centers.find((c) => c.id === id);
  if (!center) return;

  selectedId = id;
  document.getElementById('detailTag').textContent = center.tag;
  document.getElementById('detailName').textContent = center.name;
  document.getElementById('detailAddress').textContent = center.address;
  document.getElementById('detailHours').innerHTML = `<strong>Horario:</strong> ${center.hours}`;
  document.getElementById('detailDemand').innerHTML = `<strong>Mayor demanda hoy:</strong> ${center.demand}`;
  document.getElementById('detailRoute').innerHTML = `<strong>Ruta estimada:</strong> ${center.route}`;
  document.getElementById('routePinDest').textContent = center.shortName;
  document.getElementById('routePath').setAttribute('d', center.path);
  routeStatus.textContent = '';
  renderCenters();
}

listEl.addEventListener('click', (e) => {
  const item = e.target.closest('[data-center]');
  if (item) showDetail(item.dataset.center);
});

document.getElementById('startRouteBtn').addEventListener('click', () => {
  const current = centers.find((c) => c.id === selectedId);
  if (current) {
    routeStatus.textContent = `Ruta preparada hacia ${current.name} (${current.address}). Recuerda llevar tu DNI vigente.`;
  }
});

[districtEl, openOnlyEl].forEach((el) => el.addEventListener('change', renderCenters));
searchEl.addEventListener('input', renderCenters);

renderCenters();
showDetail(selectedId);