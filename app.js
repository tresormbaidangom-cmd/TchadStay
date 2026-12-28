const stays = [
  {
    id: 'terrasse-sabangali', type: 'Appartement', neighborhood: 'Sabangali',
    title: 'Appartement lumineux avec terrasse', capacity: 4, rooms: '2 chambres · 3 lits',
    price: 35000, rating: '4,92', image: 'assets/sabangali-apartment.svg',
    alt: 'Salon lumineux avec canapé et plantes'
  },
  {
    id: 'jardin-farcha', type: 'Maison', neighborhood: 'Farcha',
    title: 'Maison paisible avec jardin', capacity: 5, rooms: '3 chambres · 4 lits',
    price: 48000, rating: '4,88', image: 'assets/farcha-house.svg',
    alt: 'Maison contemporaine ouverte sur un jardin', hostContact: '+235 XX XX XX XX (coordonnées fictives)'
  },
  {
    id: 'hotel-centre', type: 'Hôtel', neighborhood: 'Centre-ville',
    title: 'Chambre élégante en centre-ville', capacity: 2, rooms: '1 chambre · 1 grand lit',
    price: 28000, rating: '4,81', image: 'assets/city-hotel.svg',
    alt: 'Chambre d’hôtel claire et élégante'
  },
  {
    id: 'studio-moursal', type: 'Appartement', neighborhood: 'Moursal',
    title: 'Studio cosy au cœur de Moursal', capacity: 2, rooms: 'Studio · 1 grand lit',
    price: 22000, rating: '4,76', image: 'assets/moursal-studio.svg',
    alt: 'Studio confortable avec un coin salon'
  },
  {
    id: 'maison-chagoua', type: 'Maison', neighborhood: 'Chagoua',
    title: 'Maison familiale et spacieuse', capacity: 6, rooms: '3 chambres · 5 lits',
    price: 42000, rating: '4,95', image: 'assets/chagoua-home.svg',
    alt: 'Intérieur chaleureux d’une maison familiale', hostContact: '+235 XX XX XX XX (coordonnées fictives)'
  },
  {
    id: 'hotel-sabangali', type: 'Hôtel', neighborhood: 'Sabangali',
    title: 'Suite confortable près du fleuve', capacity: 3, rooms: '1 chambre · 2 lits',
    price: 39000, rating: '4,86', image: 'assets/suite-sabangali.svg',
    alt: 'Suite confortable aux tons naturels'
  },
  {
    id: 'radisson-blu-demo', type: 'Hôtel', neighborhood: "N'Djamena",
    title: 'Radisson Blu', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/radisson-blu.svg',
    alt: 'Illustration fictive de façade d’hôtel moderne pour la démonstration'
  },
  {
    id: 'kempinski-demo', type: 'Hôtel', neighborhood: "N'Djamena",
    title: 'Kempinski', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/kempinski.svg',
    alt: 'Illustration fictive d’une chambre d’hôtel élégante pour la démonstration'
  },
  {
    id: 'hotel-toumai-demo', type: 'Hôtel', neighborhood: "N'Djamena",
    title: 'Hôtel Toumaï', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/hotel-toumai.svg',
    alt: 'Illustration fictive de façade d’hôtel inspirée du Sahel pour la démonstration'
  },
  {
    id: 'ledger-plaza-demo', type: 'Hôtel', neighborhood: "N'Djamena",
    title: 'Ledger Plaza', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/ledger-plaza.svg',
    alt: 'Illustration fictive d’hôtel avec piscine pour la démonstration'
  },
  {
    id: 'la-tchadienne-demo', type: 'Hôtel', neighborhood: "N'Djamena",
    title: 'La Tchadienne', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/la-tchadienne.svg',
    alt: 'Illustration fictive de pavillon hôtelier entouré de verdure pour la démonstration'
  },
  {
    id: 'moundou-logone-demo', type: 'Hôtel', neighborhood: 'Moundou',
    title: 'Hôtel Démo Logone', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 30000, rating: '4,70', image: 'assets/hotels/moundou-logone.svg',
    alt: 'Illustration fictive d’hôtel avec véranda et palmiers à Moundou'
  },
  {
    id: 'moundou-residence-demo', type: 'Hôtel', neighborhood: 'Moundou',
    title: 'Résidence Démo de Moundou', capacity: 3, rooms: 'Chambre · 2 lits',
    price: 42000, rating: '4,75', image: 'assets/hotels/moundou-residence.svg',
    alt: 'Illustration fictive d’une chambre de résidence à Moundou'
  },
  {
    id: 'abeche-ouaddai-demo', type: 'Hôtel', neighborhood: 'Abéché',
    title: 'Auberge Démo Ouaddaï', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 28000, rating: '4,65', image: 'assets/hotels/abeche-ouaddai.svg',
    alt: 'Illustration fictive d’une auberge sahélienne à Abéché'
  },
  {
    id: 'abeche-ouara-demo', type: 'Hôtel', neighborhood: 'Abéché',
    title: 'Hôtel Démo Ouara', capacity: 4, rooms: 'Chambre familiale · 2 lits',
    price: 35000, rating: '4,72', image: 'assets/hotels/abeche-ouara.svg',
    alt: 'Illustration fictive d’un hôtel avec cour ombragée à Abéché'
  }
];

