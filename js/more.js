// Infections group, SJS/TEN (bullous group), benign naevus (tumour group), plus sources & review status
(function () {
const C = window.CLEFT;
const LES = [{ x: 0, z: 0, rx: 2.4, rz: 1.8, h: 0 }];
const base = { split: 0, targets: {}, abColor: '#d4a017', acanRow: null, tomb: false, cavFrac: 0, inflY0: -.15, inflYr: 1, inflR: 1.1 };

const imp = Object.assign({}, base, {
  key: 'imp', short: 'Impetigo', name: 'Bullous impetigo', color: '#d39a14', group: 'infect', level: 'corneum', split: 2.1,
  kicker: 'Bacterial · Staphylococcus aureus', tag: 'Staph aureus toxins cut desmoglein 1, the same protein targeted in pemphigus foliaceus, so the skin splits just under the stratum corneum.',
  blisters: [{ x: -.6, z: -.2, rx: 1.6, rz: 1.2, h: .45 }, { x: 1.5, z: .6, rx: .9, rz: .75, h: .35 }], area: { rx: 2.5, rz: 1.8 }, targets: { dsgU: 1 },
  tumour: 'imp', infl: { neut: .9, lymph: .1 }, cavFrac: .3, lesionWord: 'the blister', cavityWord: 'subcorneal blister',
  fx: { color: { p: 'crust', c: ['#e9c3a8', '#ddae92', '#f1d6c2', '#d29c80'] } },
  kinds: [['Staphylococcus aureus', 'Gram-positive cocci in grape-like clusters. Exfoliative toxins A and B are proteases that cut desmoglein 1.'], ['Neutrophils', 'Recruited into the blister fluid to fight the bacteria.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'An intact stratum corneum is the main defence against surface bacteria.' },
    { t: 'Colonisation', p: { grow: .6, infl: .2 }, x: 'Staph aureus multiplies on the skin, often after a minor break such as a scratch, insect bite or eczema.' },
    { t: 'Toxin cuts desmoglein 1', p: { grow: 1, ab: 0, loss: 1, infl: .5, lift: 1, pag: 1 }, x: 'Exfoliative toxins cleave desmoglein 1 in the granular layer, the same level as pemphigus foliaceus. A thin-roofed blister fills with neutrophils. Unlike PF, the cause is a bacterial enzyme, not an autoantibody.' },
    { t: 'Erosion with a rim of scale', p: { grow: 1, loss: 1, infl: .4, lift: .3, pag: .6, crust: 1 }, x: 'The fragile roofs break quickly, leaving a red, moist erosion edged by a rim of scale. Unlike non-bullous impetigo, there is no thick honey-coloured crust. The same toxin spread through the blood causes staphylococcal scalded skin syndrome in young children.' }
  ],
  facts: { Organism: 'Staphylococcus aureus (bullous); Staph or Strep pyogenes (non-bullous)', Layer: 'Subcorneal (Dsg1 cleaved by exfoliative toxin)', Histology: 'Subcorneal split with neutrophils and Gram-positive cocci', Spread: 'Contact; common in children; highly contagious', Clinical: 'Flaccid blisters that burst to leave red erosions with a rim of scale, often on the trunk and in skin folds', Treatment: 'Oral antibiotics are usually recommended for bullous impetigo (ointment only for limited non-bullous disease); choose the agent from Therapeutic Guidelines; swab if recurrent or MRSA suspected; wash and cover lesions' },
  pearl: 'Bullous impetigo is the local version of staphylococcal scalded skin syndrome. In SSSS the toxin spreads in the blood, but the bacteria themselves are usually elsewhere.'
});

const tin = Object.assign({}, base, {
  key: 'tin', short: 'Tinea', name: 'Tinea corporis', color: '#7d8f2d', group: 'infect', level: 'corneum', noFrame: true,
  kicker: 'Fungal · dermatophyte', tag: 'Dermatophyte fungi digest keratin in the stratum corneum and grow outward, leaving a scaly, active edge and a clearing centre.',
  blisters: [{ x: 0, z: 0, rx: 2.5, rz: 1.9, h: 0 }], tumour: 'tin', infl: { lymph: .7, neut: .3 }, inflY0: -.1, inflYr: .7, lesionWord: 'the ring',
  fx: { ring: true, keratin: true, color: { p: 'tint', c: ['#d98a7c', '#cf7b6e', '#e2a091'] } },
  kinds: [['Dermatophyte hyphae', 'Septate (segmented) fungal threads, such as Trichophyton rubrum, living only in dead keratin. They are what you see on a skin-scraping KOH preparation.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'Dermatophytes can only live in keratin: the stratum corneum, hair and nails.' },
    { t: 'Hyphae invade the stratum corneum', p: { grow: .6, infl: .2, keratin: .3, tint: .3 }, x: 'Fungal threads digest keratin with keratinase enzymes and spread sideways through the stratum corneum. They don\'t enter living tissue in healthy people.' },
    { t: 'Annular plaque', p: { grow: 1, infl: .6, keratin: 1, tint: 1 }, x: 'The fungus grows outward like a fairy ring. The advancing edge is red, raised and scaly, where the fungus and the inflammation are most active. The centre clears as the immune response catches up.' }
  ],
  facts: { Organism: 'Dermatophytes (Trichophyton, Microsporum, Epidermophyton)', Layer: 'Stratum corneum only', Histology: 'Septate hyphae in the stratum corneum (PAS stain); scrape the active edge for KOH microscopy', Spread: 'Contact with people, animals (e.g. kittens, cattle) or soil', Clinical: 'Itchy ring with a scaly, active edge and central clearing', Dermoscopy: 'Whitish scale, follicular micropustules, brown dots with a white-yellow halo, broken hairs', Treatment: 'Topical azole or terbinafine; oral terbinafine or itraconazole for extensive disease, scalp or nails' },
  pearl: 'Steroid cream makes tinea look less inflamed while the fungus spreads (tinea incognito). Scrape before you treat any scaly ring.'
});

const sca = Object.assign({}, base, {
  key: 'sca', short: 'Scabies', name: 'Scabies', color: '#b5652e', group: 'infect', level: 'corneum', noFrame: true,
  kicker: 'Infestation · Sarcoptes scabiei', tag: 'A tiny mite burrows through the stratum corneum, laying eggs. Weeks later an allergic reaction to the mite causes intense itch.',
  blisters: [{ x: -.3, z: -.3, rx: 2.4, rz: 1.4, h: 0 }], burrow: [-1.7, -.35, 1.1, -.3], tumour: 'sca', infl: { eos: .7, lymph: .3 }, inflY0: -.15, inflYr: 1.2, lesionWord: 'the burrow',
  fx: { color: { p: 'tint', c: ['#e8a998', '#dd9585', '#efb9a9'] } },
  kinds: [['Female Sarcoptes scabiei mite', 'About 0.4 mm long, just visible to the eye. She burrows about 1–3 mm a day and lives about a month.'], ['Mite eggs', 'Laid in a line behind the mite. They hatch in 3–4 days.'], ['Scybala (faeces)', 'Mite droppings in the burrow. Together with the mite and eggs, they drive the allergic reaction.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'Scabies spreads by prolonged skin-to-skin contact.' },
    { t: 'Burrow forms', p: { grow: 1 }, x: 'A fertilised female mite burrows into the stratum corneum, laying eggs and leaving droppings behind her. On the skin it looks like a short, wavy grey line, typically in the finger webs or on the wrists.' },
    { t: 'Allergic reaction and itch', p: { grow: 1, infl: 1, tint: 1 }, x: 'Several weeks after a first infestation (within hours to days if re-infested), a type IV hypersensitivity reaction to the mite brings in eosinophils and lymphocytes. Itch is intense, worse at night, and spreads well beyond the burrows.' }
  ],
  facts: { Organism: 'Sarcoptes scabiei var. hominis', Layer: 'Stratum corneum (burrow)', Histology: 'Mite, eggs or scybala in the stratum corneum; eosinophils in the dermis', Spread: 'Prolonged skin contact; households, care homes', Clinical: 'Night-time itch; burrows in finger webs and wrists; papules on genitals and nipples', Dermoscopy: 'Dark triangle (the mite’s head and front legs) at the end of a line (the burrow): the jet with contrail or delta glider sign', Treatment: 'Permethrin 5% to the whole body, repeated after 7 days; oral ivermectin; treat all contacts at the same time; wash bedding' },
  pearl: 'Crusted (Norwegian) scabies in frail or immunosuppressed people carries thousands of mites and spreads quickly in care settings.'
});

const hsv = Object.assign({}, base, {
  key: 'hsv', short: 'HSV', name: 'Herpes simplex', color: '#c2406f', group: 'infect', level: 'spinous', split: 1.3, noFrame: true,
  kicker: 'Viral · herpes simplex virus', tag: 'The virus travels down a sensory nerve from where it hides, then infects keratinocytes, which swell and fuse into giant cells inside a vesicle.',
  blisters: [{ x: -.5, z: -.2, rx: .5, rz: .45, h: .4 }, { x: .3, z: .3, rx: .5, rz: .45, h: .42 }, { x: .5, z: -.5, rx: .45, rz: .4, h: .36 }, { x: -.2, z: .6, rx: .42, rz: .38, h: .34 }],
  area: { rx: 1.7, rz: 1.3 }, tumour: 'hsv', infl: { lymph: .6, neut: .4 }, cavFrac: .2, lesionWord: 'the vesicles', cavityWord: 'intraepidermal vesicles',
  fx: { spong: true, color: { p: 'tint', c: ['#e48c8c', '#d97b7f', '#ea9c99'] } },
  kinds: [['Herpes simplex virions', 'Travel from the sensory ganglion, where the virus stays latent, down the nerve to the skin.'], ['Ballooning keratinocyte', 'An infected keratinocyte swelling with fluid as the virus replicates.'], ['Multinucleated giant cell', 'Infected keratinocytes fuse. Look for the 3 Ms: multinucleation, margination of chromatin, and moulding of nuclei. This is what a Tzanck smear shows.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'After a first infection, HSV stays latent in a sensory nerve ganglion for life.' },
    { t: 'Reactivation down the nerve', p: { grow: 1, infl: .1 }, x: 'Triggers such as UV, fever, stress or menstruation reactivate the virus. It travels along the sensory nerve to the skin (often after a tingling prodrome).' },
    { t: 'Ballooning and giant cells', p: { grow: 1, pag: 1, infl: .5 }, x: 'Infected keratinocytes swell (ballooning degeneration) and fuse into multinucleated giant cells.' },
    { t: 'Grouped vesicles', p: { grow: 1, pag: 1, infl: .8, lift: 1, tint: 1 }, x: 'Cells fall apart and small vesicles form inside the epidermis, grouped on a red base. They crust over and heal in about 7–10 days.' }
  ],
  facts: { Organism: 'HSV-1 (mostly oral) or HSV-2 (mostly genital)', Layer: 'Intraepidermal (keratinocytes)', Histology: 'Ballooning degeneration, multinucleated giant cells, intraepidermal vesicle', Spread: 'Direct contact, including from people without symptoms', Clinical: 'Grouped vesicles on a red base, then crusts; recurs at the same site', Treatment: 'Oral aciclovir or valaciclovir, started early; suppressive therapy for frequent recurrences' },
  pearl: 'HSV spreading over eczematous skin (eczema herpeticum) or near the eye needs urgent antiviral treatment.'
});

const ten = Object.assign({}, base, {
  key: 'ten', short: 'SJS/TEN', name: 'SJS / toxic epidermal necrolysis', color: '#8c2f2f', group: 'bullous', level: 'necro', split: .03,
  kicker: 'Drug reaction · keratinocyte death', tag: 'Drug-specific T cells trigger mass keratinocyte death, so the whole epidermis dies and peels off in sheets.',
  blisters: [{ x: 0, z: 0, rx: 4.2, rz: 2.6, h: .35 }], tumour: null, infl: { lymph: 1 }, cavFrac: .15, inflY0: -.1, inflYr: .5,
  fx: { atyp: true, atypAll: true, atypCol: ['#f0b9c3', '#e7a9b6'], color: { p: 'atyp', c: ['#b0525a', '#9c4049', '#c46a6f'] } },
  stages: [
    { t: 'Normal skin', p: {}, x: 'Usually 4–28 days after starting a new drug.' },
    { t: 'Drug-specific T cells arrive', p: { infl: .5 }, x: 'CD8+ T cells and NK cells recognise the drug (often linked to specific HLA types) and gather in the epidermis.' },
    { t: 'Keratinocytes die', p: { infl: .8, atyp: 1 }, x: 'They release granulysin, perforin and Fas ligand, and keratinocytes die en masse (apoptosis). Dead cells turn pink. Inflammation is surprisingly sparse.' },
    { t: 'Epidermis detaches', p: { infl: .6, atyp: 1, lift: 1 }, x: 'The dead epidermis separates from the dermis in sheets. Nikolsky sign is strongly positive. Under 10% of the body surface is SJS; over 30% is TEN. Mucosa (mouth, eyes, genitals) is almost always involved.' }
  ],
  facts: { Target: 'Keratinocytes (killed by drug-specific CD8+ T cells)', Antibody: 'None: T-cell mediated', Split: 'Subepidermal, under full-thickness necrotic epidermis', DIF: 'Negative (helps exclude autoimmune blistering)', Nikolsky: 'Positive', Triggers: 'Allopurinol, carbamazepine, lamotrigine, phenytoin, sulfonamides, NSAIDs (oxicams); Mycoplasma in children', Treatment: 'Stop the drug immediately; burns-unit or ICU-level care; eye care; specialist-guided immunomodulation' },
  pearl: 'This is a dermatological emergency. Use SCORTEN to estimate mortality, and record the culprit drug clearly so it is never given again.'
});

const nev = Object.assign({}, base, {
  key: 'nev', short: 'Naevus', name: 'Benign melanocytic naevus', color: '#7a5233', group: 'cancer', level: 'melanocyte', noFrame: true,
  kicker: 'Benign · compare with melanoma', tag: 'A common mole: orderly nests of melanocytes that get smaller and paler with depth.',
  blisters: [{ x: 0, z: 0, rx: 1.7, rz: 1.3, h: 0 }], tumour: 'nev', infl: {}, lesionWord: 'the naevus',
  fx: { color: { p: 'pigment', c: ['#8a5f42', '#7b5238'] } },
  kinds: [['Junctional nest', 'Neat, evenly spaced nests of melanocytes at the dermo-epidermal junction.'], ['Dermal naevus cell (upper)', 'Larger, pigmented naevus cells just under the junction.'], ['Dermal naevus cell (deep)', 'Smaller, paler cells deeper down. Getting smaller with depth is called maturation, and it is a key sign that a melanocytic lesion is benign.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'Single melanocytes sit along the basal layer.' },
    { t: 'Junctional naevus', p: { grow: 1, pigment: .7 }, x: 'Melanocytes form neat, evenly spaced nests at the junction. The mole is flat, round and evenly brown.' },
    { t: 'Compound naevus', p: { grow: 1, invade: 1, pigment: .8 }, x: 'Some nests drop into the dermis. Deeper cells get smaller and paler (maturation). The mole becomes slightly raised, but stays symmetrical.' },
    { t: 'Intradermal naevus', p: { grow: 1, mature: 1, invade: 1, pigment: .3 }, x: 'The junctional component fades and only dermal cells remain. Many adult moles end up as soft, skin-coloured bumps.' }
  ],
  facts: { Origin: 'Melanocytes (naevus cells)', 'Key risk': 'Childhood sun exposure; genetics. Large numbers raise melanoma risk', Histology: 'Symmetric, orderly nests; maturation with depth; no pagetoid spread', Spread: 'None: benign', Dermoscopy: 'Regular network or globules, symmetric, one or two colours', Treatment: 'None needed. Excise if changing, symptomatic or uncertain' },
  pearl: 'Compare it with melanoma in the same menu: orderly nests and maturation with depth here, against pagetoid spread and no maturation in melanoma.'
});

const ci = C.DISEASES.findIndex(d => d.key === 'mel');
C.DISEASES.splice(ci + 1, 0, nev);
const bi = C.DISEASES.map(d => d.group).lastIndexOf('bullous');
C.DISEASES.splice(bi + 1, 0, ten);
C.DISEASES.push(imp, tin, sca, hsv);
C.LEVELS.push({ k: 'necro', n: 'Whole epidermis dies' });

Object.assign(C.EXTRA, {
  ten: { labels: [['T cells', 'CD8+ and NK cells recognise the drug', [-1.4, .4, 0], 1], ['Epidermis', 'Full-thickness necrosis', [1.4, 1.3, 0], 2], ['Split', 'Dead epidermis lifts off the dermis', 'split', 3], ['', 'Skin peels off in sheets; Nikolsky strongly positive; mucosa involved', 'surf', 3, 'insp']],
    diff: ['<b>vs pemphigus and pemphigoid:</b> no autoantibody, so DIF is negative. The epidermis dies rather than coming unstuck.', '<b>vs SSSS:</b> SSSS splits high (Dsg1, like PF), with no mucosal involvement, and mostly affects young children. TEN is full-thickness.', '<b>Timing:</b> 4–28 days after a new drug. Always take a drug history.'] },
  nev: { labels: [['Melanocyte', 'Single, along the basal layer', 'mc', [0, 0]], ['Junction', 'Neat, even nests', [1.2, .2, 0], [1, 2]], ['Surface', 'Symmetric, evenly brown', 'dome', [1, 2]], ['Depth', 'Cells shrink and pale: maturation', 'deep', 2], ['', 'Regular network or globules, symmetric, one or two colours', 'surfL', [1, 2], 'derm']],
    diff: ['<b>vs melanoma:</b> symmetric and orderly, maturation with depth, no pagetoid spread, and no basement-membrane breach by atypical cells.', '<b>Dermoscopy:</b> one or two colours and a regular pattern.', '<b>Clinical:</b> stable over time. Change is the most important warning sign.'] },
  imp: { labels: [['Stratum corneum', 'Intact barrier to bacteria', [1.9, 2.55, 0], [0, 0]], ['Bacteria', 'Staph aureus clusters', 'deep', [1, 1]], ['Infection', 'Staph aureus and neutrophils', 'deep', 2], ['Split', 'Subcorneal blister (toxin cuts Dsg1)', 'dome', [2, 2]], ['Erosion', 'Red and moist, with a rim of scale', 'dome', 3], ['', 'Flaccid blister that bursts easily, often trunk or skin folds', 'surf', [2, 2], 'insp']],
    diff: ['<b>vs pemphigus foliaceus:</b> same split level and same target (Dsg1), but caused by a bacterial toxin, so DIF is negative and it settles with antibiotics.', '<b>Honey crust:</b> a classic clue.', '<b>vs SSSS:</b> in impetigo the bacteria are in the lesion. In SSSS the toxin spreads from a distant site.'] },
  tin: { labels: [['Stratum corneum', 'The only layer dermatophytes can use', [1.9, 2.55, 0], [0, 0]], ['Hyphae', 'In the stratum corneum only', 'deep', 1], ['Active edge', 'Scaly, raised, most fungus', [2, 2.7, 0], 2], ['', 'Itchy ring: scaly, raised edge with a clearing centre', 'dome', 2, 'insp'], ['', 'Whitish scale, follicular micropustules, broken hairs', 'surfL', 2, 'derm']],
    diff: ['<b>vs psoriasis or eczema:</b> an advancing scaly edge with central clearing, usually one-sided. Scrape the edge for KOH.', '<b>Depth:</b> only dead keratin. Fungus never enters living epidermis in healthy people.', '<b>Tinea incognito:</b> steroids hide the inflammation and let the fungus spread.'] },
  sca: { labels: [['Stratum corneum', 'Where the mite will burrow', [1.9, 2.55, 0], [0, 0]], ['Mite', 'Female mite at the end of the burrow', [1.15, 2.78, -.3], 1], ['Burrow', 'Eggs and droppings in the stratum corneum', [-1.25, 2.62, -.34], 1], ['Infiltrate', 'Eosinophils and lymphocytes', [-1.6, -.6, 0], 2], ['', 'Short, wavy grey line (burrow) in finger webs or wrists', [-.3, 2.66, -.34], 1, 'insp'], ['', 'Dark triangle (mite) at the end of a line: jet with contrail', [1.5, 2.7, -.3], 1, 'derm'], ['', 'Very itchy papules spreading well beyond the burrows', 'surfL', 2, 'insp']],
    diff: ['<b>Itch out of proportion:</b> it is an allergic reaction, so itch spreads far beyond the burrows and starts weeks after infection.', '<b>Clues:</b> finger webs and wrists, worse at night, family members itchy too.', '<b>Treatment fails if:</b> contacts aren\'t treated at the same time.'] },
  hsv: { labels: [['Nerve', 'Virus travels down from the ganglion', [1.2, -1.4, 1.6], 1], ['Ballooning', 'Swollen cells fuse into giant cells', [.3, 1.3, 0], 2], ['Vesicles', 'Inside the epidermis, grouped', 'dome', 3], ['', 'Grouped vesicles on a red base, crusting later', 'surf', 3, 'insp']],
    diff: ['<b>vs zoster (VZV):</b> same histology (giant cells), but zoster follows a whole dermatome on one side and is more painful.', '<b>vs impetigo:</b> grouped vesicles that recur at the same site, with a tingling prodrome.', '<b>Tzanck or PCR:</b> PCR of vesicle fluid is the test of choice.'] }
});

C.GROUPS.find(g => g.key === 'cancer').name = 'Skin cancers & moles';
C.GROUPS.push({
  key: 'infect', name: 'Infections', levels: [{ k: 'corneum', n: 'Stratum corneum' }, { k: 'spinous', n: 'Living epidermis (keratinocytes)' }],
  ladderTitle: 'Where the organism lives', cols: ['Organism', 'Layer', 'Histology', 'Spread'], conceptTitle: 'Same layers, different invaders',
  concept: "<p><b>Bacteria (impetigo):</b> toxins cut cell junctions, mimicking pemphigus foliaceus.</p><p style='margin-top:8px'><b>Fungi (tinea):</b> live only in dead keratin and grow outward in rings.</p><p style='margin-top:8px'><b>Mites (scabies):</b> burrow in the stratum corneum. The rash is mostly an allergic reaction to them.</p><p style='margin-top:8px'><b>Viruses (HSV):</b> infect living keratinocytes, which swell and fuse into giant cells.</p>"
});

// Review status and sources. Edit these as content gets checked: set `by` and `date` per disease.
const BOOKS = {
  general: ['Bolognia JL et al. <i>Dermatology</i>, Elsevier (latest edition)', "<i>Rook's Textbook of Dermatology</i>, Wiley-Blackwell (latest edition)"],
  path: ['Patterson JW. <i>Weedon\'s Skin Pathology</i>, Elsevier (latest edition)']
};
C.SOURCES = BOOKS;
C.DISEASES.forEach(d => { d.review = d.review || { by: null, date: null }; });

// ---------- references ----------
// Per disease: refs = numbered list (Vancouver style); cite = which numbers support which fact / the pearl.
// Stage text is cited with a `cite` array on the stage itself, e.g. stages[2].cite = [1].
// Example (fill in real details):
// C.REFS.bp = {
//   refs: [{ text: 'Author AB, Author CD. Title of article. <i>Journal Abbrev</i>. 2024;12(3):100-10.', doi: '10.xxxx/xxxxx' }],
//   cite: { Target: [1], Treatment: [1], pearl: [1] },
//   stages: { 2: [1] }
// };
C.REFS = C.REFS || {};
C.applyRefs = () => C.DISEASES.forEach(d => {
  const r = C.REFS[d.key]; if (!r) return;
  d.refs = r.refs || []; d.cite = r.cite || {};
  Object.entries(r.stages || {}).forEach(([i, n]) => { if (d.stages[i]) d.stages[i].cite = n; });
});
C.applyRefs();
// numbered citation markers: C.sup(d, [1, 3]) -> superscript "1,3" linking to the reference list
C.sup = (d, nums) => {
  if (!nums || !nums.length || !(d.refs || []).length) return '';
  return `<sup class="cite">${nums.map(n => `<a href="#ref-${n}" title="${String((d.refs[n - 1] || {}).text || '').replace(/<[^>]+>/g, '').replace(/"/g, '&quot;')}">${n}</a>`).join(',')}</sup>`;
};
})();
