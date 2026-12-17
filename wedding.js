const menu = document.querySelector('.menu');
const nav = document.querySelector('#navigation');

function setMenu(open) {
  menu.setAttribute('aria-expanded', open);
  nav.classList.toggle('open', open);
}
menu.addEventListener('click', () => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening) nav.querySelector('a').focus({ preventScroll: true });
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus({ preventScroll: true });
  }
});
document.addEventListener('focusin', event => {
  if (!event.target.closest('.bar')) setMenu(false);
});

const albumDialog = document.querySelector('#album-preview');
const albumLinks = document.querySelectorAll('[data-album]');
const hasAlbum = Object.values(guestContent.albums).some(Boolean);
if (hasAlbum) {
  document.querySelector('#album-note').textContent = 'Private albums · Request access from Kevin';
}
for (const link of albumLinks) {
  const url = guestContent.albums[link.dataset.album];
  if (url) {
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener';
  } else {
    const title = link.getAttribute('aria-label') || link.textContent + ' photos';
    if (link.closest('.past')) link.append(' · Coming soon');
    else if (hasAlbum) link.append(' (soon)');
    link.setAttribute('aria-label', title + ', coming soon');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      event.preventDefault();
      albumDialog.querySelector('h3').textContent = title;
      albumDialog.showModal();
    });
  }
}

const dialog = document.querySelector('#qr-preview');
document.querySelectorAll('.qr').forEach(button => {
  button.addEventListener('click', () => {
    const venue = button.closest('article');
    dialog.querySelector('h3').textContent = venue.querySelector('h3').textContent;
    dialog.querySelector('img').src = button.querySelector('img').src;
    dialog.querySelector('a').href = venue.querySelector('a').href;
    dialog.showModal();
  });
});
for (const modal of document.querySelectorAll('dialog')) {
  modal.addEventListener('click', event => {
    const rect = modal.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) modal.close();
  });
}

const countdown = document.querySelector('#countdown');
const units = countdown.querySelectorAll('b');
const ceremony = Date.parse('2027-01-16T16:00:00+05:30');
function tick() {
  const seconds = Math.ceil((ceremony - Date.now()) / 1000);
  countdown.hidden = seconds <= 0;
  if (countdown.hidden) return;
  const values = [Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  units.forEach((unit, i) => {
    const next = String(values[i]).padStart(2, '0');
    if (next !== unit.textContent) unit.textContent = next;
  });
  setTimeout(tick, 1010 - Date.now() % 1000);
}
tick();

// The monogram in the sign-off rings a short peal, only on request.
let audio;
document.querySelector('.farewell .monogram').addEventListener('click', () => {
  const Context = window.AudioContext || window.webkitAudioContext;
  if (!Context) return;
  audio ??= new Context();
  audio.resume();
  const start = audio.currentTime;
  const notes = [880, 739.99, 587.33, 440, 739.99, 587.33, 293.66];
  const partials = [[.5, .55, 4.8], [1, 1, 3.7], [1.183, .42, 3], [1.506, .3, 2.4], [2, .5, 2], [2.514, .2, 1.5]];
  notes.forEach((frequency, i) => {
    const t = start + i * .45;
    for (const [ratio, amplitude, duration] of partials) {
      const tone = audio.createOscillator();
      const volume = audio.createGain();
      tone.frequency.value = frequency * ratio;
      volume.gain.setValueAtTime(0, t);
      volume.gain.linearRampToValueAtTime(.065 * amplitude, t + .008);
      volume.gain.exponentialRampToValueAtTime(.0001, t + duration);
      tone.connect(volume).connect(audio.destination);
      tone.start(t);
      tone.stop(t + duration);
    }
  });
});

// Touch screens have no hover. A tap holds the colour until tapped again.
const cameo = document.querySelector('.cameo');
cameo.addEventListener('click', () => {
  cameo.setAttribute('aria-pressed', cameo.getAttribute('aria-pressed') !== 'true');
});