const grid = document.querySelector('#listing-grid');
const emptyState = document.querySelector('#empty-state');
const resultsCount = document.querySelector('#results-count');
const bookingDialog = document.querySelector('#booking-dialog');
const hostDialog = document.querySelector('#host-dialog');
const accountDialog = document.querySelector('#account-dialog');
const termsDialog = document.querySelector('#terms-dialog');
const dateFormatter = new Intl.NumberFormat('fr-FR');
let selectedType = 'Tous';
let favoritesOnly = false;
let activeStay = null;
const favorites = new Set(JSON.parse(localStorage.getItem('tchadstay-favorites') || '[]'));

function getNightCount() {
  const start = document.querySelector('#checkin').value;
  const end = document.querySelector('#checkout').value;
  if (!start || !end) return 1;
  const nights = Math.ceil((new Date(`${end}T00:00:00`) - new Date(`${start}T00:00:00`)) / 86400000);
  return nights > 0 ? nights : 1;
}

function renderStays() {
  const district = document.querySelector('#location').value;
  const guests = Number(document.querySelector('#guests').value);
  const filtered = stays.filter((stay) =>
    (selectedType === 'Tous' || stay.type === selectedType) &&
    (!district || stay.neighborhood === district) &&
    stay.capacity >= guests &&
    (!favoritesOnly || favorites.has(stay.id))
  );

  resultsCount.textContent = `${filtered.length} logement${filtered.length === 1 ? '' : 's'}`;
  grid.innerHTML = filtered.map((stay) => `
    <article class="listing-card">
      <div class="listing-image">
        <img src="${stay.image}" alt="${stay.alt}" loading="lazy">
        <span class="badge">${stay.type}</span>
        <button class="favorite-button ${favorites.has(stay.id) ? 'is-favorite' : ''}" data-favorite="${stay.id}" aria-label="${favorites.has(stay.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}" aria-pressed="${favorites.has(stay.id)}">${favorites.has(stay.id) ? '♥' : '♡'}</button>
      </div>
      <div class="listing-info">
        <div class="listing-title-row">
          <div><h3 class="listing-title">${stay.title}</h3><p class="listing-meta">${stay.neighborhood} · ${stay.rooms}</p></div>
          <span class="rating"><span>★</span> ${stay.rating}</span>
        </div>
        <p class="listing-price"><strong>${dateFormatter.format(stay.price)} FCFA</strong> / nuit</p>
      </div>
    </article>
  `).join('');

  emptyState.hidden = filtered.length > 0;
  grid.hidden = filtered.length === 0;
  grid.querySelectorAll('.favorite-button').forEach((button) => {
    button.addEventListener('click', () => toggleFavorite(button.dataset.favorite));
  });
  grid.querySelectorAll('.listing-card').forEach((card, index) => {
    card.addEventListener('click', (event) => {
      if (!event.target.closest('.favorite-button')) openBooking(filtered[index]);
    });
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', `Voir ${filtered[index].title}`);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openBooking(filtered[index]);
      }
    });
  });
}

