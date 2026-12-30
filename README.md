# Nusuki · نُسُكي

An Arabic, step-by-step guide to ʿUmrah Mufradah (Ahl al-Bayt school) in one file that works without an internet connection.

`index.html` holds everything: text, styles, code, pictures and fonts. Rename a copy to `Nusuki.html` and send it on WhatsApp as a **document**.

## How it opens

- **In a browser** (Chrome on Android, any computer): the full app, with counters that vibrate, saved progress and settings. Closing it and coming back, with or without a connection, opens the same page at the same place with the same counts, even if the browser app was forced to close right after a tap.
- **In a private (incognito) window**: the full app, but the browser erases the progress when the window is closed. Pages cannot reliably detect this, so the cover shows a note about it the first time the guide is opened in a browser; a new private window always counts as a first time.
- **In a viewer that runs code but blocks saving**: the full app. The counts survive a reload while the page stays open, but not closing it.
- **In a preview that blocks code** (such as the iPhone preview in WhatsApp and Files): the same guide as a plain page. The circuit counters still work by tapping, but go back to the start when the file is closed.

## Changing it

Edit the text inside `<div id="plain">` in `index.html`. The app reads its text from there, so each text exists once.

## Putting it online (optional)

With GitHub Pages: Settings → Pages → Deploy from a branch → `main` and `/ (root)`.
`sw.js` is only for this case: it saves the page on the device at the first visit. Browsers do not allow it inside the HTML file.
To try it locally: `python3 -m http.server` and open `http://localhost:8000`.

## Sources

The intentions and duas are taken from the guide of حملة الخلف للحج والعمرة (https://khalaf-for-hajj.github.io/khalaf/). Have a knowledgeable person review the text before sharing it widely.
Fonts: Amiri and Readex Pro, SIL Open Font License 1.1 (https://openfontlicense.org).
