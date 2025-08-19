/*
 * Main JavaScript for dynamic behaviour.
 * This script fetches the list of properties from the JSON file and
 * generates property cards on the fly. By externalising the data in
 * JSON, the site can be automatically updated by replacing the file
 * without touching the HTML. For a fully automated solution, a server‑side
 * scraper could update the JSON based on the original MG IMMO site.
 */

document.addEventListener('DOMContentLoaded', () => {
  loadProperties();
});

/**
 * Fetch property data from the JSON file and render cards.
 */
function loadProperties() {
  // GitHub Pages déploie le site dans un sous‑dossier (nom du dépôt)
  // Nous préfixons le chemin par ./ pour qu’il soit résolu correctement
  fetch('./data/properties.json')
    .then(response => {
      if (!response.ok) {
        throw new Error('Impossible de charger les données');
      }
      return response.json();
    })
    .then(properties => {
      renderProperties(properties);
    })
    .catch(error => {
      console.warn('Impossible de charger le fichier JSON. Utilisation des données intégrées.', error);
      // Utilisation d'une liste de propriétés par défaut si le chargement échoue (par exemple en mode file://)
      renderProperties(DEFAULT_PROPERTIES);
    });
}

/**
 * Rendre la liste des propriétés dans l’interface.
 * @param {Array<Object>} properties
 */
function renderProperties(properties) {
  const list = document.getElementById('property-list');
  properties.forEach(prop => {
    const card = createPropertyCard(prop);
    list.appendChild(card);
  });
}

/*
 * Données intégrées servant de repli si le chargement du JSON échoue. Pour
 * conserver la synchronisation avec le fichier JSON, copiez les valeurs
 * depuis data/properties.json lorsque vous mettez à jour les annonces.
 */
const DEFAULT_PROPERTIES = [
  {
    id: 1,
    title: 'Appartement T2 - LE BRUSC',
    price: '269 000 €',
    area: '36 m²',
    rooms: '2 pièces',
    bedrooms: '1 chambre',
    description: 'LE BRUSC, SIX FOURS, T2 VUE MER IMPRENABLE PLAGE DU CROS, magnifique T2 vue mer entièrement rénové, face à la plage du Cros.',
    image: 'property1.jpg'
  },
  {
    id: 2,
    title: 'Appartement T2 - LE BRUSC',
    price: '319 000 €',
    area: '45 m²',
    rooms: '2 pièces',
    bedrooms: '1 chambre',
    description: 'Cœur du Brusc. Bel appartement de type 2 + coin nuit dans une petite résidence sécurisée au calme, proche port et commerces.',
    image: 'property5.jpg'
  },
  {
    id: 3,
    title: 'Appartement T3 - SANARY',
    price: '339 000 €',
    area: '80 m²',
    rooms: '3 pièces',
    bedrooms: '2 chambres',
    description: 'Urgent! Sanary T3/4 vue mer, dernier étage neuf. Appartement traversant exposé sud, idéal à visiter rapidement.',
    image: 'property3.jpg'
  },
  {
    id: 4,
    title: 'Maison de plain pied - SANARY',
    price: '495 000 €',
    area: '100 m²',
    rooms: '4 pièces',
    bedrooms: '3 chambres',
    description: 'Urgent! Sanary maison T4 de plain pied avec jardin arboré, idéalement placée proche commerces et centre ville.',
    image: 'property2.jpg'
  },
  {
    id: 5,
    title: 'Maison de plain pied - SIX FOURS LES PLAGES',
    price: '595 000 €',
    area: '105 m²',
    rooms: '4 pièces',
    bedrooms: '3 chambres',
    description: 'Six Fours Les Plages, réelle affaire ! Maison T4 indépendante de plain pied sur terrain plat d\'environ 600 m².',
    image: 'property2.jpg'
  },
  {
    id: 6,
    title: 'Garage - SANARY',
    price: 'N.C.',
    area: '12 m²',
    rooms: '0',
    bedrooms: '0',
    description: 'Exclusivité MG IMMO Sanary : grand garage fermé avec mezzanine à vendre à 10 mn à pied du centre‑ville dans une résidence calme.',
    image: 'property4.jpg'
  }
];

/**
 * Create a DOM element representing a property card.
 *
 * @param {Object} prop Property object containing title, price, area, rooms, bedrooms, description and image.
 * @returns {HTMLElement} The constructed card element.
 */
function createPropertyCard(prop) {
  const card = document.createElement('article');
  card.className = 'property-card';

  // Image
  const img = document.createElement('img');
  // Préfixe ./ pour un chemin relatif correct sur GitHub Pages
  img.src = `./images/${prop.image}`;
  img.alt = prop.title;
  img.className = 'property-image';
  card.appendChild(img);

  // Content container
  const content = document.createElement('div');
  content.className = 'property-content';

  // Price
  const price = document.createElement('div');
  price.className = 'property-price';
  price.textContent = prop.price;
  content.appendChild(price);

  // Title
  const title = document.createElement('h3');
  title.textContent = prop.title;
  content.appendChild(title);

  // Meta data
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

  // Description
  const desc = document.createElement('p');
  desc.className = 'property-description';
  desc.textContent = prop.description;
  content.appendChild(desc);

  // Details button
  const btn = document.createElement('a');
  btn.href = '#';
  btn.className = 'btn btn-secondary';
  btn.textContent = 'Plus de détails';
  content.appendChild(btn);

  card.appendChild(content);
  return card;
}