function toggleFavorite(id) {
  if (favorites.has(id)) favorites.delete(id);
  else favorites.add(id);
  localStorage.setItem('tchadstay-favorites', JSON.stringify([...favorites]));
  renderStays();
}

function openBooking(stay) {
  activeStay = stay;
  const nights = getNightCount();
  const start = document.querySelector('#checkin').value;
  const end = document.querySelector('#checkout').value;
  const bookingContent = document.querySelector('#booking-content');
  const isHouse = stay.type === 'Maison';
  const paymentChoices = isHouse
    ? `<div class="landlord-payment">
        <strong>Paiement à effectuer directement auprès du bailleur</strong>
        <span>Contact du bailleur (fictif) : ${stay.hostContact}</span>
        <span>Aucun paiement en ligne n’est proposé pour les maisons.</span>
      </div>`
    : `<fieldset class="payment-options">
        <legend>Choisissez un mode de paiement (démo)</legend>
        <label class="payment-option"><input type="radio" name="payment" value="place" checked> Payer sur place</label>
        <label class="payment-option"><input type="radio" name="payment" value="airtel"> Airtel Money</label>
        <label class="payment-option"><input type="radio" name="payment" value="moov"> Moov Money</label>
        <label class="payment-option"><input type="radio" name="payment" value="nita"> Nita</label>
        <label class="payment-option"><input type="radio" name="payment" value="bank"> Virement bancaire (banques du Tchad)</label>
        <p class="payment-demo-note">Options affichées pour la démonstration uniquement : aucun paiement n’est connecté.</p>
      </fieldset>`;
  bookingContent.innerHTML = `
    <img class="booking-photo" src="${stay.image}" alt="${stay.alt}">
    <div class="booking-body">
      <p class="eyebrow">${stay.type.toUpperCase()} · ${stay.neighborhood.toUpperCase()}</p>
      <h2>${stay.title}</h2>
      <p class="booking-detail">${stay.rooms} · jusqu'à ${stay.capacity} voyageurs</p>
      <div class="booking-cost"><span>${dateFormatter.format(stay.price)} FCFA × ${nights} nuit${nights > 1 ? 's' : ''}</span><strong>${dateFormatter.format(stay.price * nights)} FCFA</strong></div>
      <form id="booking-form">
        ${paymentChoices}
        <button class="primary-button" type="submit">${isHouse ? 'Envoyer une demande au bailleur' : 'Demander une réservation'}</button>
      </form>
    </div>`;
  bookingContent.querySelector('#booking-form').addEventListener('submit', confirmBooking);
  bookingDialog.showModal();
  if (start && end && new Date(end) <= new Date(start)) {
    document.querySelector('#booking-form').insertAdjacentHTML('afterbegin', '<p class="form-message">La date de départ doit être après la date d’arrivée.</p>');
  }
}

function confirmBooking(event) {
  event.preventDefault();
  const start = document.querySelector('#checkin').value;
  const end = document.querySelector('#checkout').value;
  if (start && end && new Date(end) <= new Date(start)) {
    const note = document.querySelector('#booking-form .form-message');
    if (note) note.textContent = 'La date de départ doit être après la date d’arrivée.';
    return;
  }
  const payment = activeStay.type === 'Maison'
    ? 'Paiement à effectuer directement auprès du bailleur'
    : new FormData(event.currentTarget).get('payment');
  const paymentLabels = {
    place: 'Paiement sur place',
    airtel: 'Airtel Money (non connecté)',
    moov: 'Moov Money (non connecté)',
    nita: 'Nita (non connecté)',
    bank: 'Virement bancaire (non connecté)'
  };
  const paymentText = activeStay.type === 'Maison'
    ? `${payment}. Contact du bailleur (fictif) : ${activeStay.hostContact}.`
    : `Mode choisi : ${paymentLabels[payment] || paymentLabels.place}.`;
  document.querySelector('#booking-content').innerHTML = `
    <div class="booking-confirmation">
      <div class="confirmation-icon" aria-hidden="true">✓</div>
      <p class="eyebrow">DEMANDE PRÉPARÉE</p>
      <h2>Votre séjour vous attend.</h2>
      <p>Votre demande pour <strong>${activeStay.title}</strong> est prête. ${paymentText} Dans la version complète, la disponibilité devra être confirmée par l’hôte. Aucun paiement n’a été effectué.</p>
      <button class="primary-button" id="booking-done">Continuer à explorer</button>
    </div>`;
  document.querySelector('#booking-done').addEventListener('click', () => bookingDialog.close());
}

