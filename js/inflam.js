// Inflammatory skin diseases: one example of each main reaction pattern
(function () {
const C = window.CLEFT;
const LES = [{ x: 0, z: 0, rx: 2.4, rz: 1.8, h: 0 }];
const base = { group: 'inflam', split: 0, targets: {}, abColor: '#d4a017', acanRow: null, tomb: false, cavFrac: 0, inflY0: -.15, inflYr: 1, inflR: 1.1, lesionWord: 'the lesion' };

const pso = Object.assign({}, base, {
  key: 'pso', short: 'Psoriasis', name: 'Plaque psoriasis', color: '#c23b4a', level: 'epi', noFrame: true,
  kicker: 'Psoriasiform · IL-23/IL-17 axis', tag: 'T cells push keratinocytes to multiply so fast that the epidermis thickens and sheds silvery scale.',
  blisters: LES, tumour: 'pso', infl: { lymph: .7, neut: .3 },
  fx: { acanth: 1, nogran: true, keratin: true, cap: true, color: { p: 'keratin', c: ['#eef1f4', '#e4e8ee', '#f6f7f9', '#dfe3ea'] } },
  kinds: [['Proliferating keratinocytes', 'Extra keratinocytes thicken the epidermis (acanthosis) and lengthen the rete ridges evenly. Turnover drops from about 4 weeks to about 3–5 days.'],
    ['Neutrophils (Munro microabscess)', 'Neutrophils drawn in by IL-17-driven chemokines collect in the parakeratotic stratum corneum.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'Keratinocytes take about four weeks to travel from the basal layer to the surface.' },
    { t: 'Immune trigger', p: { infl: .5, cap: .4 }, x: 'Dendritic cells release IL-23, which drives Th17 cells to make IL-17 and IL-22. Triggers include strep throat, stress, drugs (lithium, beta-blockers) and skin injury (Koebner effect). Capillaries in the dermal papillae begin to dilate.' },
    { t: 'Keratinocytes multiply', p: { infl: .8, cap: .8, acanth: .7, keratin: .3 }, x: 'Keratinocytes now reach the surface in about 3–5 days instead of about 4 weeks. The epidermis thickens (acanthosis) and the rete ridges lengthen to an even depth.' },
    { t: 'Silvery plaque', p: { infl: 1, cap: 1, acanth: 1, keratin: 1, munro: 1 }, x: 'Cells arrive too fast to mature: they keep their nuclei (parakeratosis) and the granular layer disappears. Silvery scale builds up, and neutrophils collect in it (Munro microabscesses). Dilated capillaries sit just under a thin layer of epidermis, so picking off scale causes pinpoint bleeding (Auspitz sign).' }
  ],
  facts: { 'Key cells': 'Th17 cells, neutrophils, hyperproliferating keratinocytes', Epidermis: 'Thickened; granular layer lost; parakeratosis', Histology: 'Regular acanthosis, Munro microabscesses, dilated papillary capillaries', Trigger: 'Genes (HLA-C*06:02), strep infection, drugs, trauma (Koebner)', Clinical: 'Well-defined red plaques with silvery scale on extensors and scalp; nail pitting', Dermoscopy: 'White scales and evenly spread dotted vessels on a red background; tiny red drops when scale is removed', Associations: 'Psoriatic arthritis, metabolic syndrome, cardiovascular disease', Treatment: 'Topical steroid + vitamin D analogue; phototherapy; methotrexate; biologics against TNF, IL-17 or IL-23' },
  pearl: 'Ask about joint pain and check the nails: up to about 30% of people with psoriasis develop psoriatic arthritis.'
});

const ecz = Object.assign({}, base, {
  key: 'ecz', short: 'Eczema', name: 'Atopic eczema', color: '#c9892b', level: 'epi', noFrame: true, split: 1.2,
  kicker: 'Spongiotic · barrier failure and Th2', tag: 'A leaky barrier plus Th2 inflammation lets fluid seep between keratinocytes into tiny vesicles. Scratching then thickens the skin.',
  blisters: [{ x: -1.3, z: -.5, rx: .55, rz: .5, h: .32 }, { x: .2, z: .6, rx: .6, rz: .5, h: .36 }, { x: 1.4, z: -.4, rx: .5, rz: .45, h: .3 }, { x: -.2, z: -1.1, rx: .45, rz: .4, h: .28 }],
  area: { rx: 2.5, rz: 1.8 }, tumour: 'ecz', infl: { lymph: .6, eos: .4 }, cavFrac: .15, cavityWord: 'spongiotic vesicles',
  fx: { spong: true, filag: true, keratin: true, acanth: .55, color: { p: 'crust', c: ['#e6c07a', '#d9ad62', '#f0d79a', '#cf9f55'] } },
  kinds: [['Lymphocytes (exocytosis)', 'T cells moving up into the spongiotic epidermis.'], ['Proliferating keratinocytes', 'Extra keratinocytes from months of scratching (lichenification).']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'Filaggrin from the keratohyalin granules (dark dots in the granular layer) helps build a watertight stratum corneum.' },
    { t: 'Leaky barrier', p: { barrier: 1, infl: .2 }, x: 'Loss-of-function variants in filaggrin (FLG) and reduced lipids weaken the stratum corneum. Water escapes, and allergens and Staph aureus get in. Notice the keratohyalin granules thinning out.' },
    { t: 'Spongiosis', p: { barrier: 1, infl: .7, lift: 1, grow: 1 }, x: 'Th2 cells release IL-4 and IL-13. Fluid seeps between keratinocytes (spongiosis) and pools into tiny vesicles inside the epidermis. Lymphocytes move up into it. IL-31 drives intense itch.' },
    { t: 'Weeping and crusting', p: { barrier: 1, infl: .8, lift: .6, grow: 1, crust: 1, keratin: .3 }, x: 'Vesicles burst and the serum dries into yellow crust. Staph aureus colonisation is common and can infect the eczema (impetiginisation).' },
    { t: 'Lichenification', p: { barrier: 1, infl: .5, lift: .15, grow: .5, crust: .2, keratin: 1, acanth: 1 }, x: 'Months of scratching thicken the epidermis and scale. The skin becomes leathery, with exaggerated skin markings.' }
  ],
  facts: { 'Key cells': 'Th2 cells (IL-4, IL-13, IL-31), eosinophils', Epidermis: 'Spongiosis and vesicles; thickened when chronic', Histology: 'Spongiotic dermatitis with lymphocyte exocytosis', Trigger: 'FLG variants, irritants, heat, sweat, Staph aureus, allergens', Clinical: 'Itchy, ill-defined patches: flexures in older children and adults, face and extensors in infants', Dermoscopy: 'Patchy dotted vessels with yellow serocrusts or scale (yellow crusts dominate when acute, scale and vessels when chronic)', Associations: 'Food allergy, asthma, allergic rhinitis (the atopic march)', Treatment: 'Emollients and soap substitutes; topical steroids or calcineurin inhibitors; phototherapy; dupilumab, JAK inhibitors' },
  pearl: 'Clusters of punched-out erosions in a flare suggest eczema herpeticum (HSV). It needs urgent aciclovir.'
});

const lp = Object.assign({}, base, {
  key: 'lp', short: 'LP', name: 'Lichen planus', color: '#8a3f7a', level: 'dej', lesionWord: 'the papule',
  kicker: 'Interface (lichenoid) · T cells attack basal cells', tag: 'A dense band of T cells hugs the junction and kills basal keratinocytes, producing purple, flat-topped papules.',
  blisters: LES, tumour: 'lp', infl: { lymph: 1 }, inflY0: -.1, inflYr: .5, inflR: 1,
  fx: { iface: true, hgran: true, keratin: true, tel: true, telColor: '#f4f1ec', color: { p: 'tint', c: ['#8e5a86', '#7d4c7a', '#9a6a92', '#a27a9c'] } },
  telInfo: ['Wickham striae', 'Fine white lines on the surface of the papule, from wedge-shaped thickening of the granular layer underneath (hypergranulosis). Easiest to see with dermoscopy.'],
  kinds: [['Lymphocytes (lichenoid band)', 'CD8+ T cells packed along the junction, attacking basal keratinocytes.'], ['Civatte body', 'An apoptotic keratinocyte: the pink, shrunken remains of a basal cell killed by T cells.'], ['Melanophage', 'A macrophage that has eaten pigment dropped from damaged basal cells. This causes the brown staining left after LP heals.']],
  stages: [
    { t: 'Normal skin', p: {}, x: 'A neat row of basal keratinocytes sits on the basement membrane.' },
    { t: 'T cells gather at the junction', p: { grow: .6, infl: .4 }, x: 'CD8+ T cells collect in a dense band just under the epidermis, probably reacting to an altered antigen on basal keratinocytes.' },
    { t: 'Basal cells destroyed', p: { grow: 1, pag: 1, iface: 1, infl: .8, hgran: .5 }, x: 'The T cells kill basal keratinocytes (interface damage). Dying cells become pink Civatte bodies, and pigment drops into the dermis, where macrophages take it up (melanophages). The rete ridges take on a sawtooth shape.' },
    { t: 'Purple papule', p: { grow: 1, pag: 1, iface: 1, infl: 1, hgran: 1, keratin: .4, tint: 1, tel: 1 }, x: 'The granular layer thickens in wedges (hypergranulosis), which shows on the surface as fine white lines (Wickham striae). The papules are purple, flat-topped and itchy, and they often heal with brown pigmentation.' }
  ],
  facts: { 'Key cells': 'CD8+ T cells in a band at the junction', Epidermis: 'Basal cell damage, hypergranulosis, sawtooth rete ridges', Histology: 'Lichenoid band infiltrate, Civatte bodies, melanophages', Trigger: 'Often unknown; drugs (lichenoid drug eruption); hepatitis C in some regions', Clinical: 'Purple, polygonal, flat-topped, itchy papules on wrists, shins and lower back; lacy white patches in the mouth', Dermoscopy: 'Wickham striae: pearly-white lines, usually in a network, on a violet background, with dotted vessels at the edge', Associations: 'Oral and genital LP; hepatitis C in some populations', Treatment: 'Potent topical or intralesional steroids; phototherapy or acitretin for widespread disease' },
  pearl: 'Always look in the mouth. Erosive oral or genital LP needs long-term follow-up because of a small risk of SCC.'
});

const urt = Object.assign({}, base, {
  key: 'urt', short: 'Urticaria', name: 'Urticaria', color: '#e06f8f', group: 'inflam', level: 'derm', split: -1, lesionWord: 'the wheal', cavityWord: 'dermal oedema',
  kicker: 'Dermal · mast cell degranulation', tag: 'Mast cells release histamine, vessels leak, and fluid swells the upper dermis into a wheal that fades within 24 hours.',
  blisters: [{ x: 0, z: 0, rx: 2.7, rz: 1.9, h: .75 }], tumour: 'urt', infl: { eos: .6, neut: .4 }, inflY0: -1.2, inflYr: 1.2,
  fx: { color: { p: 'tint', c: ['#f4b9b4', '#f7cdc8', '#f0a8a3', '#f9dcd8'] } },
  kinds: [['Mast cell', 'Sits around dermal vessels, packed with histamine granules. IgE bound to its surface can trigger it to release them.'], ['Mast cell granules', 'Contain histamine. Once released, histamine dilates and leaks vessels, causing redness, swelling and itch.']],
  stages: [
    { t: 'Normal skin', p: { grow: 1 }, x: 'Mast cells (purple, near the vessels) sit in the dermis, packed with histamine granules.' },
    { t: 'Mast cells activated', p: { grow: 1 }, x: 'An allergen cross-links IgE on mast cells, or a non-allergic trigger (infection, NSAIDs, opioids, physical stimuli) acts on them directly. In chronic spontaneous urticaria, autoantibodies to IgE or its receptor can be responsible.' },
    { t: 'Degranulation', p: { grow: 1, pag: 1, infl: .3, tint: .5 }, x: 'Mast cells release histamine, leukotrienes and prostaglandins. Vessels dilate, causing redness and a flare, and the skin itches.' },
    { t: 'Wheal', p: { grow: 1, pag: 1, infl: .6, lift: 1, tint: 1 }, x: 'Leaky vessels let fluid into the upper dermis (oedema), raising a pale, itchy wheal with a red flare. The epidermis is normal, so there is no scale.' },
    { t: 'Fades within 24 hours', p: { grow: 1, pag: .2, infl: .1, lift: .05, tint: .1 }, x: 'The fluid is reabsorbed and each wheal fades within 24 hours without a mark. Wheals that last longer or leave bruising suggest urticarial vasculitis.' }
  ],
  facts: { 'Key cells': 'Mast cells (histamine), eosinophils', Epidermis: 'Normal', Histology: 'Dermal oedema with sparse eosinophils and neutrophils around vessels', Trigger: 'Allergens (IgE), infections, NSAIDs, physical stimuli; often none found', Clinical: 'Itchy wheals that come and go within 24 hours, with or without angio-oedema', Associations: 'Angio-oedema; anaphylaxis if systemic', Treatment: 'Non-sedating H1 antihistamines, up to 4 times the standard dose; omalizumab for chronic spontaneous urticaria' },
  pearl: 'Wheals with lip, tongue or throat swelling, wheeze or low blood pressure means anaphylaxis: give IM adrenaline. Angio-oedema without wheals: think ACE inhibitors or C1-esterase inhibitor deficiency.'
});

C.DISEASES.push(pso, ecz, lp, urt);

Object.assign(C.EXTRA, {
  pso: { labels: [['Infiltrate', 'Dendritic cells and Th17 cells', [-1.6, -.6, 0], 1], ['Capillaries', 'Beginning to dilate', [.4, -.3, 0], [1, 1]], ['Capillaries', 'Dilated in the papillae', [.4, -.3, 0], [2, 2]], ['Capillaries', 'Dilated, just under thin epidermis', [.4, -.3, 0], 3], ['Epidermis', 'Thickened, long even rete ridges', [1.3, 1.6, 0], [2, 2]], ['Epidermis', 'Thickened; granular layer lost', [1.3, 2.4, 0], 3], ['Scale', 'Silvery, parakeratotic; Munro microabscesses', 'dome', 3], ['', 'Well-defined red plaque with silvery scale; pinpoint bleeding when scale is lifted', 'surfL', 3, 'insp'], ['', 'White scale over evenly spread dotted vessels on a red background', 'surf', 3, 'derm']],
    diff: ['<b>vs eczema:</b> sharp edges, thick silvery scale, extensor sites. Eczema is ill-defined, weepy or leathery, and favours flexures.', '<b>Histology:</b> even thickening with the granular layer lost and Munro microabscesses, rather than fluid between cells.', '<b>Driver:</b> the IL-23/IL-17 axis, which is why IL-17 and IL-23 biologics work so well.'] },
  ecz: { labels: [['Granular layer', 'Keratohyalin (filaggrin) granules', [1.9, 2.3, 0], [0, 0]], ['Barrier', 'Filaggrin granules depleted', [1.9, 2.3, 0], 1], ['Vesicles', 'Spongiotic, inside the epidermis', 'dome', [2, 2]], ['Lymphocytes', 'Moving up into the epidermis', [-1.4, 1.1, 0], [2, 3]], ['Crust', 'Dried serum; Staph aureus common', 'dome', [3, 3]], ['Lichenification', 'Thick epidermis and scale', 'dome', 4], ['', 'Itchy, ill-defined red patch', 'surfL', [2, 2], 'insp'], ['', 'Yellow serocrusts (yellow clod sign)', 'surf', [3, 3], 'derm'], ['', 'Patchy dotted vessels and scale', 'surf', 4, 'derm']],
    diff: ['<b>vs psoriasis:</b> fluid between keratinocytes (spongiosis) rather than pure overgrowth; ill-defined edges; intense itch.', '<b>Driver:</b> barrier failure plus Th2 cytokines (IL-4, IL-13, IL-31), the targets of dupilumab and related drugs.', '<b>Chronic eczema:</b> lichenified skin can look psoriasiform, so history and body sites help tell them apart.'] },
  lp: { labels: [['Basal layer', 'Neat row on the basement membrane', [.6, .2, 0], [0, 0]], ['Band', 'CD8+ T cells hugging the junction', [.8, -.4, 0], 1], ['Junction', 'Basal cells destroyed; sawtooth rete', 'split', 2], ['Melanophages', 'Pigment dropped into the dermis', [-1.2, -.7, 0], 2], ['Surface', 'Purple, Wickham striae (hypergranulosis)', 'dome', 3], ['', 'Purple, polygonal, flat-topped, shiny papule', 'surfL', 3, 'insp'], ['', 'Pearly-white Wickham striae, often a network, on a violet background', 'surf', 3, 'derm']],
    diff: ['<b>Interface pattern:</b> the attack is on basal cells at the junction. In psoriasis and eczema the main change is higher in the epidermis.', '<b>Clues:</b> purple, flat-topped papules, Wickham striae, lacy white patches in the mouth.', '<b>vs lichenoid drug eruption:</b> very similar under the microscope, so always check the drug history.'] },
  urt: { labels: [['Mast cells', 'Packed with histamine granules', 'deep', [0, 0]], ['Mast cells', 'Activated by IgE or a direct trigger', 'deep', [1, 1]], ['Mast cells', 'Degranulating: histamine released', 'deep', [2, 3]], ['Vessels', 'Dilated: redness and flare', [.4, -.3, 0], [2, 3]], ['Oedema', 'Fluid in the upper dermis', 'split', [3, 3]], ['Wheal', 'Raised by dermal oedema; no scale', 'dome', [3, 3]], ['Wheal', 'Fading, no mark left', 'dome', 4], ['', 'Pale, itchy wheal with a red flare; no scale', 'surfL', [3, 3], 'insp']],
    diff: ['<b>Epidermis untouched:</b> no scale and no vesicles. All the change is dermal oedema.', '<b>Time course:</b> each wheal goes within 24 hours. Longer-lasting or bruising wheals suggest urticarial vasculitis.', '<b>vs angio-oedema:</b> the same process deeper in the dermis and subcutis. It swells more and itches less.'] }
});

Object.assign(C.GROUPS.find(g => g.key === 'inflam'), {
  name: 'Papulosquamous, eczematous & urticaria', soon: null,
  levels: [{ k: 'epi', n: 'Epidermis' }, { k: 'dej', n: 'Dermo-epidermal junction' }, { k: 'derm', n: 'Dermis (vessels, mast cells)' }],
  ladderTitle: 'Where the main change happens', cols: ['Key cells', 'Epidermis', 'Histology', 'Trigger'], conceptTitle: 'Four reaction patterns',
  concept: "<p><b>Psoriasiform (psoriasis):</b> the epidermis overgrows, with even thickening and scale.</p><p style='margin-top:8px'><b>Spongiotic (eczema):</b> fluid seeps between keratinocytes and forms vesicles.</p><p style='margin-top:8px'><b>Interface / lichenoid (lichen planus):</b> T cells attack the basal layer at the junction.</p><p style='margin-top:8px'><b>Dermal (urticaria):</b> vessels and mast cells are the problem and the epidermis is spared.</p><p style='margin-top:8px'>Most inflammatory rashes fit one of these patterns. Working out which one narrows the diagnosis quickly.</p>"
});
})();
