const stays = [
  {
    id: 'terrasse-sabangali', type: 'Appartement', neighborhood: 'Sabangali', city: "N'Djamena",
    title: 'Appartement lumineux avec terrasse', capacity: 4, rooms: '2 chambres · 3 lits',
    price: 35000, rating: '4,92', image: 'assets/sabangali-apartment.svg',
    alt: 'Salon lumineux avec canapé et plantes'
  },
  {
    id: 'jardin-farcha', type: 'Maison', neighborhood: 'Farcha', city: "N'Djamena",
    title: 'Maison paisible avec jardin', capacity: 5, rooms: '3 chambres · 4 lits',
    price: 48000, rating: '4,88', image: 'assets/farcha-house.svg',
    alt: 'Maison contemporaine ouverte sur un jardin', hostContact: '+235 XX XX XX XX (coordonnées fictives)'
  },
  {
    id: 'hotel-centre', type: 'Hôtel', neighborhood: 'Centre-ville', city: "N'Djamena",
    title: 'Chambre élégante en centre-ville', capacity: 2, rooms: '1 chambre · 1 grand lit',
    price: 28000, rating: '4,81', image: 'assets/city-hotel.svg',
    alt: 'Chambre d’hôtel claire et élégante'
  },
  {
    id: 'studio-moursal', type: 'Appartement', neighborhood: 'Moursal', city: "N'Djamena",
    title: 'Studio cosy au cœur de Moursal', capacity: 2, rooms: 'Studio · 1 grand lit',
    price: 22000, rating: '4,76', image: 'assets/moursal-studio.svg',
    alt: 'Studio confortable avec un coin salon'
  },
  {
    id: 'maison-chagoua', type: 'Maison', neighborhood: 'Chagoua', city: "N'Djamena",
    title: 'Maison familiale et spacieuse', capacity: 6, rooms: '3 chambres · 5 lits',
    price: 42000, rating: '4,95', image: 'assets/chagoua-home.svg',
    alt: 'Intérieur chaleureux d’une maison familiale', hostContact: '+235 XX XX XX XX (coordonnées fictives)'
  },
  {
    id: 'hotel-sabangali', type: 'Hôtel', neighborhood: 'Sabangali', city: "N'Djamena",
    title: 'Suite confortable près du fleuve', capacity: 3, rooms: '1 chambre · 2 lits',
    price: 39000, rating: '4,86', image: 'assets/suite-sabangali.svg',
    alt: 'Suite confortable aux tons naturels'
  },
  {
    id: 'radisson-blu-demo', type: 'Hôtel', neighborhood: "N'Djamena", city: "N'Djamena",
    title: 'Radisson Blu', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/radisson-blu.svg',
    alt: 'Illustration fictive de façade d’hôtel moderne pour la démonstration'
  },
  {
    id: 'kempinski-demo', type: 'Hôtel', neighborhood: "N'Djamena", city: "N'Djamena",
    title: 'Kempinski', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/kempinski.svg',
    alt: 'Illustration fictive d’une chambre d’hôtel élégante pour la démonstration'
  },
  {
    id: 'hotel-toumai-demo', type: 'Hôtel', neighborhood: "N'Djamena", city: "N'Djamena",
    title: 'Hôtel Toumaï', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/hotel-toumai.svg',
    alt: 'Illustration fictive de façade d’hôtel inspirée du Sahel pour la démonstration'
  },
  {
    id: 'ledger-plaza-demo', type: 'Hôtel', neighborhood: "N'Djamena", city: "N'Djamena",
    title: 'Ledger Plaza', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/ledger-plaza.svg',
    alt: 'Illustration fictive d’hôtel avec piscine pour la démonstration'
  },
  {
    id: 'la-tchadienne-demo', type: 'Hôtel', neighborhood: "N'Djamena", city: "N'Djamena",
    title: 'La Tchadienne', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 50000, rating: '4,80', image: 'assets/hotels/la-tchadienne.svg',
    alt: 'Illustration fictive de pavillon hôtelier entouré de verdure pour la démonstration'
  },
  {
    id: 'moundou-logone-demo', type: 'Hôtel', neighborhood: 'Moundou', city: 'Moundou',
    title: 'Hôtel Démo Logone', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 30000, rating: '4,70', image: 'assets/hotels/moundou-logone.svg',
    alt: 'Illustration fictive d’hôtel avec véranda et palmiers à Moundou'
  },
  {
    id: 'moundou-residence-demo', type: 'Hôtel', neighborhood: 'Moundou', city: 'Moundou',
    title: 'Résidence Démo de Moundou', capacity: 3, rooms: 'Chambre · 2 lits',
    price: 42000, rating: '4,75', image: 'assets/hotels/moundou-residence.svg',
    alt: 'Illustration fictive d’une chambre de résidence à Moundou'
  },
  {
    id: 'abeche-ouaddai-demo', type: 'Hôtel', neighborhood: 'Abéché', city: 'Abéché',
    title: 'Auberge Démo Ouaddaï', capacity: 2, rooms: 'Chambre · 1 grand lit',
    price: 28000, rating: '4,65', image: 'assets/hotels/abeche-ouaddai.svg',
    alt: 'Illustration fictive d’une auberge sahélienne à Abéché'
  },
  {
    id: 'abeche-ouara-demo', type: 'Hôtel', neighborhood: 'Abéché', city: 'Abéché',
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
const stayDateFormatter = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
const cities = new Set(["N'Djamena", 'Moundou', 'Abéché']);
let selectedType = 'Tous';
let favoritesOnly = false;
let activeStay = null;

function readFavorites() {
  try {
    const saved = JSON.parse(localStorage.getItem('tchadstay-favorites') || '[]');
    if (!Array.isArray(saved) || !saved.every((id) => typeof id === 'string')) {
      throw new Error('Les favoris sauvegardés ne sont pas dans un format valide.');
    }
    return new Set(saved);
  } catch (error) {
    console.error('Impossible de lire les favoris locaux.', error);
    return new Set();
  }
}

const favorites = readFavorites();

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[character]);
}