document.querySelectorAll('.filter-chip[data-type]').forEach((button) => {
  button.addEventListener('click', () => {
    favoritesOnly = false;
    document.querySelector('#favorites-filter').classList.remove('active');
    selectedType = button.dataset.type;
    document.querySelectorAll('.filter-chip[data-type]').forEach((chip) => chip.classList.toggle('active', chip === button));
    renderStays();
  });
});

document.querySelector('#favorites-filter').addEventListener('click', (event) => {
  favoritesOnly = !favoritesOnly;
  selectedType = 'Tous';
  document.querySelectorAll('.filter-chip[data-type]').forEach((chip) => chip.classList.toggle('active', chip.dataset.type === 'Tous'));
  event.currentTarget.classList.toggle('active', favoritesOnly);
  renderStays();
});

document.querySelector('#search-button').addEventListener('click', () => {
  favoritesOnly = false;
  document.querySelector('#favorites-filter').classList.remove('active');
  renderStays();
  document.querySelector('#stays').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
document.querySelector('#reset-filters').addEventListener('click', () => {
  document.querySelector('#location').value = '';
  document.querySelector('#guests').value = '2';
  selectedType = 'Tous';
  favoritesOnly = false;
  document.querySelector('#favorites-filter').classList.remove('active');
  document.querySelectorAll('.filter-chip[data-type]').forEach((chip) => chip.classList.toggle('active', chip.dataset.type === 'Tous'));
  renderStays();
});

function showHostDialog() {
  document.querySelector('#host-message').textContent = '';
  hostDialog.showModal();
}
document.querySelector('#host-open').addEventListener('click', showHostDialog);
document.querySelector('#host-banner-open').addEventListener('click', showHostDialog);
document.querySelector('#account-open').addEventListener('click', () => accountDialog.showModal());
document.querySelector('#account-done').addEventListener('click', () => accountDialog.close());
document.querySelector('#host-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const proposal = {
    name: String(formData.get('name')).trim(),
    phone: String(formData.get('phone')).trim(),
    city: String(formData.get('city')),
    propertyType: String(formData.get('propertyType')),
    price: Number(formData.get('price')),
    submittedAt: new Date().toISOString()
  };
  const message = document.querySelector('#host-message');
  try {
    const savedProposals = JSON.parse(localStorage.getItem('tchadstay-host-proposals') || '[]');
    if (!Array.isArray(savedProposals)) throw new Error('Les propositions enregistrées ne sont pas dans un format valide.');
    savedProposals.push(proposal);
    localStorage.setItem('tchadstay-host-proposals', JSON.stringify(savedProposals));
    message.textContent = `Merci ${proposal.name} ! Votre proposition pour ${proposal.propertyType} à ${proposal.city}, au prix indicatif de ${dateFormatter.format(proposal.price)} FCFA par nuit, est enregistrée sur cet appareil. Cette démo ne l’envoie pas à l’équipe TchadStay.`;
    event.currentTarget.reset();
  } catch (error) {
    console.error('Impossible d’enregistrer la proposition de logement localement.', error);
    message.textContent = 'Impossible d’enregistrer la proposition dans ce navigateur. Vérifiez son espace de stockage et réessayez.';
  }
});
document.querySelector('#terms-open').addEventListener('click', () => termsDialog.showModal());
document.querySelector('#terms-done').addEventListener('click', () => termsDialog.close());

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);
const afterTomorrow = new Date(today);
afterTomorrow.setDate(today.getDate() + 2);
const toDateValue = (date) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
document.querySelector('#checkin').value = toDateValue(tomorrow);
document.querySelector('#checkout').value = toDateValue(afterTomorrow);
document.querySelector('#checkin').min = toDateValue(today);
document.querySelector('#checkout').min = toDateValue(tomorrow);
renderStays();
