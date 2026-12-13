# Cleft · Skin disease in 3D

An interactive 3D teaching model of skin. Rotate a block of skin, slice through it with a scan plane, and step through how each disease changes its layers.

**For education only. Not for diagnosis or treatment decisions.** The clinical text has not yet been clinically reviewed; each disease shows its review status on the page.

## What's in it

- **Normal skin** tour (landing page)
- **Bullous diseases:** pemphigus vulgaris, pemphigus foliaceus, bullous pemphigoid, dermatitis herpetiformis, EBA, SJS/TEN
- **Skin cancers & moles:** BCC, SCC, melanoma, benign naevus
- **Inflammatory:** psoriasis, atopic eczema, lichen planus, urticaria
- **Infections:** bullous impetigo, tinea, scabies, herpes simplex
- Scan plane in three directions, stain switch (teaching colours / H&E / DIF with IgG, IgA, IgM, C3 and salt-split), compare mode, quiz, hover and pinned highlights, shareable links, keyboard shortcuts (press `?`), dark mode

## Files

```
index.html          the page (layout and styles)
js/errors.js        shows a red error box if anything fails to load or run
js/data.js          bullous diseases, layer descriptions
js/extra.js         extra anatomy descriptions, labels and "how to tell it apart" text
js/groups.js        normal skin, skin cancers, menu groups
js/inflam.js        inflammatory diseases
js/more.js          infections, SJS/TEN, naevus, sources and review status
js/main.js          controls, camera, labels, menus
js/skin.js          the 3D skin model and disease animations
js/features.js      stage slider, shareable links, keyboard shortcuts, sources panel
js/quiz.js          quiz mode
js/compare.js       side-by-side compare mode
js/stain.js         stain switch: teaching colours, H&E, DIF (reagents, salt-split)
js/vendor/          Three.js r180 (three.module.js, three.core.js); see js/vendor/README.txt
```

## Run it on your own computer

The page uses JavaScript modules, which browsers won't load from a double-clicked file. Serve the folder instead:

```
cd path/to/cleft-website
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Recording a clinical review

In `js/more.js`, find the line `C.DISEASES.forEach(d => { d.review = ...` and set a reviewer before it for each checked disease, e.g.:

```js
C.DISEASES.find(d => d.key === 'bp').review = { by: 'Dr A. Smith, dermatologist', date: '2027-01' };
```

The badge on that disease's page changes from "Not yet clinically reviewed" to "Reviewed by…".

## Licence

Code: MIT (see `LICENSE`). Three.js is © three.js authors, MIT licence (`js/vendor/THREE-LICENSE.txt`).
