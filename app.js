const API = 'https://cdn.jsdelivr.net/gh/akabab/superhero-api@0.3.0/api/all.json';

const heroesEl = document.getElementById('heroes');
const loadingEl = document.getElementById('loading');
const searchEl = document.getElementById('search');
const reloadBtn = document.getElementById('reload');
let heroes = [];

async function fetchHeroes(){
  loadingEl.style.display = 'block';
  loadingEl.textContent = 'Carregando...';
  heroesEl.innerHTML = '';
  try{
    const res = await fetch(API);
    if(!res.ok) throw new Error('Falha ao buscar a API');
  const data = await res.json();
  // Filtra heróis que não possuem imagem em tamanho médio
  const withImage = data.filter(h => h.images && h.images.md && h.images.md.trim() !== '');
  // Nomes a serem excluídos (case-insensitive)
  const excludeNames = new Set(['jim powell','jj powell','john wraith','sebastian shaw','ronin','mr immortal','mister zsasz','gog']);
  heroes = withImage.filter(h => !excludeNames.has(h.name.toLowerCase()));
  render(heroes);
  }catch(err){
    loadingEl.textContent = 'Erro ao carregar: ' + err.message;
  }finally{
    loadingEl.style.display = heroes.length ? 'none' : 'block';
  }
}

function render(list){
  heroesEl.innerHTML = '';
  if(!list.length){
    loadingEl.textContent = 'Nenhum herói encontrado.';
    loadingEl.style.display = 'block';
    return;
  }
  loadingEl.style.display = 'none';

  for(const h of list){
    const card = document.createElement('div');
    card.className = 'card';

    const img = document.createElement('img');
    img.src = h.images?.md || '';
    img.alt = h.name;
    img.loading = 'lazy';

    const name = document.createElement('div');
    name.className = 'name';
    name.textContent = h.name;

    card.appendChild(img);
    card.appendChild(name);
    heroesEl.appendChild(card);
  }
}

searchEl.addEventListener('input', ()=>{
  const q = searchEl.value.trim().toLowerCase();
  const filtered = heroes
    .filter(h=>h.images && h.images.md && h.images.md.trim() !== '')
    .filter(h=>h.name.toLowerCase().includes(q));
  render(filtered);
});

reloadBtn.addEventListener('click', ()=>fetchHeroes());

// inicializar
fetchHeroes();
