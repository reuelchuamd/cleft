// Disease groups, normal-skin landing tour and skin cancers
(function () {
const C = window.CLEFT;
C.DISEASES.forEach(d => d.group = d.group || 'bullous');
const LES = [{ x: 0, z: 0, rx: 2.4, rz: 1.8, h: 0 }];
const base = { split: 0, targets: {}, abColor: '#d4a017', acanRow: null, tomb: false, infl: { lymph: 1 }, cavFrac: 0, inflY0: -.3, inflYr: 1.7, inflR: 1.2 };

Object.assign(C.LAYERS, {
  tumour: { n: "Lesion cells", c: "#5d5099", d: "Malignant cells. Click one in a cancer view for details." },
  cleft: { n: "Retraction cleft", c: "#fbf1e6", d: "A gap between BCC nests and the surrounding stroma. It's a processing artefact on histology, but a very useful diagnostic clue." },
  tel: { n: "Telangiectasia", c: "#c22f33", d: "Fine dilated vessels on the surface. On a BCC they branch like a tree (arborising), which is a key dermoscopy sign." }
});

const normal = Object.assign({}, base, {
  key: "normal", short: "Normal", name: "Normal skin", color: "#8a5a44", group: "normal", noFrame: true,
  kicker: "Start here · healthy skin", tag: "Learn the structures first. Every disease on this site changes one of them.",
  blisters: LES,
  stages: [
    { t: "A block of healthy skin", p: {}, x: "Epidermis on top, the junction below it, then the dermis, with a hair follicle on the left and a sweat gland on the right. Drag to spin, use the scan plane to slice through, and click anything to identify it. Not to scale." },
    { t: "Epidermis", p: {}, keep: ['corneum', 'granular', 'spinous', 'basal', 'nucleus', 'kgran', 'dendrite', 'dsgL', 'dsgU'], x: "Four layers of keratinocytes. Cells are made in the basal layer and move up through the spinous and granular layers, becoming flat dead corneocytes in about four weeks. Desmosomes (dots) hold them together. Melanocytes (brown, with dendrites) sit in the basal layer." },
    { t: "Dermo-epidermal junction", p: {}, keep: ['basal', 'bm', 'hd', 'col7', 'capillary'], x: "Hemidesmosomes rivet basal cells to the basement membrane, and anchoring fibrils (collagen VII) tie it to the dermis. This zone fails in pemphigoid and EBA, and cancers become invasive by crossing it." },
    { t: "Dermis", p: {}, keep: ['papillary', 'reticular', 'collagen', 'elastic', 'fibro', 'vessel', 'rbc', 'nerve', 'capillary'], x: "Loose papillary dermis with capillary loops, then the dense reticular dermis of collagen and elastic fibres made by fibroblasts. Vessels and nerves run through it." },
    { t: "Appendages", p: {}, keep: ['follicle', 'hair', 'sebaceous', 'arrector', 'sweat'], x: "A hair follicle with its sebaceous gland and arrector pili muscle, and an eccrine sweat gland coiled deep in the dermis." }
  ],
  facts: { Epidermis: "Keratinocytes (about 95%), melanocytes, Langerhans cells, Merkel cells", Turnover: "About 4 weeks from basal layer to surface", Junction: "Hemidesmosomes, lamina lucida, lamina densa, anchoring fibrils", Dermis: "Papillary (loose) and reticular (dense collagen)", Appendages: "Hair follicles, sebaceous, eccrine and apocrine glands" },
  pearl: "Pick a disease from the menus above to see which structure it attacks."
});

const bcc = Object.assign({}, base, {
  key: "bcc", short: "BCC", name: "Basal cell carcinoma", color: "#5b4fa8", group: "cancer", level: "basal",
  kicker: "Keratinocyte cancer · basal cells", tag: "Basaloid nests bud down from the basal layer. Slow and locally destructive, but it almost never spreads.",
  blisters: LES, tumour: "bcc", fx: { ulcer: true, tel: true, color: { p: 'tel', c: ['#f6e6e4', '#f1dcd9', '#f8ece6'] } },
  cellInfo: ["Basaloid tumour cells", "Small cells with little cytoplasm, like basal keratinocytes. The outer row lines up in a fence (peripheral palisading). Hedgehog pathway switched on (PTCH1 or SMO mutation)."],
  stages: [
    { t: "Normal skin", p: {}, x: "Basal keratinocytes sit on the basement membrane. Years of UV exposure damage their DNA." },
    { t: "Basal cells start to grow", p: { grow: .3, infl: .1 }, x: "UV-induced mutations in PTCH1 (or SMO) switch Hedgehog signalling on permanently. Basaloid cells bud down from the basal layer into the papillary dermis." },
    { t: "Nests in the dermis", p: { grow: 1, invade: 1, cleft: 1, infl: .3 }, x: "Rounded nests of basaloid cells with a palisaded edge. Clefts open between the nests and the surrounding stroma. The nests stay wrapped in basement membrane." },
    { t: "Pearly nodule and ulcer", p: { grow: 1, invade: 1, cleft: 1, infl: .4, tel: 1, ulcer: 1 }, x: "The surface turns pearly with fine branching vessels (arborising telangiectasia). The centre may break down into an ulcer with a rolled edge, the 'rodent ulcer'. It destroys tissue locally but almost never metastasises." }
  ],
  facts: { Origin: "Basal keratinocytes", "Key risk": "Intermittent intense UV, fair skin, older age, immunosuppression", Growth: "Slow; locally invasive", Histology: "Basaloid nests, peripheral palisading, retraction clefts", Spread: "Metastasis is very rare", Dermoscopy: "Arborising vessels, blue-grey ovoid nests, ulceration", Treatment: "Excision (Mohs for high-risk facial sites); imiquimod, 5-FU or PDT for superficial BCC; hedgehog inhibitors for advanced disease" },
  pearl: "BCC is the most common skin cancer. Look for a pearly papule with a rolled edge and fine vessels, often on the face, ears or nose."
});

const scc = Object.assign({}, base, {
  key: "scc", short: "SCC", name: "Squamous cell carcinoma", color: "#c0563f", group: "cancer", level: "squamous",
  kicker: "Keratinocyte cancer · squamous cells", tag: "Atypical keratinocytes fill the epidermis, then break through the basement membrane as keratinising tongues.",
  blisters: LES, tumour: "scc", fx: { breach: true, atyp: true, keratin: true, color: { p: 'keratin', c: ['#f3e8cf', '#ebdfc2', '#f6eed8', '#e2d2b0'] } },
  cellInfo: ["Atypical squamous cells", "Large pink keratinocytes with enlarged, irregular nuclei. Many still try to make keratin, so whorls of keratin (pearls, pink) form inside the tumour."],
  stages: [
    { t: "Normal skin", p: {}, x: "Keratinocytes mature in order from the basal layer to the surface." },
    { t: "Actinic keratosis", p: { atyp: .35, keratin: .35 }, x: "Long-term UV damage (TP53 mutations) creates atypical keratinocytes in the lower epidermis. The surface becomes rough and scaly." },
    { t: "SCC in situ (Bowen's disease)", p: { atyp: 1, keratin: .7, infl: .2 }, x: "Atypical cells now fill the whole thickness of the epidermis, but the basement membrane is intact. Not yet invasive." },
    { t: "Invasive SCC", p: { atyp: 1, keratin: 1, invade: 1, infl: .5 }, x: "Tongues of atypical squamous cells break through the basement membrane into the dermis, forming keratin pearls. Clinically a tender, keratotic, often fast-growing nodule that can spread to lymph nodes." }
  ],
  facts: { Origin: "Squamous keratinocytes", "Key risk": "Cumulative UV, actinic keratoses, immunosuppression (e.g. transplant), HPV, chronic wounds or scars", Growth: "Weeks to months; can be rapid", Histology: "Atypical keratinocytes, keratin pearls, invasion past the basement membrane", Spread: "Lymph nodes in a minority; higher risk on lip or ear, over 2 cm, deep or perineural invasion", Treatment: "Excision with margins; radiotherapy; cemiplimab for advanced disease" },
  pearl: "A tender, fast-growing keratotic lump is SCC (or keratoacanthoma) until proven otherwise. Organ transplant recipients develop many more SCCs."
});

const mel = Object.assign({}, base, {
  key: "mel", short: "Melanoma", name: "Melanoma", color: "#3b2a24", group: "cancer", level: "melanocyte",
  kicker: "Melanocytic cancer", tag: "Atypical melanocytes spread along the junction, climb up through the epidermis, then grow down into the dermis.",
  blisters: [{ x: 0, z: 0, rx: 2.5, rz: 1.7, h: 0 }], tumour: "mel", fx: { breach: true, color: { p: 'pigment', c: ['#3a2418', '#5a3a26', '#2a1d18', '#7a5236', '#4c5566', '#8a6448'] } },
  cellInfo: ["Atypical melanocytes", "Pigmented cells with large nuclei. In the epidermis they sit singly and in irregular nests. Deep in the dermis they don't mature or lose size as benign naevus cells do, and they often carry less pigment."],
  stages: [
    { t: "Normal skin", p: {}, x: "Melanocytes (brown, with dendrites) sit singly along the basal layer, about one for every 10 basal cells in a tissue section." },
    { t: "Radial growth at the junction", p: { grow: 1, pigment: .55, infl: .1 }, x: "Atypical melanocytes multiply along the dermo-epidermal junction, singly and in nests (BRAF V600E in about half). The lesion widens with uneven colour and an irregular border: the ABCD changes." },
    { t: "Pagetoid spread: melanoma in situ", p: { grow: 1, pag: 1, pigment: .85, infl: .2 }, x: "Cells climb up through the epidermis like scattered buckshot, a strong histology clue. Everything is still above the basement membrane." },
    { t: "Vertical growth into the dermis", p: { grow: 1, pag: 1, invade: 1, pigment: 1, infl: .45 }, x: "A nodule breaks through the basement membrane and grows down, and deeper cells lose pigment. Breslow thickness, measured from the top of the granular layer to the deepest tumour cell, is the strongest predictor of outcome." }
  ],
  facts: { Origin: "Melanocytes", "Key risk": "Many or atypical naevi, sunburn, fair skin, family history", Growth: "Radial phase, then vertical (nodular melanoma goes vertical early)", Histology: "Atypical melanocytes, pagetoid spread, no maturation with depth", Spread: "Lymph nodes and distant organs; risk rises with Breslow thickness", Dermoscopy: "Atypical network, irregular streaks and globules, blue-white veil, regression", Treatment: "Wide local excision; sentinel node biopsy for thicker lesions; immunotherapy or BRAF/MEK inhibitors for advanced disease" },
  pearl: "Look for the 'ugly duckling': the mole that doesn't match the patient's others. The dermoscopy features you'd learn in an atlas map onto these layers."
});

C.DISEASES.unshift(normal);
C.DISEASES.push(bcc, scc, mel);

Object.assign(C.EXTRA, {
  normal: { labels: [["Epidermis", "Renews about every 4 weeks", [2.4, 1.5, 0], [0, 1]], ["Melanocyte", "Basal layer, with dendrites", "mc", [1, 1]], ["Junction", "Basement membrane", [.6, 0, 0], [0, 0]], ["Junction", "Hemidesmosomes and anchoring fibrils", [.6, 0, 0], [2, 2]], ["Dermis", "Collagen, vessels, nerves", [-1, -1.9, 0], [0, 0]], ["Papillary dermis", "Loose, with capillary loops", [.4, -.3, 0], [3, 3]], ["Reticular dermis", "Dense collagen and elastic fibres", [-1, -1.9, 0], [3, 3]], ["Hair follicle", "With sebaceous gland", [-4.1, 1.3, -.15], [0, 0]], ["Hair follicle", "Sebaceous gland, arrector pili", [-4.1, 1.3, -.15], [4, 4]], ["Sweat gland", "Coil deep in the dermis", [4.2, -3, -.1], [0, 0]], ["Sweat gland", "Eccrine coil, duct to a pore", [4.2, -3, -.1], [4, 4]]] },
  bcc: { labels: [["Basal layer", "UV damages its DNA", [.6, .2, 0], [0, 0]], ["Buds", "Basaloid cells grow down", "deep", [1, 1]], ["Nests", "Basaloid cells, palisaded edge", "deep", 2], ["Basement membrane", "Still wraps the nests", "split", 2], ["Surface", "Pearly, telangiectasia, may ulcerate", "dome", 3], ["", "Arborising vessels, blue-grey ovoid nests, ulceration", "surf", 3, "derm"]],
    diff: ["<b>vs SCC:</b> nests of small blue basaloid cells with palisading and clefts, not large pink keratinising cells.", "<b>Behaviour:</b> grows slowly and destroys tissue locally, but metastasis is very rare.", "<b>Surface:</b> pearly with arborising vessels. SCC is usually scaly and keratotic."] },
  scc: { labels: [["Epidermis", "Keratinocytes mature in order", [1.3, 1.5, 0], [0, 0]], ["Atypia", "Lower epidermis only", [1.3, .9, 0], [1, 1]], ["Surface", "Rough, scaly", "dome", [1, 1]], ["Atypia", "Full thickness of the epidermis", [1.3, 1.5, 0], [2, 3]], ["Surface", "Thick keratin scale", "dome", 2], ["Basement membrane", "Intact: still in situ", "split", [2, 2]], ["Basement membrane", "Breached: now invasive", "split", 3], ["Invasion", "Tongues and keratin pearls", "deep", 3]],
    diff: ["<b>Precursors:</b> actinic keratosis (lower epidermis), then Bowen's (full thickness), then invasion. Only the last crosses the basement membrane.", "<b>vs BCC:</b> keratinising pink cells and keratin pearls, a scaly surface, and a real (if small) risk of spreading.", "<b>vs keratoacanthoma:</b> similar crater with a keratin plug. Usually treated as SCC."] },
  mel: { labels: [["Melanocyte", "Single, along the basal layer", "mc", [0, 0]], ["Junction", "Atypical cells, singly and in nests", "split", 1], ["Surface", "Asymmetric, uneven colour", "dome", 1], ["Pagetoid cells", "Climbing up the epidermis", [1.3, 1.8, 0], 2], ["Basement membrane", "Still intact: in situ", [.6, 0, 0], [2, 2]], ["Breslow depth", "Deepest tumour cell", "deep", 3], ["", "Atypical network, irregular streaks and globules, blue-white veil, regression", "surf", 1, "derm"]],
    diff: ["<b>In situ vs invasive:</b> radial growth and pagetoid cells stay above the basement membrane. Vertical growth crosses it.", "<b>vs benign naevus:</b> naevus cells get smaller and lighter with depth (maturation). Melanoma cells don't.", "<b>Prognosis:</b> Breslow thickness and ulceration matter most, so measure depth, not width."] }
});

const L = C.LEVELS;
C.GROUPS = [
  { key: 'normal', name: 'Normal skin', single: true, section: 'normal', conceptTitle: 'How the layers connect', concept: "<p><b>Cell to cell:</b> desmosomes (desmogleins) hold keratinocytes together. They fail in pemphigus.</p><p style='margin-top:8px'><b>Cell to basement membrane:</b> hemidesmosomes (BP180, BP230). They fail in bullous pemphigoid.</p><p style='margin-top:8px'><b>Basement membrane to dermis:</b> anchoring fibrils (collagen VII). They fail in EBA.</p><p style='margin-top:8px'><b>The basement membrane as a border:</b> skin cancers that haven't crossed it are 'in situ'. Crossing it makes them invasive.</p>" },
  { key: 'bullous', name: 'Autoimmune bullous & drug reactions', section: 'inflam', levels: L, ladderTitle: 'Where the skin splits', cols: ['Target', 'Antibody', 'Split', 'DIF', 'Nikolsky'], conceptTitle: 'Why mucosa vs skin?', concept: C.CONCEPT },
  { key: 'inflam', name: 'Papulosquamous, eczematous & urticaria', section: 'inflam' },
  { key: 'infect', name: 'Infections', section: 'inflam' },
  { key: 'cancer', name: 'Neoplasms', levels: [{ k: 'basal', n: 'Basal keratinocytes' }, { k: 'squamous', n: 'Squamous keratinocytes' }, { k: 'melanocyte', n: 'Melanocytes' }], section: 'neo', ladderTitle: 'Cell of origin', cols: ['Origin', 'Key risk', 'Histology', 'Spread'], conceptTitle: 'When does it become invasive?',
    concept: "<p><b>The basement membrane is the line.</b> Actinic keratosis, Bowen's disease and melanoma in situ all stay above it. Once cells cross it they can reach vessels and lymphatics.</p><p style='margin-top:8px'><b>BCC is the exception:</b> its nests push deep and destroy tissue but stay wrapped in basement membrane, so they almost never spread.</p><p style='margin-top:8px'><b>Depth, not width:</b> for melanoma, Breslow thickness drives staging and the need for sentinel node biopsy.</p>" }
];
C.SECTIONS = [
  { key: 'normal', name: '' },
  { key: 'inflam', name: 'Inflammatory' },
  { key: 'neo', name: 'Neoplastic' }
];
})();
