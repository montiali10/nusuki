# Nusuki · نُسُكي

An Arabic, step-by-step guide to ʿUmrah Mufradah (Ahl al-Bayt school) that works without an internet connection.

- `index.html` is the whole page: text, styles and code.
- `sw.js` saves the page, fonts and icons on the device at the first visit.
- `fonts/` and `icons/` are bundled, so nothing is loaded from other sites.

## Putting it online

The settings sheet can also download the whole guide as one file (`Nusuki.html`) for computers and Android phones.

Offline saving needs an `https` address. With GitHub Pages: Settings → Pages → Deploy from a branch → choose the branch and `/ (root)`.
Open the address once with a connection and wait for «محفوظ على جهازك، ويعمل دون إنترنت».

## Changing it

Edit `index.html` and publish. Phones pick up the new copy at their next opening with a connection and show it the time after.
If you add, remove or replace any other file, update `FILES` and the number in `CACHE` in `sw.js`.

To try it locally: `python3 -m http.server` and open `http://localhost:8000`.

## Sources

The intentions and duas are taken from the guide of حملة الخلف للحج والعمرة (https://khalaf-for-hajj.github.io/khalaf/). Have a knowledgeable person review the text before sharing it widely.
Fonts: Amiri and Readex Pro, SIL Open Font License (see `fonts/`).
