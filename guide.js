'use strict';

const PIN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/></svg>';
function el(tag, cls, text){
  var n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}
function place(item) {
  const details = el('details', 'place');
  const summary = el('summary');
  summary.append(el('span', null, item.name), el('span', 'area', item.area));
  details.append(summary);
  if (item.about) details.append(el('p', null, item.about));
  if (item.order?.length) {
    const order = el('p', 'tip');
    order.append(el('strong', null, 'Our picks '), item.order.join(' · '));
    details.append(order);
  }
  if (item.tip) {
    details.append(el('p', 'tip', item.tip));
  }
  const go = el('a', 'go');
  const destination = item.map || [item.name, item.area, 'Kerala'].filter(Boolean).join(', ');
  go.href = destination.startsWith('https://') ? destination
    : 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(destination);
  go.target = '_blank';
  go.rel = 'noopener';
  go.innerHTML = PIN;
  go.append('Get directions');
  go.setAttribute('aria-label', 'Get directions to ' + item.name);
  details.append(go);
  return details;
}


// Keep empty categories and their navigation links out of the guide.
function showSection(section) {
  section.hidden = false;
  document.querySelector('.jump a[href="#' + section.id + '"]').hidden = false;
}

for (const name of ['restaurants', 'cafes', 'sights', 'hangouts', 'daytrips']) {
  const places = guestContent[name];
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
  document.querySelector('.intro').textContent = 'If you have some time before or after the wedding, here are a few of our favourites in Kerala and some tips for your stay.';
}
