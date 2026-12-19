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
const nearbyPhotos = {
  'edappally-metro': {
    alt: 'A Kochi Metro train passing Edappally Metro Station above the flyover',
    author: 'Shady59',
    source: 'https://commons.wikimedia.org/wiki/File:Train_leaving_Edapally_Metro_station.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0'
  },
  railway: {
    alt: 'Exterior entrance of Aluva Railway Station in Kochi',
    author: 'Ronyrajan95',
    source: 'https://commons.wikimedia.org/wiki/File:Aluva_Railway_Station.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0'
  },
  airport: {
    alt: 'Traditional Kerala tiled-roof exterior of Terminal 1 at Cochin International Airport',
    author: 'Ravi Dwivedi',
    source: 'https://commons.wikimedia.org/wiki/File:Kochi_airport_terminal_1.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0'
  },
  'bus-hub': {
    alt: 'Curved steel-and-glass bus bays at Vyttila Mobility Hub in Kochi',
    author: 'Augustus Binu',
    source: 'https://commons.wikimedia.org/wiki/File:Vyttila_Hub_W.jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0'
  },
  aster: {
    alt: 'Main entrance and building façade of Aster Medcity hospital in Cheranalloor, Kochi',
    author: 'Tachs',
    source: 'https://commons.wikimedia.org/wiki/File:Aster_Medcity_Hospital_Entrance.jpg',
    license: 'CC BY-SA 4.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0'
  },
  amrita: {
    alt: 'Kerala-style tiled entrance porch of Amrita Hospital (AIMS) in Edappally, Kochi',
    author: 'Kiran Gopi',
    source: 'https://commons.wikimedia.org/wiki/File:AIMS_Cochin.jpg',
    license: 'CC BY-SA 3.0',
    licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0'
  },
  innerspace: {
    alt: 'Sunlit hot-desk workspace with laptop and coffee cup at InnerSpace Coworking in Edappally',
    author: 'InnerSpace Coworking',
    source: 'https://innerspace.work/location/changampuzha-park-edappally/'
  },
  cowired: {
    alt: 'Open coworking desks and seating at Cowired in Palarivattom, Kochi',
    author: 'Cowired',
    source: 'https://www.cowired.in/'
  }
};

const nearbyDialog = document.querySelector('#nearby-photo');
if (nearbyDialog) {
  const linkOf = (label, url) => {
    const a = document.createElement('a');
    a.textContent = label;
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener';
    return a;
  };
  document.querySelectorAll('[data-nearby]').forEach(button => {
    button.addEventListener('click', () => {
      const key = button.dataset.nearby;
      const meta = nearbyPhotos[key];
      const card = button.closest('.excuse');
      if (!meta || !card) return;
      nearbyDialog.querySelector('h3').textContent = card.querySelector('h3').textContent;
      const img = nearbyDialog.querySelector('img');
      img.alt = meta.alt;
      img.src = 'assets/nearby/' + key + '.webp';
      const caption = nearbyDialog.querySelector('figcaption');
      if (meta.license) {
        caption.replaceChildren(
          'Photo by ', linkOf(meta.author, meta.source),
          ' · ', linkOf(meta.license, meta.licenseUrl)
        );
      } else {
        caption.replaceChildren('Photo via ', linkOf(meta.author, meta.source));
      }
      nearbyDialog.querySelector('.button').href = card.querySelector('.go').href;
      nearbyDialog.showModal();
    });
  });
}

for (const modal of document.querySelectorAll('dialog')) {
  modal.addEventListener('click', event => {
    if (event.target !== modal) return;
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
