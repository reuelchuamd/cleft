// References for each disease. Add one block per disease; numbers in `cite` and `stages` refer to positions in `refs` (starting at 1).
// Keys: normal, pv, pf, bp, dh, eba, ten, bcc, scc, mel, nev, pso, ecz, lp, urt, imp, tin, sca, hsv
// Fact names in `cite` must match the labels shown under "Key facts" (e.g. Target, Antibody, Split, DIF, Treatment), plus `pearl`.
// Every DOI below was checked against the publisher or PubMed record (Dec 2026).
(function () {
const R = window.CLEFT.REFS;

// shared references
const MURRELL_2020 = { text: 'Murrell DF, Peña S, Joly P, Marinovic B, Hashimoto T, Diaz LA, et al. Diagnosis and management of pemphigus: recommendations of an international panel of experts. <i>J Am Acad Dermatol</i>. 2020;82(3):575-85.e1.', doi: '10.1016/j.jaad.2018.02.021' };
const JOLY_2020 = { text: 'Joly P, Horvath B, Patsatsi A, Uzun S, Bech R, Beissert S, et al. Updated S2K guidelines on the management of pemphigus vulgaris and foliaceus initiated by the European Academy of Dermatology and Venereology (EADV). <i>J Eur Acad Dermatol Venereol</i>. 2020;34(9):1900-13.', doi: '10.1111/jdv.16752' };
const SCHMIDT_2019 = { text: 'Schmidt E, Kasperkiewicz M, Joly P. Pemphigus. <i>Lancet</i>. 2019;394(10201):882-94.', doi: '10.1016/S0140-6736(19)31778-7' };
const MELCHIONDA_2019 = { text: 'Melchionda V, Harman KE. Pemphigus vulgaris and pemphigus foliaceus: an overview of the clinical presentation, investigations and management. <i>Clin Exp Dermatol</i>. 2019;44(7):740-6.', doi: '10.1111/ced.14041' };
const MONTAGNON_2021 = { text: 'Montagnon CM, Tolkachjov SN, Murrell DF, Camilleri MJ, Lehman JS. Subepithelial autoimmune blistering dermatoses: clinical features and diagnosis. <i>J Am Acad Dermatol</i>. 2021;85(1):1-14.', doi: '10.1016/j.jaad.2020.11.076' };

R.normal = {
  refs: [
    { text: 'McGrath JA, Uitto J. Structure and function of the skin. In: Barker J, Griffiths C, Bleiker T, Simpson R, Hussain W, editors. <i>Rook\'s Textbook of Dermatology</i>. 10th ed. Chichester: Wiley-Blackwell; 2024. Chapter 2.', doi: '10.1002/9781119709268.rook002' }
  ],
  cite: { Epidermis: [1], Turnover: [1], Junction: [1], Dermis: [1], Appendages: [1] }
};

R.pv = {
  refs: [MURRELL_2020, JOLY_2020, SCHMIDT_2019, MELCHIONDA_2019],
  cite: { Target: [2, 3, 4], Antibody: [3], Split: [3, 4], Histology: [3, 4], DIF: [1, 3, 4], Clinical: [2, 3, 4], Nikolsky: [3], Treatment: [1, 2, 4], pearl: [3, 4] }
};

R.pf = {
  refs: [JOLY_2020, SCHMIDT_2019, MELCHIONDA_2019,
    { text: 'James KA, Culton DA, Diaz LA. Diagnosis and clinical features of pemphigus foliaceus. <i>Dermatol Clin</i>. 2011;29(3).', doi: '10.1016/j.det.2011.03.012' }
  ],
  cite: { Target: [1, 2, 3], Split: [2, 3, 4], Histology: [2, 3, 4], DIF: [2, 3, 4], Clinical: [2, 3, 4], Treatment: [1, 3], pearl: [2, 4] }
};

R.bp = {
  refs: [
    MONTAGNON_2021,
    { text: 'Murrell DF, Joly P, Werth VP, Ujiie H, Worm M, Mangold AR, et al. Study design of a phase 2/3 randomized controlled trial of dupilumab in adults with bullous pemphigoid: LIBERTY-BP ADEPT. <i>Adv Ther</i>. 2024;41:2991-3002.', doi: '10.1007/s12325-024-02810-3' },
    { text: 'Sanofi, Regeneron. Dupixent approved in the US as the only targeted medicine to treat patients with bullous pemphigoid [press release]. 2025 Jun 20. <a href="https://www.sanofi.com/en/media-room/press-releases/2025/2025-06-20-05-00-00-3102518" target="_blank" rel="noopener">sanofi.com</a>' },
    { text: 'Phan K, Charlton O, Smith SD. Dipeptidyl peptidase-4 inhibitors and bullous pemphigoid: a systematic review and adjusted meta-analysis. <i>Australas J Dermatol</i>. 2020;61(1):e15-21.', doi: '10.1111/ajd.13100' },
    { text: 'Kridin K, Hübner F, Recke A, Linder R, Schmidt E. The burden of neurological comorbidities in six autoimmune bullous diseases: a population-based study. <i>J Eur Acad Dermatol Venereol</i>. 2021;35(10):2074-8.', doi: '10.1111/jdv.17465' }
  ],
  cite: { Target: [1, 2], Antibody: [2], Split: [1], Histology: [1], DIF: [1], Clinical: [1, 2], Nikolsky: [1], Treatment: [2, 3], pearl: [4, 5] }
};

R.dh = {
  refs: [
    { text: 'Nguyen CN, Kim SJ. Dermatitis herpetiformis: an update on diagnosis, disease monitoring, and management. <i>Medicina (Kaunas)</i>. 2021;57(8):843.', doi: '10.3390/medicina57080843' }
  ],
  cite: { Target: [1], Antibody: [1], Split: [1], Histology: [1], DIF: [1], Clinical: [1], Treatment: [1], pearl: [1] }
};

R.eba = {
  refs: [
    { text: 'Kridin K, Kneiber D, Kowalski EH, Valdebran M, Amber KT. Epidermolysis bullosa acquisita: a comprehensive review. <i>Autoimmun Rev</i>. 2019;18(8):786-95.', doi: '10.1016/j.autrev.2019.06.007' },
    { text: 'Syed A, Sarsam S, Serquina B, Murrell DF. A review of scoring instruments for the assessment of disease severity in epidermolysis bullosa acquisita. <i>Dermatol Sin</i>. 2025;43(4):259-66.', doi: '10.4103/ds.DS-D-25-00105' },
    { text: 'Caux F. Diagnosis and clinical features of epidermolysis bullosa acquisita. <i>Dermatol Clin</i>. 2011;29(3).', doi: '10.1016/j.det.2011.03.017' },
    { text: 'Reddy H, Shipman AR, Wojnarowska F. Epidermolysis bullosa acquisita and inflammatory bowel disease: a review of the literature. <i>Clin Exp Dermatol</i>. 2013;38:225-30.', doi: '10.1111/ced.12114' }
  ],
  cite: { Target: [1, 2, 4], Split: [1, 2, 3], Histology: [1, 3], DIF: [1, 2, 3], Clinical: [1, 2, 3], Treatment: [1], pearl: [1, 3, 4] }
};

R.ten = {
  refs: [
    { text: 'Hung SI, Mockenhaupt M, Blumenthal KG, Abe R, Ueta M, Ingen-Housz-Oro S, et al. Severe cutaneous adverse reactions. <i>Nat Rev Dis Primers</i>. 2024;10(1):30.', doi: '10.1038/s41572-024-00514-0' },
    { text: 'Shah H, Parisi R, Mukherjee E, Phillips EJ, Dodiuk-Gad RP. Update on Stevens–Johnson syndrome and toxic epidermal necrolysis: diagnosis and management. <i>Am J Clin Dermatol</i>. 2024;25:891-908.', doi: '10.1007/s40257-024-00889-6' }
  ],
  cite: { Target: [1, 2], Antibody: [1, 2], Triggers: [1, 2], Treatment: [1, 2], pearl: [2] }
};

R.bcc = {
  refs: [
    { text: 'Nasr I, McGrath EJ, Harwood CA, et al. British Association of Dermatologists guidelines for the management of adults with basal cell carcinoma 2021. <i>Br J Dermatol</i>. 2021;185(5):899-920.', doi: '10.1111/bjd.20524' },
    { text: 'Lang BM, Balermpas P, Bauer A, et al. S2k guideline basal cell carcinoma of the skin (update 2023). <i>J Dtsch Dermatol Ges</i>. 2024;22(12):1697-714.', doi: '10.1111/ddg.15566' }
  ],
  cite: { Origin: [2], 'Key risk': [1, 2], Growth: [1, 2], Histology: [1, 2], Spread: [1, 2], Dermoscopy: [2], Treatment: [1, 2] }
};

R.mel = {
  refs: [
    { text: 'Bhave P, Wong J, McInerney-Leo A, Cust AE, Lawn C, Janda M, et al. Management of cutaneous melanoma in Australia: a narrative review. <i>Med J Aust</i>. 2023;218(9):426-31.', doi: '10.5694/mja2.51910' },
    { text: 'Contemporary management of locoregionally advanced melanoma in Australia and New Zealand and the role of adjuvant systemic therapy. <i>ANZ J Surg</i>. 2021.', doi: '10.1111/ans.17051' },
    { text: 'Garbe C, Amaral T, Peris K, Hauschild A, Arenberger P, Basset-Seguin N, et al. European consensus-based interdisciplinary guideline for melanoma. Part 1: Diagnostics – update 2024. <i>Eur J Cancer</i>. 2025;215:115152.', doi: '10.1016/j.ejca.2024.115152' },
    { text: 'Gershenwald JE, Scolyer RA, et al. Melanoma staging: evidence-based changes in the American Joint Committee on Cancer eighth edition cancer staging manual. <i>CA Cancer J Clin</i>. 2017;67(6).', doi: '10.3322/caac.21409' },
    { text: 'Elder D. Tumor progression, early diagnosis and prognosis of melanoma. <i>Acta Oncol</i>. 1999;38(5):535-47.', doi: '10.1080/028418699431113' },
    { text: 'Chopra A, Sharma R, Rao UNM. Pathology of melanoma. <i>Surg Clin North Am</i>. 2020;100(1):43-59.', doi: '10.1016/j.suc.2019.09.004' }
  ],
  cite: { 'Key risk': [1], Growth: [5, 6], Histology: [6], Dermoscopy: [3], Spread: [3, 4, 6], Treatment: [1, 2, 3] }
};

R.scc = {
  refs: [
    { text: 'Keohane SG, et al. British Association of Dermatologists guidelines for the management of people with cutaneous squamous cell carcinoma 2020. <i>Br J Dermatol</i>. 2021;184.', doi: '10.1111/bjd.19621' },
    { text: 'Italian Association of Medical Oncology (AIOM). Guidelines for the diagnosis and treatment of cutaneous squamous cell carcinoma: a GRADE approach for evidence evaluation and recommendations. <i>ESMO Open</i>. 2024;103005.', doi: '10.1016/j.esmoop.2024.103005' }
  ],
  cite: { 'Key risk': [1, 2], Histology: [1], Spread: [1, 2], Treatment: [1, 2] }
};

R.nev = {
  refs: [
    { text: 'Maher NG, Scolyer RA, Colebatch AJ. Biology and genetics of acquired and congenital melanocytic naevi. <i>Pathology</i>. 2023;55(2):169-77.', doi: '10.1016/j.pathol.2022.12.344' },
    { text: 'Woltsche N, Schmid-Zalaudek K, Deinlein T, Rammel K, Hofmann-Wellenhof R, Zalaudek I. Abundance of the benign melanocytic universe: dermoscopic-histopathological correlation in nevi. <i>J Dermatol</i>. 2017;44(5):499-506.', doi: '10.1111/1346-8138.13808' },
    { text: 'Oakley A. Melanocytic naevus. DermNet; 2016 [cited 2026 Dec 13]. Available from: <a href="https://dermnetnz.org/topics/melanocytic-naevus" target="_blank" rel="noopener">dermnetnz.org/topics/melanocytic-naevus</a>' }
  ],
  cite: { Origin: [1, 3], 'Key risk': [1, 3], Histology: [2], Dermoscopy: [1, 2], Treatment: [3] }
};

R.pso = {
  refs: [
    { text: 'Johnson MA, Armstrong AW. Clinical and histologic diagnostic guidelines for psoriasis: a critical review. <i>Clin Rev Allergy Immunol</i>. 2013;44.', doi: '10.1007/s12016-012-8305-3' },
    { text: 'Griffiths CEM, Armstrong AW, Gudjonsson JE, Barker JNWN. Psoriasis. <i>Lancet</i>. 2021;397(10281):1301-15.', doi: '10.1016/S0140-6736(20)32549-6' },
    { text: 'Mateu-Arrom L, Puig L. Choosing the right biologic treatment for moderate-to-severe plaque psoriasis: the impact of comorbidities. <i>Expert Rev Clin Pharmacol</i>. 2024;17(4):363-79.', doi: '10.1080/17512433.2024.2340552' }
  ],
  cite: { 'Key cells': [2], Epidermis: [1], Histology: [1], Trigger: [2], Clinical: [1, 2], Associations: [2, 3], Treatment: [2, 3] }
};

R.ecz = {
  refs: [
    { text: 'Jeskey J, et al. Atopic dermatitis: a review of diagnosis and treatment. <i>J Pediatr Pharmacol Ther</i>. 2024;29(6):587.', doi: '10.5863/1551-6776-29.6.587' }
  ],
  cite: { Trigger: [1], Clinical: [1], Associations: [1], Treatment: [1] }
};

R.lp = {
  refs: [
    { text: 'Tekin B, Xie F, Lehman JS. Lichen planus: what is new in diagnosis and treatment? <i>Am J Clin Dermatol</i>. 2024;25:735-64.', doi: '10.1007/s40257-024-00878-9' }
  ],
  cite: { 'Key cells': [1], Histology: [1], Trigger: [1], Clinical: [1], Associations: [1], Treatment: [1] }
};

R.urt = {
  refs: [
    { text: 'Zuberbier T, et al. The international EAACI/GA²LEN/EuroGuiDerm/APAAACI guideline for the definition, classification, diagnosis, and management of urticaria. <i>Allergy</i>. 2022;77.', doi: '10.1111/all.15090' }
  ],
  cite: { 'Key cells': [1], Trigger: [1], Clinical: [1], Associations: [1], Treatment: [1] }
};

R.imp = {
  refs: [
    { text: 'Stevens DL, et al. Practice guidelines for the diagnosis and management of skin and soft tissue infections: 2014 update by the Infectious Diseases Society of America. <i>Clin Infect Dis</i>. 2014;59(2):e10.', doi: '10.1093/cid/ciu296' },
    { text: 'Department of Health, Victoria. Impetigo (school sores) [Internet]. Melbourne: Victorian Government; updated 2025 Dec 24 [cited 2026 Dec 13]. Available from: <a href="https://www.health.vic.gov.au/infectious-diseases/impetigo-school-sores" target="_blank" rel="noopener">health.vic.gov.au</a>' }
  ],
  cite: { Organism: [1, 2], Spread: [2], Clinical: [1, 2], Treatment: [2] }
};

R.tin = {
  refs: [
    { text: 'Leung AKC, et al. Tinea corporis: an updated review. <i>Drugs Context</i>. 2020;9:2020-5-6.', doi: '10.7573/dic.2020-5-6' }
  ],
  cite: { Organism: [1], Layer: [1], Histology: [1], Spread: [1], Clinical: [1], Treatment: [1] }
};

R.sca = {
  refs: [
    { text: 'Uzun S, Durdu M, Yürekli A, Mülayim MK, Akyol M, Velipaşaoğlu S, et al. Clinical practice guidelines for the diagnosis and treatment of scabies. <i>Int J Dermatol</i>. 2024;63:1642-56.', doi: '10.1111/ijd.17327' }
  ],
  cite: { Organism: [1], Layer: [1], Histology: [1], Spread: [1], Clinical: [1], Treatment: [1] }
};

R.hsv = {
  refs: [
    { text: 'Clarke. Herpes simplex virus (update on dermatologic aspects of sexually transmitted diseases). <i>Clin Dermatol</i>. 2025.', doi: '10.1016/j.clindermatol.2025.09.010' }
  ],
  cite: { Organism: [1], Layer: [1], Histology: [1], Spread: [1], Clinical: [1], Treatment: [1] }
};

// severity scores: only attached where the page text mentions them
R.ten.refs.push({ text: 'Bastuji-Garin S, Fouchard N, Bertocchi M, et al. SCORTEN: a severity-of-illness score for toxic epidermal necrolysis. <i>J Invest Dermatol</i>. 2000;115(2):149-53.', doi: '10.1046/j.1523-1747.2000.00061.x' });
R.ten.cite.pearl = [2, 3];

// ---------- free full-text sources (StatPearls on NCBI Bookshelf, DermNet), read in full Dec 2026 ----------
// These back the stage descriptions. Stage numbers start at 0. Reference numbers are absolute positions in each disease's list.
const SP = (au, title, upd, nbk) => ({ text: `${au}. ${title}. In: <i>StatPearls</i> [Internet]. Treasure Island (FL): StatPearls Publishing; updated ${upd} [cited 2026 Dec 13]. Available from: <a href="https://www.ncbi.nlm.nih.gov/books/${nbk}/" target="_blank" rel="noopener">NCBI Bookshelf ${nbk}</a>` });
const DN = (au, title, yr, slug) => ({ text: `${au}. ${title}. DermNet; ${yr} [cited 2026 Dec 13]. Available from: <a href="https://dermnetnz.org/topics/${slug}" target="_blank" rel="noopener">dermnetnz.org/topics/${slug}</a>` });
function more(k, refs, cite, stages) {
  const r = R[k]; r.refs.push(...refs); r.stages = Object.assign(r.stages || {}, stages);
  Object.entries(cite || {}).forEach(([f, n]) => { r.cite[f] = [...new Set([...(r.cite[f] || []), ...n])].sort((a, b) => a - b); });
}

more('normal', [SP('Agarwal S, Krishnamurthy K', 'Histology, skin', '2023 May 1', 'NBK537325')],
  { Epidermis: [2], Dermis: [2] }, { 1: [1, 2], 2: [1], 3: [1, 2], 4: [1, 2] });

more('pv', [SP('Ingold CJ, Sathe NC, Khan MAB', 'Pemphigus vulgaris', '2024 Mar 1', 'NBK560860'), DN('Ngan V, Oakley A, Shakeel M', 'Pemphigus vulgaris', '2022', 'pemphigus-vulgaris')],
  { Histology: [5], Target: [6] }, { 0: [5, 6], 1: [3, 6], 2: [3], 3: [4, 5] });

more('pf', [SP('Lepe K, Yarrarapu SNS, Zito PM', 'Pemphigus foliaceus', '2023 Aug 8', 'NBK499829')],
  { Target: [5], Histology: [5], Clinical: [5], pearl: [5] }, { 0: [5], 1: [5], 2: [5], 3: [5] });

more('bp', [SP('Baigrie D, Nookala V', 'Bullous pemphigoid', '2023 Mar 2', 'NBK535374')],
  { DIF: [6], Histology: [6], Clinical: [6] }, { 0: [1, 6], 1: [1, 2, 6], 2: [6], 3: [1, 6] });

more('dh', [SP('Mirza HA, Gharbi A, Bhutta BS', 'Dermatitis herpetiformis', '2023 Aug 17', 'NBK493163')],
  { Histology: [2], Clinical: [2] }, { 0: [1, 2], 1: [1, 2], 2: [1, 2], 3: [1, 2] });

more('eba', [SP('Sathe NC, Tsuchiya A', 'Epidermolysis bullosa acquisita', '2023 Oct 29', 'NBK554512'), DN('Williams A, Popli U', 'Epidermolysis bullosa acquisita', '2025', 'epidermolysis-bullosa-acquisita')],
  { Target: [5, 6] }, { 0: [5], 1: [6], 2: [5], 3: [5, 6] });

more('ten', [SP('Mathis A, Cindass R, Krishnamurthy K', 'Stevens-Johnson syndrome and toxic epidermal necrolysis', '2026 Jun 19', 'NBK459323')],
  { Target: [4], Triggers: [4], DIF: [4], Treatment: [4] }, { 0: [2, 4], 1: [4], 2: [4], 3: [4] });

more('bcc', [SP('Puckett Y, Steele RB', 'Basal cell carcinoma', '2025 Nov 7', 'NBK482439')],
  { Histology: [3] }, { 1: [3], 2: [3], 3: [3] });

more('scc', [SP('Hadian Y, Howell JY, Ramsey ML, Buckley C', 'Cutaneous squamous cell carcinoma', '2024 Jul 2', 'NBK441939'), DN('Oakley A', 'Cutaneous squamous cell carcinoma', '2015', 'cutaneous-squamous-cell-carcinoma')],
  { Histology: [3], 'Key risk': [4] }, { 1: [4], 2: [4], 3: [3, 4] });

more('mel', [SP('Heistein JB, Mukkamalla SKR', 'Malignant melanoma', '2024 Feb 17', 'NBK470409')],
  { Histology: [7], Growth: [7] }, { 1: [5, 7], 2: [6, 7], 3: [4, 6, 7] });

more('nev', [], {}, { 1: [2, 3], 2: [2, 3], 3: [2, 3] });

more('pso', [SP('Sathe NC, Shah M, Srivastava D, Nair PA', 'Psoriasis', '2026 Nov 2', 'NBK448194'), DN('Jones C, Gupta M, Uddin S, Oakley A', 'Psoriasis', '2023', 'psoriasis')],
  { Histology: [4], Trigger: [4] }, { 1: [2, 4], 2: [4], 3: [4, 5] });

more('ecz', [SP('Kolb L, Villarreal LA, Sathe NC', 'Atopic dermatitis', '2026 Mar 4', 'NBK448071')],
  { Clinical: [2], Treatment: [2] }, { 0: [2], 1: [1, 2], 2: [1, 2], 3: [2], 4: [2] });

more('lp', [SP('Arnold DL, Syed HA, Krishnamurthy K', 'Lichen planus', '2024 Oct 29', 'NBK526126')],
  { Histology: [2], Clinical: [2] }, { 1: [2], 2: [2], 3: [2] });

more('urt', [SP('Sathe NC, Mehta S, Danosos GN', 'Urticaria', '2026 Nov 9', 'NBK555910')],
  { Clinical: [2] }, { 1: [1, 2], 2: [2], 3: [2], 4: [2] });

more('imp', [SP('Nardi NM, Schaefer TJ', 'Impetigo', '2023 Jul 31', 'NBK430974')],
  { Organism: [3], Layer: [3], Clinical: [3] }, { 1: [3], 2: [3], 3: [3] });

more('tin', [SP('Yee G, Syed HA, Al Aboud AM', 'Tinea corporis', '2025 Feb 14', 'NBK544360')],
  { Histology: [2], Clinical: [2], Treatment: [2] }, { 0: [1, 2], 1: [1, 2], 2: [1, 2] });

more('sca', [SP('Ziebold C, Crane JS', 'Scabies', '2025 Dec 13', 'NBK544306')],
  { Organism: [2] }, { 0: [1, 2], 1: [1, 2], 2: [2] });

more('hsv', [SP('Saleh D, Yarrarapu SNS, Sharma S', 'Herpes simplex type 1 infection', '2023 Aug 28', 'NBK482197'), DN('Oakley A', 'Herpes simplex', '2015', 'herpes-simplex')],
  { Histology: [2], Clinical: [3] }, { 0: [2, 3], 1: [3], 2: [2], 3: [3] });

// ---------- free full-text sources for the specific mechanism claims (read in full Dec 2026) ----------
// add() appends refs and merges (rather than replaces) the stage citations above.
function add(k, refs, cite, stages) {
  const r = R[k]; r.refs.push(...refs); r.stages = r.stages || {};
  Object.entries(cite || {}).forEach(([f, n]) => { r.cite[f] = [...new Set([...(r.cite[f] || []), ...n])].sort((a, b) => a - b); });
  Object.entries(stages || {}).forEach(([s, n]) => { r.stages[s] = [...new Set([...(r.stages[s] || []), ...n])].sort((a, b) => a - b); });
}
// PV: IgG4 predominance, no complement needed, p38 MAPK signalling and desmoglein internalisation
add('pv', [{ text: 'Didona D, Maglie R, Eming R, Hertl M. Pemphigus: current and future therapeutic strategies. <i>Front Immunol</i>. 2019;10:1418.', doi: '10.3389/fimmu.2019.01418' }],
  { Antibody: [7] }, { 1: [7], 2: [7] });
// BP: neutrophil elastase and MMP-9 named as the most studied blister-forming proteases
add('bp', [{ text: 'Genovese G, Di Zenzo G, Cozzani E, Berti E, Cugno M, Marzano AV. New insights into the pathogenesis of bullous pemphigoid: 2019 update. <i>Front Immunol</i>. 2019;10:1506.', doi: '10.3389/fimmu.2019.01506' }],
  {}, { 2: [7] });
// Psoriasis: turnover 3-5 days vs 28-30 days (archived StatPearls chapter); IL-23 drives Th17 cells to make IL-17A and IL-22
add('pso', [SP('Mehta S, Sathe NC', 'Plaque psoriasis (archived)', '2025 Sep 14', 'NBK430879'),
  { text: 'Fitch E, Harper E, Skorcheva I, Kurtz SE, Blauvelt A. Pathophysiology of psoriasis: recent advances on IL-23 and Th17 cytokines. <i>Curr Rheumatol Rep</i>. 2007;9(6):461-7.', doi: '10.1007/s11926-007-0075-1' }],
  {}, { 1: [7], 2: [6] });
// Melanocytes: about 1 per 10 basal keratinocytes in a 2D section
add('normal', [SP('Dodia P, Arida MA', 'Dermatopathology epidermis histology', '2023 May 6', 'NBK592423')], {}, { 1: [3] });
add('mel', [SP('Dodia P, Arida MA', 'Dermatopathology epidermis histology', '2023 May 6', 'NBK592423')], {}, { 0: [8] });
// Impetigo: local toxin in bullous impetigo vs blood-borne toxin in SSSS
add('imp', [SP('Saleh HM, Ross A, Sathe NC', 'Staphylococcal scalded skin syndrome', '2025 Jun 22', 'NBK448135')],
  { pearl: [4] }, { 3: [4] });

// Dermoscopy facts (read in full Dec 2026). Numbers continue each disease's list.
const ERR = { text: 'Errichetti E, Stinco G. Dermoscopy in general dermatology: a practical overview. <i>Dermatol Ther (Heidelb)</i>. 2016;6(4):471-507.', doi: '10.1007/s13555-016-0141-6' };
const SON = { text: 'Sonthalia S, Agrawal M, Bhatia J, et al. Entodermoscopy update: a contemporary review on dermoscopy of cutaneous infections and infestations. <i>Indian Dermatol Online J</i>. 2021;12(2):220-36.', doi: '10.4103/idoj.IDOJ_559_20' };
add('pso', [ERR], { Dermoscopy: [8] });
add('ecz', [ERR], { Dermoscopy: [3] });
add('lp', [ERR], { Dermoscopy: [3] });
add('tin', [SON], { Dermoscopy: [3] });
add('sca', [SON, { text: 'Micali G, Lacarrubba F, Verzì AE, Chosidow O, Schwartz RA. Scabies: advances in noninvasive diagnosis. <i>PLoS Negl Trop Dis</i>. 2016;10(6):e0004691.', doi: '10.1371/journal.pntd.0004691' }], { Dermoscopy: [3, 4] });

window.CLEFT.applyRefs();
})();
