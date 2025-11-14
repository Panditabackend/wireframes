// Navigation logic
const total = 14;
let idx = 1; // 1..14
const updateView = () => {
  for (let i = 1; i <= total; i++) {
    const s = document.getElementById('screen-' + i);
    if (!s) continue;
    s.classList.toggle('active', i === idx);
  }
  document.getElementById('prev').disabled = idx === 1;
  document.getElementById('next').disabled = idx === total;
  document.getElementById('pager').innerText = `Pantalla ${idx} / ${total}`;
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Render cats when screen 5 is active
  if (idx === 5) {
    renderCats();
  }
};
function nav(dir) {
  idx = Math.min(total, Math.max(1, idx + dir));
  updateView();
}
function goTo(n) {
  if (n < 1) n = 1;
  if (n > total) n = total;
  idx = n;
  updateView();
}

// All pets data
const allPetsData = {
  Nube: {
    name: 'Nube',
    type: 'Perro',
    age: '4 años',
    note: 'Esterilizada',
    image: 'img/NUBE.jpg',
    size: 'Tamaño mediano',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales • Compatible con niños',
    history: 'Rescatada en carretera. Muy cariñosa y sociable. Ideal para hogar con patio.',
  },
  Manchas: {
    name: 'Manchas',
    type: 'Perro',
    age: '2 años',
    note: 'Vacunada',
    image: 'img/MANCHAS.jpg',
    size: 'Tamaño pequeño',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales',
    history: 'Perrita muy juguetona y cariñosa. Ideal para familias.',
  },
  Roco: {
    name: 'Roco',
    type: 'Perro',
    age: '1 año',
    note: 'Cachorro',
    image: 'img/ROCO.jpg',
    size: 'Tamaño pequeño',
    health: 'Vacunas al día',
    compatible: 'Compatible con niños',
    history: 'Cachorro muy activo y juguetón. Necesita espacio para correr.',
  },
  Luna: {
    name: 'Luna',
    type: 'Perro',
    age: '3 años',
    note: 'Tímida',
    image: 'img/LUNA.jpg',
    size: 'Tamaño mediano',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales',
    history: 'Perrita tímida pero muy cariñosa cuando gana confianza. Ideal para hogares tranquilos.',
  },
  Max: {
    name: 'Max',
    type: 'Perro',
    age: '3 años',
    note: 'Vacunado y esterilizado',
    image: 'img/ANIMAL1.jpg',
    size: 'Tamaño mediano',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales • Compatible con niños',
    history: 'Perro muy amigable y leal. Perfecto para familias activas.',
  },
  Toby: {
    name: 'Toby',
    type: 'Perro',
    age: '5 años',
    note: 'Vacunado y esterilizado',
    image: 'img/ANIMAL3.jpg',
    size: 'Tamaño grande',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales',
    history: 'Perro adulto muy tranquilo y obediente. Ideal para personas mayores.',
  },
  Bella: {
    name: 'Bella',
    type: 'Perro',
    age: '1 año',
    note: 'Esterilizada',
    image: 'img/ANIMAL4.jpg',
    size: 'Tamaño pequeño',
    health: 'Vacunas al día',
    compatible: 'Compatible con niños',
    history: 'Perrita joven muy cariñosa y juguetona. Perfecta para familias con niños.',
  },
  Michi: {
    name: 'Michi',
    type: 'Gato',
    age: '2 años',
    note: 'Esterilizado',
    image: 'img/GATO1.jpg',
    size: 'Tamaño mediano',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros gatos',
    history: 'Gato muy juguetón y cariñoso. Le encanta jugar y recibir mimos. Ideal para familias.',
  },
  Simba: {
    name: 'Simba',
    type: 'Gato',
    age: '4 años',
    note: 'Vacunado y esterilizado',
    image: 'img/GATO2.jpg',
    size: 'Tamaño grande',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales',
    history: 'Gato tranquilo y amigable. Perfecto para hogares con otras mascotas.',
  },
  LunaCat: {
    name: 'Luna',
    type: 'Gato',
    age: '1 año',
    note: 'Esterilizada',
    image: 'img/GATO3.jpg',
    size: 'Tamaño pequeño',
    health: 'Vacunas al día',
    compatible: 'Compatible con niños',
    history: 'Gatita joven muy activa y juguetona. Ideal para familias con niños.',
  },
  Tom: {
    name: 'Tom',
    type: 'Gato',
    age: '3 años',
    note: 'Vacunado',
    image: 'img/GATO4.jpg',
    size: 'Tamaño mediano',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros gatos',
    history: 'Gato independiente pero cariñoso. Perfecto para personas que buscan compañía tranquila.',
  },
  Mimi: {
    name: 'Mimi',
    type: 'Gato',
    age: '2 años',
    note: 'Esterilizada',
    image: 'img/GATO5.jpg',
    size: 'Tamaño pequeño',
    health: 'Vacunas al día',
    compatible: 'Compatible con otros animales',
    history: 'Gatita muy dulce y cariñosa. Le encanta estar cerca de las personas.',
  },
};

