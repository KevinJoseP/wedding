'use strict';

const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
function el(tag, cls, text){
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function externalLink(label, url) {
  const link = el('a', null, label);
  link.href = url;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

const viewer = document.querySelector('#guide-photo');
const viewerTitle = viewer.querySelector('h2');
const viewerViews = viewer.querySelector('.photo-views');
const viewerImage = viewer.querySelector('img');
const viewerCaption = viewer.querySelector('figcaption');

viewer.addEventListener('click', event => {
  if (event.target !== viewer) return;
  const rect = viewer.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) viewer.close();
});

function photoViews(item) {
  if (typeof guidePhotos === 'undefined') return [];
  const views = [];
  if (item.photo && guidePhotos[item.photo]) {
    views.push({
      key: item.photo,
      label: item.order ? 'Food' : 'Photo',
      photo: guidePhotos[item.photo]
    });
  }
  if (item.exteriorPhoto && guidePhotos[item.exteriorPhoto]) {
    views.push({
      key: item.exteriorPhoto,
      label: 'Exterior view',
      photo: guidePhotos[item.exteriorPhoto]
    });
  }
  return views;
}

function showPhotoView(item, views, index) {
  const view = views[index];
  const photo = view.photo;
  viewerImage.alt = photo.alt;
  viewerImage.src = 'assets/guide/' + view.key + '.webp';
  const author = externalLink(photo.author, photo.source);
  author.title = photo.title;
  const prefix = photo.prefix || (item.order ? 'Illustrative food photo by ' : 'Photo by ');
  const caption = [prefix, author];
  if (photo.license && photo.licenseUrl) {
    caption.push(' · ', externalLink(photo.license, photo.licenseUrl));
  }
  viewerCaption.replaceChildren(...caption);
  viewerViews.querySelectorAll('button').forEach((button, i) => {
    button.setAttribute('aria-pressed', String(i === index));
  });
}

function openViewer(item, initialIndex = 0) {
  const views = photoViews(item);
  if (!views.length) return;
  const start = Math.min(initialIndex, views.length - 1);
  viewerTitle.textContent = item.name;
  if (views.length > 1) {
    const buttons = views.map((view, i) => {
      const button = el('button', null, view.label);
      button.type = 'button';
      button.setAttribute('aria-pressed', String(i === start));
      button.addEventListener('click', () => showPhotoView(item, views, i));
      return button;
    });
    viewerViews.replaceChildren(...buttons);
    viewerViews.hidden = false;
  } else {
    viewerViews.replaceChildren();
    viewerViews.hidden = true;
  }
  showPhotoView(item, views, start);
  viewer.showModal();
}

function postcard(item) {
  const button = el('button', 'postcard');
  button.type = 'button';
  button.setAttribute('aria-label', 'View photo for ' + item.name);
  button.setAttribute('aria-haspopup', 'dialog');
  const thumb = el('img');
  thumb.alt = '';
  thumb.loading = 'lazy';
  thumb.width = 288;
  thumb.height = 216;
  thumb.src = 'assets/guide/' + item.photo + '-small.webp';
  button.append(thumb);
  button.addEventListener('click', () => openViewer(item, 0));
  return button;
}

function exteriorCard(item) {
  const button = el('button', 'exterior-card');
  button.type = 'button';
  button.setAttribute('aria-label', 'View exterior photo of ' + item.name);
  button.setAttribute('aria-haspopup', 'dialog');
  const thumb = el('img');
  thumb.alt = '';
  thumb.loading = 'lazy';
  thumb.width = 288;
  thumb.height = 216;
  thumb.src = 'assets/guide/' + item.exteriorPhoto + '-small.webp';
  const copy = el('span', 'exterior-copy');
  copy.append(
    el('span', 'exterior-label', 'Exterior view'),
    el('span', 'exterior-hint', 'Tap to see the storefront')
  );
  button.append(thumb, copy);
  button.addEventListener('click', () => openViewer(item, 1));
  return button;
}

function directions(item) {
  const destination = item.map || [item.name, item.area, 'Kerala'].filter(Boolean).join(', ');
  const params = new URLSearchParams({ api: '1', destination });
  if (item.placeId) params.set('destination_place_id', item.placeId);
  const url = destination.startsWith('https://') ? destination
    : 'https://www.google.com/maps/dir/?' + params;
  const link = externalLink(item.mapLabel || 'Get directions', url);
  link.className = 'go';
  link.insertAdjacentHTML('afterbegin', PIN);
  link.setAttribute('aria-label', (item.mapLabel || 'Get directions to ' + item.name) + ' on Google Maps');
  return link;
}

function place(item) {
  const row = el('article', 'place');
  const photo = typeof guidePhotos !== 'undefined' && guidePhotos[item.photo];
  const exterior = typeof guidePhotos !== 'undefined' && item.exteriorPhoto && guidePhotos[item.exteriorPhoto];
  if (photo) row.append(postcard(item));
  const details = el('details');
  const summary = el('summary');
  const label = el('span', 'place-name', item.name);
  label.append(el('span', 'area', item.area));
  summary.append(label, el('span', 'occasion', item.when || item.kind));
  const notes = el('div', 'place-notes');
  if (item.about) notes.append(el('p', null, item.about));
  if (item.order?.length) {
    const order = el('p');
    order.append(el('strong', null, 'Try '), item.order.join(' · '));
    notes.append(order);
  }
  if (item.tip) notes.append(el('p', null, item.tip));
  if (item.travel) {
    const travel = el('p');
    travel.append(el('strong', null, 'Getting there '), item.travel);
    notes.append(travel);
  }
  if (exterior) notes.append(exteriorCard(item));
  notes.append(directions(item));
  details.append(summary, notes);
  row.append(details);
  return row;
}

// Keep empty categories and their navigation links out of the guide.
function showSection(section) {
  section.hidden = false;
  document.querySelector('.jump a[href="#' + section.id + '"]').hidden = false;
}

const groups = {
  food: [...guestContent.cafes, ...guestContent.restaurants],
  sights: guestContent.sights,
  hangouts: guestContent.hangouts,
  daytrips: guestContent.daytrips
};
for (const [name, places] of Object.entries(groups)) {
  if (!places.length) continue;
  const list = document.querySelector('#list-' + name);
  list.append(...places.map(place));
  list.hidden = false;
  showSection(list.closest('section'));
}

const dishes = document.querySelector('#dish-list');
for (const [dish, description] of guestContent.dishes) {
  dishes.append(el('dt', null, dish), el('dd', null, description));
}
if (guestContent.dishes.length) showSection(dishes.closest('section'));

if (document.querySelector('main section:not([hidden]):not(#know)')) {
  document.querySelector('.jump').hidden = false;
}
