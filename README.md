# Kevin & Treesa

Wedding invitation for 16 January 2027 in Kerala. Open `index.html` directly or serve this directory as a static site. No build step or external font requests are needed.

- `index.html` contains the invitation, venues, story and celebrations.
- `guide.html` and `guide.js` display travel tips and recommendations. See [guide sources](GUIDE-SOURCES.md) for the chosen branches, map destinations and photography.
- Each `photo` in `guest-content.js` matches a key in `guide-photos.js` and a pair of WebP files in `assets/guide/`. The smaller file is the list thumbnail. Only opening a photo downloads the larger version.
- `guest-content.js` holds the guide lists and album URLs. Set `pennukanal`, `fixation` (Urappikkal) and `betrothal` (Manassammadham) once for both Our Story and Earlier celebrations. Blank URLs show a coming-soon message. Empty recommendation groups stay hidden. All fields in this file are public, so control photo access through the album provider.
- `style.css` is shared by both pages. `wedding.js` controls navigation, QR enlargement, the countdown and the bells.
- `theme.js` starts both pages in day mode by default and remembers a guest’s day or night selection in their browser.
- `motion.js` highlights the current section and triggers one-time entrances as guests scroll. The site follows the browser’s reduced motion preference.
- `kevin-and-treesa.ics` is the calendar download. Keep its times and map links in sync with the invitation. Calendar times use UTC.
- `assets/` contains the web photographs, monogram, location codes, illustrations, fonts and their licenses. `photos/` holds the original photographs.
