window.CLEFT = {
LAYERS: {
  corneum:{n:"Stratum corneum",c:"#f1e2cc",d:"Flattened dead keratinocytes (corneocytes). The waterproof outer barrier. In pemphigus foliaceus the blister roof is so thin it is little more than this layer."},
  granular:{n:"Stratum granulosum",c:"#d9a98c",d:"Flattened cells full of keratohyalin granules. Desmoglein 1 is concentrated up here, so this is where pemphigus foliaceus splits."},
  spinous:{n:"Stratum spinosum",c:"#f0c7b2",d:"Several layers of keratinocytes joined by many desmosomes (the 'spines' seen on histology). Holds the epidermis together under stretch."},
  basal:{n:"Stratum basale",c:"#e2a991",d:"A single row of dividing keratinocytes (and scattered melanocytes) anchored to the basement membrane by hemidesmosomes. In pemphigus vulgaris they stay stuck down like a row of tombstones."},
  bm:{n:"Basement membrane (lamina densa)",c:"#7c6fa8",d:"A thin sheet of collagen IV and laminin. Above it is the lamina lucida (split level in BP), below it the anchoring fibrils (split level in EBA)."},
  papillary:{n:"Papillary dermis",c:"#f4c3b4",d:"Loose connective tissue just under the epidermis. In dermatitis herpetiformis, IgA and neutrophils collect at the tips of the dermal papillae here."},
  reticular:{n:"Reticular dermis",c:"#eab0a0",d:"Dense collagen and elastic fibres that give skin its strength."},
  vessel:{n:"Dermal blood vessel",c:"#c9453f",d:"Source of the circulating autoantibodies and of inflammatory cells. Vessels dilate as inflammation builds."},
  fibro:{n:"Fibroblast",c:"#c58b72",d:"Makes the collagen of the dermis, including collagen VII of the anchoring fibrils."},
  dsgL:{n:"Desmosomes · lower epidermis (Dsg3-rich)",c:"#8d7b6a",d:"Cell-to-cell junctions. Desmoglein 3 is the main adhesion protein in the lower epidermis and throughout mucosa. Main target in pemphigus vulgaris."},
  dsgU:{n:"Desmosomes · upper epidermis (Dsg1-rich)",c:"#8d7b6a",d:"Desmoglein 1 dominates in the upper epidermis. Target in pemphigus foliaceus and in mucocutaneous pemphigus vulgaris."},
  hd:{n:"Hemidesmosomes (BP180 / BP230)",c:"#6b8fa3",d:"Rivets that anchor basal cells to the basement membrane. BP180 (collagen XVII) crosses the lamina lucida; BP230 sits inside the cell. Targets in bullous pemphigoid."},
  col7:{n:"Anchoring fibrils (collagen VII)",c:"#b08a5a",d:"Loops of collagen VII that tie the lamina densa to the dermis. Target in epidermolysis bullosa acquisita, so the split happens below the lamina densa."},
  tg3:{n:"Epidermal transglutaminase (TG3)",c:"#c9a0a0",d:"Enzyme targeted by IgA in dermatitis herpetiformis. IgA–TG3 complexes deposit in the papillary dermis."},
  ab:{n:"Autoantibody",c:"#d4a017",d:"Y-shaped immunoglobulin. The forked (Fab) end binds the target protein; the stem (Fc) recruits complement and inflammatory cells."},
  infl:{n:"Inflammatory cell",c:"#ef6c4a",d:"Eosinophils (orange), neutrophils (violet) or lymphocytes (blue), recruited from the vessels. They release proteases that help cleave the skin."},
  fluid:{n:"Blister fluid",c:"#cfe8f2",d:"Serous fluid filling the space created by the split."},
  acan:{n:"Acantholytic keratinocyte",c:"#fbe1d3",d:"A keratinocyte that has lost its desmosomes and rounded up, floating free in the blister. Seen on a Tzanck smear and on histology in pemphigus."}
},
LEVELS:[
  {k:"corneum",n:"Stratum corneum"},
  {k:"granular",n:"Granular / subcorneal"},
  {k:"spinous",n:"Spinous layer"},
  {k:"suprabasal",n:"Suprabasal"},
  {k:"lucida",n:"Lamina lucida"},
  {k:"papillae",n:"Dermal papillae tips"},
  {k:"sublamina",n:"Below lamina densa"},
  {k:"dermis",n:"Dermis"}
],
DISEASES:[
{key:"pv",short:"PV",name:"Pemphigus vulgaris",color:"#b4373b",kicker:"Intraepidermal · desmosome disease",
 tag:"IgG against desmoglein 3 (± desmoglein 1) dissolves the junctions just above the basal layer.",
 level:"suprabasal",split:.6,acanRow:"sp0",tomb:true,abColor:"#d4a017",targets:{dsgL:.75,dsgU:.25},
 blisters:[{x:0,z:0,rx:3.4,rz:2.3,h:1.0}],infl:{lymph:.5,eos:.5},cavFrac:.3,inflY0:-.15,inflYr:1,inflR:1.1,
 stages:[
  {t:"Healthy epidermis",p:{ab:0,loss:0,infl:0,lift:0,acan:0},x:"Keratinocytes are held together by desmosomes. Desmoglein 3 dominates in the lower epidermis (and throughout mucosa); desmoglein 1 dominates higher up. Click a desmosome dot to see which is which."},
  {t:"IgG binds desmoglein 3",p:{ab:1,loss:.15,infl:0,lift:0,acan:0},x:"Circulating IgG, mostly IgG4, binds the outer part of desmoglein 3. In mucosal-dominant PV that is the only target; in mucocutaneous PV antibodies to desmoglein 1 join in, which is when skin blisters too."},
  {t:"Acantholysis",p:{ab:1,loss:1,infl:.15,lift:.12,acan:.5},x:"Antibodies block binding directly and trigger signalling (p38 MAPK) that pulls desmogleins into the cell. Desmosomes fall apart and keratinocytes round up and separate. Inflammation is minimal; this step doesn't need complement."},
  {t:"Suprabasal blister",p:{ab:1,loss:1,infl:.25,lift:1,acan:1},x:"A cleft opens just above the basal layer. Basal cells stay stuck to the basement membrane like a row of tombstones, and free acantholytic cells float in the fluid. The roof is thin, so blisters are flaccid, burst easily and leave painful erosions. Nikolsky sign is positive."}
 ],
 facts:{Target:"Desmoglein 3 ± desmoglein 1",Antibody:"IgG (mainly IgG4)",Split:"Suprabasal, intraepidermal",Histology:"Acantholysis, 'tombstoning' basal row",DIF:"Intercellular IgG and C3 ('fishnet' pattern)",Clinical:"Flaccid blisters and erosions; oral erosions are often the first sign",Nikolsky:"Positive",Treatment:"Rituximab plus a short course of oral steroids for moderate–severe disease; steroid-sparing agents"},
 pearl:"Oral ulcers that won't heal for weeks can be the only sign for months. Think PV before calling it aphthous ulcers."},

{key:"pf",short:"PF",name:"Pemphigus foliaceus",color:"#c77d1a",kicker:"Intraepidermal · superficial",
 tag:"IgG against desmoglein 1 splits the skin high up, in the granular layer.",
 level:"granular",split:2.1,acanRow:"gran",tomb:false,abColor:"#d4a017",targets:{dsgU:1},
 blisters:[{x:0,z:0,rx:3.6,rz:2.4,h:.5}],infl:{neut:.5,eos:.5},cavFrac:.5,inflY0:-.15,inflYr:.8,inflR:1.1,
 stages:[
  {t:"Healthy epidermis",p:{ab:0,loss:0,infl:0,lift:0,acan:0},x:"Desmoglein 1 is concentrated in the upper epidermis, in the granular and upper spinous layers."},
  {t:"IgG binds desmoglein 1",p:{ab:1,loss:.15,infl:0,lift:0,acan:0},x:"IgG antibodies target desmoglein 1 only. Lower in the epidermis, desmoglein 3 keeps cells together, so the deeper layers hold."},
  {t:"Acantholysis in the granular layer",p:{ab:1,loss:1,infl:.2,lift:.1,acan:.5},x:"Desmosomes in the granular layer fail and cells separate just under the stratum corneum."},
  {t:"Subcorneal blister",p:{ab:1,loss:1,infl:.35,lift:1,acan:1},x:"The roof is only the stratum corneum and a few granular cells, so blisters are rarely seen intact. Patients have scaly, crusted erosions, often on the scalp, face and upper trunk. Mucosa is spared because desmoglein 3 compensates there."}
 ],
 facts:{Target:"Desmoglein 1",Antibody:"IgG",Split:"Subcorneal / granular layer",Histology:"Acantholysis high in the epidermis",DIF:"Intercellular IgG and C3, upper epidermis",Clinical:"Scaly, crusted erosions on seborrhoeic areas ('cornflake' scale)",Nikolsky:"Positive",Treatment:"Potent topical steroids for limited disease; oral steroids ± rituximab if widespread"},
 pearl:"An endemic form, fogo selvagem, occurs in parts of rural Brazil. Drugs such as penicillamine and captopril can also trigger pemphigus."},

{key:"bp",short:"BP",name:"Bullous pemphigoid",color:"#2f6db5",kicker:"Subepidermal · hemidesmosome disease",
 tag:"IgG against BP180 and BP230 sets off inflammation that cuts the epidermis off the basement membrane.",
 level:"lucida",split:.03,acanRow:null,tomb:false,abColor:"#d4a017",targets:{hd:1},
 blisters:[{x:0,z:0,rx:3.2,rz:2.2,h:2.1}],infl:{eos:.7,neut:.3},cavFrac:.35,inflY0:-.12,inflYr:1.2,inflR:1.15,
 stages:[
  {t:"Healthy junction",p:{ab:0,loss:0,infl:0,lift:0,acan:0},x:"Hemidesmosomes rivet basal cells to the basement membrane. BP180 (collagen XVII) spans the lamina lucida; BP230 links it to the cell's keratin skeleton."},
  {t:"IgG binds BP180",p:{ab:1,loss:.1,infl:.1,lift:0,acan:0},x:"IgG binds the NC16A region of BP180, and later BP230. IgE against BP180 is also common and helps explain the itch and eosinophils. Patients often have weeks to months of itchy, urticarial plaques before any blisters."},
  {t:"Complement and eosinophils",p:{ab:1,loss:.7,infl:1,lift:.1,acan:0},x:"Antibody activates complement and mast cells. Eosinophils and neutrophils pour into the upper dermis and release proteases (MMP-9, neutrophil elastase) that cleave BP180 and weaken the junction."},
  {t:"Tense subepidermal blister",p:{ab:1,loss:1,infl:1,lift:1,acan:0},x:"The split runs through the lamina lucida, so the whole epidermis forms the roof. The roof is thick, so blisters are large and tense and don't burst easily. Hemidesmosome proteins stay on the roof, which is why salt-split skin shows IgG on the epidermal side."}
 ],
 facts:{Target:"BP180 (collagen XVII, NC16A) and BP230",Antibody:"IgG (also IgE)",Split:"Subepidermal, lamina lucida",Histology:"Subepidermal blister rich in eosinophils",DIF:"Linear IgG and/or C3 along the BMZ; salt-split: roof",Clinical:"Tense blisters on red, urticarial skin; severe itch; usually over 70",Nikolsky:"Negative",Treatment:"Clobetasol to the skin; doxycycline; oral steroids; dupilumab (approved in the US in 2025)"},
 pearl:"Check the drug list: DPP-4 inhibitors (gliptins) are a well-known trigger. BP is also linked to dementia, Parkinson's disease and stroke."},

{key:"dh",short:"DH",name:"Dermatitis herpetiformis",color:"#2a8c6e",kicker:"Subepidermal · the skin sign of coeliac disease",
 tag:"Gluten-driven IgA against epidermal transglutaminase lodges in the dermal papillae and draws in neutrophils.",
 level:"papillae",split:.03,acanRow:null,tomb:false,abColor:"#13a3a3",targets:{tg3:1},
 blisters:[{x:-2.7,z:-1.1,rx:.9,rz:.8,h:.55},{x:-.6,z:1,rx:.85,rz:.75,h:.6},{x:1.5,z:-.9,rx:.95,rz:.8,h:.5},{x:3.3,z:1.1,rx:.75,rz:.65,h:.45}],
 infl:{neut:.9,eos:.1},cavFrac:.25,inflY0:-.08,inflYr:.35,inflR:.75,
 stages:[
  {t:"Healthy skin",p:{ab:0,loss:0,infl:0,lift:0,acan:0},x:"Epidermal transglutaminase (TG3) is present in the epidermis and papillary dermis. Dots in the upper dermis mark where it collects."},
  {t:"IgA–TG3 deposits",p:{ab:1,loss:.1,infl:0,lift:0,acan:0},x:"In people with gluten-sensitive enteropathy, IgA made in the gut against tissue transglutaminase cross-reacts with TG3. IgA–TG3 complexes settle in the tips of the dermal papillae. That's the granular IgA seen on biopsy."},
  {t:"Neutrophil microabscesses",p:{ab:1,loss:.8,infl:1,lift:.1,acan:0},x:"The deposits attract neutrophils, which cluster at the papillary tips and release enzymes that loosen the junction."},
  {t:"Small grouped vesicles",p:{ab:1,loss:1,infl:1,lift:1,acan:0},x:"Several small subepidermal vesicles form in clusters (the 'herpetiform' grouping). They are intensely itchy, so patients usually present with scratched papules on elbows, knees, buttocks and scalp rather than intact vesicles."}
 ],
 facts:{Target:"Epidermal transglutaminase (TG3)",Antibody:"IgA",Split:"Subepidermal, at dermal papillae tips",Histology:"Neutrophil microabscesses in dermal papillae",DIF:"Granular IgA in dermal papillae (take from skin next to a lesion)",Clinical:"Very itchy grouped papulovesicles on extensor surfaces",Nikolsky:"Negative",Treatment:"Lifelong strict gluten-free diet; dapsone for quick itch relief (check G6PD first)"},
 pearl:"Most patients have coeliac disease even without gut symptoms. Test tTG-IgA and check total IgA."},

{key:"eba",short:"EBA",name:"Epidermolysis bullosa acquisita",color:"#7a4fb0",kicker:"Subepidermal · deepest split",
 tag:"IgG against collagen VII destroys the anchoring fibrils, so the split runs below the basement membrane.",
 level:"sublamina",split:-.07,acanRow:null,tomb:false,abColor:"#d4a017",targets:{col7:1},
 blisters:[{x:0,z:0,rx:3.2,rz:2.1,h:1.5}],infl:{neut:.6,eos:.2,lymph:.2},cavFrac:.2,inflY0:-.35,inflYr:1,inflR:1.1,
 stages:[
  {t:"Healthy junction",p:{ab:0,loss:0,infl:0,lift:0,acan:0},x:"Anchoring fibrils made of collagen VII hook the lamina densa to the dermis. They are the thin brown strands just below the purple basement membrane."},
  {t:"IgG binds collagen VII",p:{ab:1,loss:.15,infl:0,lift:0,acan:0},x:"IgG binds the NC1 region of collagen VII."},
  {t:"Anchoring fibrils fail",p:{ab:1,loss:1,infl:.5,lift:.1,acan:0},x:"The fibrils are damaged by antibody, complement and (in the inflammatory form) neutrophils. In the classic form inflammation is mild and the skin becomes fragile."},
  {t:"Sublamina densa blister",p:{ab:1,loss:1,infl:.5,lift:1,acan:0},x:"The split is below the lamina densa, so the basement membrane rises with the roof. This deep split heals with scarring and milia. On salt-split skin, IgG sits on the dermal floor, the opposite of BP."}
 ],
 facts:{Target:"Collagen VII (NC1 domain)",Antibody:"IgG",Split:"Subepidermal, below lamina densa",Histology:"Subepidermal blister, variable inflammation",DIF:"Linear IgG along the BMZ (u-serrated); salt-split: floor",Clinical:"Fragile skin and blisters at trauma sites (hands, feet, elbows, knees); scarring and milia",Nikolsky:"Variable",Treatment:"Often resistant: oral steroids, colchicine, dapsone, IVIG, rituximab; protect from trauma"},
 pearl:"Associated with inflammatory bowel disease, especially Crohn's. The inflammatory form can look exactly like BP; salt-split skin or serology tells them apart."}
],
CONCEPT:"<p><b>Desmoglein compensation.</b> Skin has both desmogleins, but in different places: Dsg1 is strong in the upper epidermis, Dsg3 in the lower. Oral mucosa relies almost entirely on Dsg3.</p><p style='margin-top:8px'><b>Anti-Dsg3 only</b> (mucosal-dominant PV): the mouth blisters, but skin holds because Dsg1 still binds the lower cells.</p><p style='margin-top:8px'><b>Anti-Dsg1 only</b> (PF): skin splits high up, where there is little Dsg3. Mucosa is fine because it has plenty of Dsg3.</p><p style='margin-top:8px'><b>Both</b> (mucocutaneous PV): nothing compensates, so skin and mucosa both blister. The split is suprabasal because that is where cells are most dependent on Dsg3.</p>"
};