// Populate sample lists
const featuredData = [
  { id: 1, name: 'Nube', type: 'Perro', age: '4 años', note: 'Esterilizada', image: 'img/NUBE.jpg' },
  { id: 2, name: 'Manchas', type: 'Perro', age: '2 años', note: 'Vacunada', image: 'img/MANCHAS.jpg' },
  { id: 3, name: 'Roco', type: 'Perro', age: '1 año', note: 'Cachorro', image: 'img/ROCO.jpg' },
  { id: 4, name: 'Luna', type: 'Perro', age: '3 años', note: 'Tímida', image: 'img/LUNA.jpg' },
];
function renderFeatured() {
  const f = document.getElementById('featured');
  f.innerHTML = '';
  featuredData.forEach((p) => {
    const div = document.createElement('div');
    div.className = 'pet-card';
    div.innerHTML = `<img src="${p.image}" alt="${p.name}">
        <div class="info"><strong>${p.name}</strong><div class="muted">${p.age} • ${p.note}</div><div style="height:8px"></div>
        <div style="display:flex;gap:6px"><button class="btn primary" onclick="showPetProfile('${p.name}')">Ver</button><button class="btn ghost" onclick="alert('Guardado en favoritos (simulado)')">Favorito</button></div></div>`;
    f.appendChild(div);
  });
}

function renderResults() {
  const r = document.getElementById('results');
  r.innerHTML = '';
  const resultData = [
    { image: 'img/ANIMAL1.jpg', name: 'Max', age: '3 años', note: 'Vacunado y esterilizado' },
    { image: 'img/ANIMAL2.jpeg', name: 'Luna', age: '2 años', note: 'Esterilizada' },
    { image: 'img/ANIMAL3.jpg', name: 'Toby', age: '5 años', note: 'Vacunado y esterilizado' },
    { image: 'img/ANIMAL4.jpg', name: 'Bella', age: '1 año', note: 'Esterilizada' },
  ];
  resultData.forEach((pet) => {
    const div = document.createElement('div');
    div.className = 'pet-card';
    div.innerHTML = `<img src="${pet.image}" alt="${pet.name}">
      <div class="info"><strong>${pet.name}</strong><div class="muted">${pet.age} • ${pet.note}</div>
      <div style="height:8px"></div><div style="display:flex;gap:6px"><button class="btn primary" onclick="showPetProfile('${pet.name}')">Ver</button><button class="btn ghost" onclick="alert('Compartido (simulado)')">Compartir</button></div></div>`;
    r.appendChild(div);
  });
}

function renderCats() {
  const catsGrid = document.getElementById('cats-grid');
  if (!catsGrid) return;
  catsGrid.innerHTML = '';

  const catsData = [
    { key: 'Michi', name: 'Michi', age: '2 años', note: 'Esterilizado', image: 'img/GATO1.jpg' },
    { key: 'Simba', name: 'Simba', age: '4 años', note: 'Vacunado y esterilizado', image: 'img/GATO2.jpg' },
    { key: 'LunaCat', name: 'Luna', age: '1 año', note: 'Esterilizada', image: 'img/GATO3.jpg' },
    { key: 'Tom', name: 'Tom', age: '3 años', note: 'Vacunado', image: 'img/GATO4.jpg' },
    { key: 'Mimi', name: 'Mimi', age: '2 años', note: 'Esterilizada', image: 'img/GATO5.jpg' },
  ];

  catsData.forEach((cat) => {
    const div = document.createElement('div');
    div.className = 'pet-card';
    const imgStyle = cat.key === 'Simba' ? 'style="object-position: center top;"' : '';
    div.innerHTML = `<img src="${cat.image}" alt="${cat.name}" ${imgStyle}>
        <div class="info"><strong>${cat.name}</strong><div class="muted">${cat.age} • ${cat.note}</div><div style="height:8px"></div>
        <div style="display:flex;gap:6px"><button class="btn primary" onclick="showPetProfile('${cat.key}')">Ver</button><button class="btn ghost" onclick="alert('Guardado en favoritos (simulado)')">Favorito</button></div></div>`;
    catsGrid.appendChild(div);
  });

function showPetProfile(petName) {
  const pet = allPetsData[petName];
  if (!pet) {
    alert('Mascota no encontrada');
    return;
  }

  // Update screen 7 with pet data
  document.getElementById('s7').textContent = `Ficha: ${pet.name}`;
  const screen7 = document.getElementById('screen-7');
  const img = screen7.querySelector('img');
  const infoDiv = screen7.querySelector('div[style*="flex:1"] .muted');
  const historyP = screen7.querySelector('div[style*="flex:1"] p.muted');

  img.src = pet.image;
  img.alt = pet.name;
  if (petName === 'Simba') {
    img.style.objectPosition = 'center top';
  } else {
    img.style.objectPosition = '';
  }
  infoDiv.textContent = `${pet.age} • ${pet.size} • ${pet.note} • ${pet.health} • ${pet.compatible}`;
  historyP.textContent = `Historia: ${pet.history}`;

  goTo(7);
}

function applyFilter(tag) {
  alert('Filtro aplicado: ' + tag + ' (simulado)');
  goTo(6);
}

function submitAdoption() {
  // basic validation
  const name = document.getElementById('ad-name').value.trim();
  if (!name) {
    alert('Por favor indica tu nombre');
    return;
  }
  alert('Solicitud enviada (simulado).');
  goTo(9);
}

function savePet() {
  const pname = document.getElementById('pet-name').value.trim();
  if (!pname) {
    alert('Ingresa nombre de la mascota');
    return;
  }
  alert('Mascota registrada (simulado): ' + pname);
  goTo(11);
}

function approveRequest(btn) {
  const li = btn.closest('li');
  if (!li) return;
  li.querySelector('.muted').innerText = 'Aprobado • ' + new Date().toLocaleDateString();
  alert('Solicitud aprobada (simulado)');
}
function rejectRequest(btn) {
  const li = btn.closest('li');
  if (!li) return;
  li.querySelector('.muted').innerText = 'Rechazado • ' + new Date().toLocaleDateString();
  alert('Solicitud rechazada (simulado)');
}

// init
document.addEventListener('DOMContentLoaded', () => {
  renderFeatured();
  renderResults();
  renderCats();
  updateView();
});

