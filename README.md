# Nusuki · نُسُكي

An Arabic, step-by-step guide to ʿUmrah Mufradah (Ahl al-Bayt school) in one file that works without an internet connection.

`index.html` holds everything: text, styles, code, pictures and fonts. Rename a copy to `Nusuki.html` and send it on WhatsApp as a **document**.

## How it opens

- **In a browser** (Chrome on Android, any computer): the full app, with counters that vibrate, saved progress and settings. Closing it and coming back, with or without a connection, opens the same page at the same place with the same counts, even if the browser app was forced to close right after a tap.
- **In a private (incognito) window**: the full app, but the browser erases the progress when the window is closed. Pages cannot reliably detect this, so the cover shows a note about it the first time the guide is opened in a browser; a new private window always counts as a first time.
- **In a viewer that runs code but blocks saving**: the full app. The counts survive a reload while the page stays open, but not closing it.
- **In a preview that blocks code** (such as the iPhone preview in WhatsApp and Files): the same guide as a plain page. The circuit counters still work by tapping, but go back to the start when the file is closed.

## Protection against mistakes

The guide is used in crowds, heat and fatigue, so no single touch changes the count or the stage by accident, and what is changed can be undone.

- **Counting a lap** takes a long press (0.7 s) on a button fixed at the bottom. A short tap asks first. The whole screen then confirms the lap and ignores touches, and the phone vibrates once per completed lap where the browser supports it.
- **A lap that comes too soon** (under 1 minute in tawaf, 2 in sa'i; `LEAST` in the code) is only counted after a question.
- **"Did I press it?"** The time since the last recorded lap is always shown. "أوقات الأشواط وتصحيح العدّ" lists the time of every lap and adds or removes one.
- **Starting is a separate button**, so pressing at the start of the first lap does not count it.
- **Leaving tawaf or sa'i before seven laps**, finishing the ʿUmrah, resetting, or changing whom it is for asks first. The safe answer is at the bottom.
- **Opening another stage only reads it.** The recorded stage changes with "التالي" or "أنا الآن في هذه المرحلة".
- **Undo** appears for 10 seconds after a change. A full reset can also be restored later from the settings.
- **Double taps**: touches are ignored for a moment after every new page or window.

The plain page (previews that block code) keeps its simpler counter: tap, then a 2.5-second pause.

## Changing it

Edit the text inside `<div id="plain">` in `index.html`. The app reads its text from there, so each text exists once.

## Putting it online (optional)

With GitHub Pages: Settings → Pages → Deploy from a branch → `main` and `/ (root)`.
`sw.js` is only for this case: it saves the page on the device at the first visit. Browsers do not allow it inside the HTML file.
To try it locally: `python3 -m http.server` and open `http://localhost:8000`.

## Sources

The intentions and duas are taken from the guide of حملة الخلف للحج والعمرة (https://khalaf-for-hajj.github.io/khalaf/). Have a knowledgeable person review the text before sharing it widely.
Fonts: Amiri and Readex Pro, SIL Open Font License 1.1 (https://openfontlicense.org).
