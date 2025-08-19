/*
 * JavaScript for the Sold properties page.
 * Ce script charge le fichier JSON des biens vendus et les affiche
 * dynamiquement. En cas d’échec (accès file://), les données par défaut
 * ci‑dessous seront utilisées.
 */

document.addEventListener('DOMContentLoaded', () => {
  loadSoldProperties();
});

function loadSoldProperties() {
  // Utiliser un chemin relatif commençant par ./ pour GitHub Pages
  fetch('./data/sold_properties.json')
    .then(response => {
      if (!response.ok) throw new Error('Erreur chargement JSON');
      return response.json();
    })
    .then(props => {
      renderSoldProperties(props);
    })
    .catch(err => {
      console.warn('Utilisation des données par défaut pour les biens vendus', err);
      renderSoldProperties(DEFAULT_SOLD_PROPERTIES);
    });
}

function renderSoldProperties(properties) {
  const list = document.getElementById('sold-property-list');
  properties.forEach(prop => {
    const card = createPropertyCard(prop);
    list.appendChild(card);
  });
}

// Réutilisation de la fonction createPropertyCard de main.js
function createPropertyCard(prop) {
  const card = document.createElement('article');
  card.className = 'property-card';
  const img = document.createElement('img');
  // Préfixe ./ pour un chemin relatif correct sur GitHub Pages
  img.src = `./images/${prop.image}`;
  img.alt = prop.title;
  img.className = 'property-image';
  card.appendChild(img);
  const content = document.createElement('div');
  content.className = 'property-content';
  const price = document.createElement('div');
  price.className = 'property-price';
  price.textContent = prop.price;
  content.appendChild(price);
  const title = document.createElement('h3');
  title.textContent = prop.title;
  content.appendChild(title);
  const meta = document.createElement('div');
  meta.className = 'property-meta';
  const area = document.createElement('span');
  area.textContent = prop.area;
  meta.appendChild(area);
  if (prop.rooms && prop.rooms !== '0') {
    const rooms = document.createElement('span');
    rooms.textContent = prop.rooms;
    meta.appendChild(rooms);
  }
  if (prop.bedrooms && prop.bedrooms !== '0') {
    const bedrooms = document.createElement('span');
    bedrooms.textContent = prop.bedrooms;
    meta.appendChild(bedrooms);
  }
  content.appendChild(meta);
  const desc = document.createElement('p');
  desc.className = 'property-description';
  desc.textContent = prop.description;
  content.appendChild(desc);
  card.appendChild(content);
  return card;
}

const DEFAULT_SOLD_PROPERTIES = [
  {
    id: 1,
    title: 'Maison provençale vendue – Sanary‑sur‑Mer',
    price: 'Vendu',
    area: '90 m²',
    rooms: '4 pièces',
    bedrooms: '3 chambres',
    description: 'Cette charmante maison provençale proche du centre de Sanary a été vendue par nos soins. Idéalement située à deux pas du port.',
    image: 'sold1.jpg'
  },
  {
    id: 2,
    title: 'Appartement moderne vendu – Six‑Fours',
    price: 'Vendu',
    area: '65 m²',
    rooms: '3 pièces',
    bedrooms: '2 chambres',
    description: 'Bel appartement moderne avec balcon situé à Six‑Fours‑les‑Plages. Appartement lumineux désormais vendu.',
    image: 'sold2.jpg'
  },
  {
    id: 3,
    title: 'Garage vendu – Sanary‑sur‑Mer',
    price: 'Vendu',
    area: '12 m²',
    rooms: '0',
    bedrooms: '0',
    description: 'Grand garage fermé avec mezzanine vendu rapidement grâce à MG IMMO 83.',
    image: 'sold3.jpg'
  }
];