function readLocalProposals() {
  try {
    const saved = JSON.parse(localStorage.getItem('tchadstay-host-proposals') || '[]');
    if (!Array.isArray(saved)) throw new Error('Le stockage des annonces doit être une liste.');
    const valid = saved.every((proposal) =>
      proposal &&
      (typeof proposal.id === 'undefined' || typeof proposal.id === 'string') &&
      typeof proposal.name === 'string' &&
      typeof proposal.phone === 'string' &&
      cities.has(proposal.city) &&
      ['Maison', 'Appartement', 'Hôtel'].includes(proposal.propertyType) &&
      Number.isFinite(proposal.price) &&
      proposal.price > 0 &&
      (proposal.capacity == null || (Number.isInteger(proposal.capacity) && proposal.capacity > 0))
    );
    if (!valid) throw new Error('Une annonce sauvegardée contient des données invalides.');
    return { proposals: saved, error: null };
  } catch (error) {
    console.error('Impossible de lire les annonces locales.', error);
    return { proposals: [], error };
  }
}

function getLocalStays() {
  const { proposals } = readLocalProposals();
  return proposals.map((proposal, index) => {
    const title = `${proposal.propertyType} proposé par ${proposal.name}`;
    const hasCapacity = Number.isInteger(proposal.capacity) && proposal.capacity > 0;
    const imageByType = {
      Maison: 'assets/chagoua-home.svg',
      Appartement: 'assets/moursal-studio.svg',
      Hôtel: 'assets/city-hotel.svg'
    };
    return {
      id: proposal.id || `local-proposal-${index}`,
      type: proposal.propertyType,
      neighborhood: proposal.city,
      city: proposal.city,
      title,
      capacity: hasCapacity ? proposal.capacity : 5,
      capacityConfirmed: hasCapacity,
      capacityLabel: hasCapacity ? `jusqu'à ${proposal.capacity} voyageurs` : 'capacité à confirmer',
      rooms: hasCapacity ? `Annonce locale · ${proposal.capacity} voyageurs` : 'Annonce locale · capacité à confirmer',
      price: proposal.price,
      image: imageByType[proposal.propertyType] || imageByType.Maison,
      alt: 'Illustration de démonstration pour une annonce locale',
      hostContact: proposal.phone,
      isLocalProposal: true
    };
  });
}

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
  const allStays = [...stays, ...getLocalStays()];
  const filtered = allStays.filter((stay) =>
    (selectedType === 'Tous' || stay.type === selectedType) &&
    (!district || (cities.has(district) ? stay.city === district : stay.neighborhood === district)) &&
    (stay.capacityConfirmed === false || stay.capacity >= guests) &&
    (!favoritesOnly || favorites.has(stay.id))
  );

  resultsCount.textContent = `${filtered.length} logement${filtered.length === 1 ? '' : 's'}`;
  grid.innerHTML = filtered.map((stay) => `
    <article class="listing-card">
      <div class="listing-image">
        <img src="${stay.image}" alt="${escapeHTML(stay.alt)}" loading="lazy">
        <span class="badge">${escapeHTML(stay.type)}</span>
        ${stay.isLocalProposal ? '<span class="proposal-badge">À vérifier · cette démo</span>' : ''}
        <button class="favorite-button ${favorites.has(stay.id) ? 'is-favorite' : ''}" data-favorite="${stay.id}" aria-label="${favorites.has(stay.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}" aria-pressed="${favorites.has(stay.id)}">${favorites.has(stay.id) ? '♥' : '♡'}</button>
      </div>
      <div class="listing-info">
        <div class="listing-title-row">
          <div><h3 class="listing-title">${escapeHTML(stay.title)}</h3><p class="listing-meta">${escapeHTML(stay.neighborhood)} · ${escapeHTML(stay.rooms)}</p></div>
          ${stay.rating ? `<span class="rating"><span>★</span> ${escapeHTML(stay.rating)}</span>` : '<span class="rating proposal-rating">Annonce locale</span>'}
        </div>
        <p class="listing-price"><strong>${dateFormatter.format(stay.price)} FCFA</strong> / nuit${stay.isLocalProposal ? ' <span class="local-price-note">prix proposé</span>' : ''}</p>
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
  const stayDates = start && end && new Date(end) > new Date(start)
    ? `<p class="booking-dates">Du ${stayDateFormatter.format(new Date(`${start}T00:00:00`))} au ${stayDateFormatter.format(new Date(`${end}T00:00:00`))}</p>`
    : '';
  const paymentChoices = isHouse
    ? `<div class="landlord-payment">
        <strong>Paiement à effectuer directement auprès du bailleur</strong>
        <span>Contact du bailleur${stay.isLocalProposal ? '' : ' (fictif)'} : ${escapeHTML(stay.hostContact || 'Non renseigné')}</span>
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
      <p class="eyebrow">${escapeHTML(stay.type.toUpperCase())} · ${escapeHTML(stay.neighborhood.toUpperCase())}</p>
      <h2>${escapeHTML(stay.title)}</h2>
      <p class="booking-detail">${escapeHTML(stay.rooms)} · ${escapeHTML(stay.capacityLabel || `jusqu'à ${stay.capacity} voyageurs`)}</p>
      ${stayDates}
      ${stay.isLocalProposal ? '<p class="proposal-disclaimer">Annonce proposée localement, en attente de vérification. Elle est visible uniquement dans ce navigateur.</p>' : ''}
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
      <p>Votre demande pour <strong>${escapeHTML(activeStay.title)}</strong> est prête. ${escapeHTML(paymentText)} Dans la version complète, la disponibilité devra être confirmée par l’hôte. Aucun paiement n’a été effectué.</p>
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
  const checkin = document.querySelector('#checkin');
  const checkout = document.querySelector('#checkout');
  const searchMessage = document.querySelector('#search-message');
  if (checkin.value && checkout.value && new Date(checkout.value) <= new Date(checkin.value)) {
    searchMessage.textContent = 'La date de départ doit être après la date d’arrivée.';
    checkout.focus();
    return;
  }
  searchMessage.textContent = '';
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
  const { error } = readLocalProposals();
  document.querySelector('#host-message').textContent = error
    ? 'Impossible de lire les annonces sauvegardées dans ce navigateur. Vous pouvez réessayer après avoir vérifié ses données de site.'
    : '';
  hostDialog.showModal();
}
document.querySelector('#host-open').addEventListener('click', showHostDialog);
document.querySelector('#host-banner-open').addEventListener('click', showHostDialog);
document.querySelector('#account-open').addEventListener('click', () => accountDialog.showModal());
document.querySelector('#account-done').addEventListener('click', () => accountDialog.close());
document.querySelector('#host-form').addEventListener('submit', (event) => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  const formData = new FormData(event.currentTarget);
  const proposal = {
    id: `proposal-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: String(formData.get('name')).trim(),
    phone: String(formData.get('phone')).trim(),
    city: String(formData.get('city')),
    propertyType: String(formData.get('propertyType')),
    price: Number(formData.get('price')),
    capacity: Number(formData.get('capacity')),
    submittedAt: new Date().toISOString()
  };
  const message = document.querySelector('#host-message');
  try {
    const { proposals: savedProposals, error } = readLocalProposals();
    if (error) throw error;
    savedProposals.push(proposal);
    localStorage.setItem('tchadstay-host-proposals', JSON.stringify(savedProposals));
    message.textContent = `Merci ${proposal.name} ! Votre proposition est sauvegardée sur cet appareil. Elle apparaîtra dans les annonces avec le statut « À vérifier » et n’est pas envoyée à l’équipe TchadStay.`;
    event.currentTarget.reset();
    document.querySelector('#location').value = '';
    document.querySelector('#guests').value = '2';
    selectedType = 'Tous';
    favoritesOnly = false;
    document.querySelector('#favorites-filter').classList.remove('active');
    document.querySelectorAll('.filter-chip[data-type]').forEach((chip) => chip.classList.toggle('active', chip.dataset.type === 'Tous'));
    renderStays();
  } catch (error) {
    console.error('Impossible d’enregistrer la proposition de logement localement.', error);
    message.textContent = 'Impossible d’enregistrer la proposition dans ce navigateur. Vérifiez son espace de stockage et réessayez.';
  }
});
document.querySelector('#terms-open').addEventListener('click', () => termsDialog.showModal());
document.querySelector('#terms-done').addEventListener('click', () => termsDialog.close());

document.querySelector('#checkin').addEventListener('change', (event) => {
  const checkout = document.querySelector('#checkout');
  checkout.min = event.currentTarget.value || toDateValue(today);
  if (checkout.value && checkout.value <= event.currentTarget.value) {
    checkout.value = '';
  }
  document.querySelector('#search-message').textContent = '';
});
document.querySelector('#checkout').addEventListener('change', () => {
  document.querySelector('#search-message').textContent = '';
});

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
