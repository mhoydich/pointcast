/**
 * Stone Catalog — UES Track 08 ground-truth registry.
 *
 * A breadth catalog of ~180 minerals and rocks across 14 categories,
 * each with a chemical formula, one-line mineralogy, where it is found,
 * a brief metaphysical attribution (framed as folklore unless noted),
 * a geographic scale, a tier of visibility, and a paired Noun seed.
 *
 * The 12 curated stones at /geology are the editorial highlight reel.
 * This file is the breadth that page can call into when needed.
 *
 * Metaphysical attributions are folk traditions reported, not endorsed.
 * Where a mineral has a literal physical property that maps to a folk
 * claim (tourmaline pyroelectric, magnetite ferrous, calcite optical),
 * it is marked "(literal)".
 *
 * Noun seeds are 0–1199 to map to https://noun.pics/{seed}.svg, the
 * CC0 Nouns FA2 supply. Collisions are allowed; a Noun can pair with
 * more than one stone.
 */

export type MineralCategory =
  | 'native' | 'sulfide' | 'oxide' | 'halide' | 'carbonate'
  | 'sulfate' | 'phosphate' | 'silicate-framework' | 'silicate-other'
  | 'quartz-family' | 'igneous' | 'sedimentary' | 'metamorphic'
  | 'meteorite' | 'organic';

export type CatalogStone = {
  slug: string;
  name: string;
  category: MineralCategory;
  formula?: string;
  mineralogy: string;
  whereFound: string;
  metaphysical: string;
  scale: 'local' | 'national' | 'global';
  tier: 'foundational' | 'common' | 'named' | 'rare';
  nounSeed: number;
};

export const CATEGORY_LABELS: Record<MineralCategory, string> = {
  'native': 'Native elements',
  'sulfide': 'Sulfides',
  'oxide': 'Oxides',
  'halide': 'Halides',
  'carbonate': 'Carbonates',
  'sulfate': 'Sulfates',
  'phosphate': 'Phosphates',
  'silicate-framework': 'Silicates · framework',
  'silicate-other': 'Silicates · other',
  'quartz-family': 'Quartz family',
  'igneous': 'Igneous rocks',
  'sedimentary': 'Sedimentary rocks',
  'metamorphic': 'Metamorphic rocks',
  'meteorite': 'Meteorites & impact glass',
  'organic': 'Organic & biogenic',
};

const NATIVE: CatalogStone[] = [
  { slug:'gold', name:'Gold', category:'native', formula:'Au', mineralogy:'Native metal, FCC; soft, malleable, inert.', whereFound:'Quartz veins; placer streams worldwide; Mother Lode, California.', metaphysical:'Solar energy; abundance.', scale:'national', tier:'foundational', nounSeed:111 },
  { slug:'silver', name:'Silver', category:'native', formula:'Ag', mineralogy:'Native metal; tarnishes to acanthite.', whereFound:'Hydrothermal veins; Comstock Lode, Nevada.', metaphysical:'Lunar reflection; intuition.', scale:'national', tier:'foundational', nounSeed:222 },
  { slug:'copper', name:'Copper', category:'native', formula:'Cu', mineralogy:'Native metal; reddish, ductile.', whereFound:'Keweenaw Peninsula, Michigan; Cananea, Mexico.', metaphysical:'Conduction; warmth.', scale:'national', tier:'common', nounSeed:333 },
  { slug:'platinum', name:'Platinum', category:'native', formula:'Pt', mineralogy:'Dense, inert metal of the platinum group.', whereFound:'Bushveld Complex, South Africa; Stillwater, Montana.', metaphysical:'Catalysis; refusal to corrode.', scale:'global', tier:'rare', nounSeed:444 },
  { slug:'sulfur', name:'Native sulfur', category:'native', formula:'S₈', mineralogy:'Bright yellow; brittle; smells of matchheads.', whereFound:'Volcanic fumaroles; Sicily; Yellowstone.', metaphysical:'Purification; banishing.', scale:'global', tier:'common', nounSeed:555 },
  { slug:'graphite', name:'Graphite', category:'native', formula:'C', mineralogy:'Carbon, hexagonal sheets; pencil-soft.', whereFound:'Metamorphic schists; Sri Lanka; Adirondacks.', metaphysical:'Memory; the literal mark.', scale:'global', tier:'common', nounSeed:777 },
  { slug:'diamond', name:'Diamond', category:'native', formula:'C', mineralogy:'Carbon in cubic lattice; hardness 10.', whereFound:'Kimberlite pipes; Botswana; Russia; Arkansas (US).', metaphysical:'Clarity; invincibility (folk).', scale:'global', tier:'foundational', nounSeed:1000 },
  { slug:'mercury', name:'Mercury (native)', category:'native', formula:'Hg', mineralogy:'Liquid metal at room temperature; toxic.', whereFound:'Almadén, Spain; New Idria, California.', metaphysical:'Quicksilver; alchemical messenger.', scale:'national', tier:'rare', nounSeed:108 },
  { slug:'bismuth', name:'Bismuth', category:'native', formula:'Bi', mineralogy:'Brittle metal; iridescent oxide tarnish; hopper crystals.', whereFound:'Bolivia; Australia; mostly synthetic specimens.', metaphysical:'Transformation; rainbow medicine.', scale:'global', tier:'rare', nounSeed:212 },
  { slug:'arsenic-native', name:'Native arsenic', category:'native', formula:'As', mineralogy:'Grey, brittle, tarnishes; toxic.', whereFound:'Hydrothermal veins; Saxony.', metaphysical:'Banishing (handle never).', scale:'global', tier:'rare', nounSeed:313 },
];

const SULFIDE: CatalogStone[] = [
  { slug:'pyrite', name:'Pyrite', category:'sulfide', formula:'FeS₂', mineralogy:'Iron sulfide; cubic; "fool\'s gold."', whereFound:'Worldwide; Spain\'s Rio Tinto, Peru.', metaphysical:'Protection; prosperity.', scale:'global', tier:'common', nounSeed:17 },
  { slug:'chalcopyrite', name:'Chalcopyrite', category:'sulfide', formula:'CuFeS₂', mineralogy:'Brassy yellow; tarnishes peacock-blue.', whereFound:'Porphyry copper deposits; Bingham Canyon.', metaphysical:'Iridescent transformation.', scale:'global', tier:'common', nounSeed:18 },
  { slug:'galena', name:'Galena', category:'sulfide', formula:'PbS', mineralogy:'Lead sulfide; cubic; metallic grey; heavy.', whereFound:'Mississippi Valley deposits; Galena, Illinois.', metaphysical:'Grounding; lead-shadow work.', scale:'national', tier:'common', nounSeed:19 },
  { slug:'sphalerite', name:'Sphalerite', category:'sulfide', formula:'(Zn,Fe)S', mineralogy:'Zinc ore; resinous; six perfect cleavages.', whereFound:'Tri-State district, USA; Bulgaria.', metaphysical:'Resin-light; creative spark.', scale:'national', tier:'common', nounSeed:21 },
  { slug:'cinnabar', name:'Cinnabar', category:'sulfide', formula:'HgS', mineralogy:'Vermilion-red; the source of mercury.', whereFound:'Almadén; New Idria, California.', metaphysical:'Vermilion alchemy; toxic, beautiful.', scale:'national', tier:'named', nounSeed:23 },
  { slug:'stibnite', name:'Stibnite', category:'sulfide', formula:'Sb₂S₃', mineralogy:'Steel-grey antimony sulfide; bladed crystals.', whereFound:'Ichinokawa, Japan; Romania.', metaphysical:'Blade-edge clarity.', scale:'global', tier:'named', nounSeed:25 },
  { slug:'molybdenite', name:'Molybdenite', category:'sulfide', formula:'MoS₂', mineralogy:'Lead-grey, layered; greasy feel; like graphite.', whereFound:'Climax Mine, Colorado.', metaphysical:'Slip-plane release.', scale:'national', tier:'common', nounSeed:27 },
  { slug:'bornite', name:'Bornite', category:'sulfide', formula:'Cu₅FeS₄', mineralogy:'Peacock ore; iridescent purple-blue tarnish.', whereFound:'Butte, Montana; Cornwall.', metaphysical:'Peacock energy; iridescent shifts.', scale:'global', tier:'named', nounSeed:29 },
  { slug:'marcasite', name:'Marcasite', category:'sulfide', formula:'FeS₂', mineralogy:'Pyrite\'s orthorhombic dimorph; less stable.', whereFound:'Cretaceous chalk, England; Czech Republic.', metaphysical:'Brittle protection.', scale:'global', tier:'common', nounSeed:31 },
  { slug:'arsenopyrite', name:'Arsenopyrite', category:'sulfide', formula:'FeAsS', mineralogy:'Silvery; sparks when struck; toxic.', whereFound:'Cobalt, Ontario; Bolivia.', metaphysical:'Spark; do not handle.', scale:'global', tier:'common', nounSeed:33 },
  { slug:'pyrrhotite', name:'Pyrrhotite', category:'sulfide', formula:'Fe₁₋ₓS', mineralogy:'Bronze sulfide; weakly magnetic.', whereFound:'Sudbury, Ontario; Norway.', metaphysical:'Weak magnetism; partial alignment.', scale:'global', tier:'common', nounSeed:35 },
  { slug:'realgar', name:'Realgar', category:'sulfide', formula:'As₄S₄', mineralogy:'Red arsenic sulfide; degrades in light; toxic.', whereFound:'Hot springs; ancient pigment "ruby of arsenic."', metaphysical:'Forbidden pigment.', scale:'global', tier:'rare', nounSeed:37 },
  { slug:'orpiment', name:'Orpiment', category:'sulfide', formula:'As₂S₃', mineralogy:'Golden-yellow; foliated; toxic.', whereFound:'Twin Creeks, Nevada; Romania.', metaphysical:'Yellow-king pigment.', scale:'global', tier:'rare', nounSeed:39 },
];

const OXIDE: CatalogStone[] = [
  { slug:'hematite', name:'Hematite', category:'oxide', formula:'Fe₂O₃', mineralogy:'Iron oxide; red streak; specular variety mirror-bright.', whereFound:'Banded Iron Formations; Hamersley, Australia.', metaphysical:'Grounding; blood-iron resonance.', scale:'global', tier:'foundational', nounSeed:666 },
  { slug:'magnetite', name:'Magnetite', category:'oxide', formula:'Fe₃O₄', mineralogy:'Strongly ferromagnetic; black; cubic.', whereFound:'Beach sand at El Porto; Kiruna, Sweden.', metaphysical:'Polarity; orientation (literal).', scale:'local', tier:'foundational', nounSeed:99 },
  { slug:'ilmenite', name:'Ilmenite', category:'oxide', formula:'FeTiO₃', mineralogy:'Iron-titanium oxide; weakly magnetic.', whereFound:'Beach placer sands worldwide.', metaphysical:'Pigment of dusk.', scale:'global', tier:'common', nounSeed:101 },
  { slug:'rutile', name:'Rutile', category:'oxide', formula:'TiO₂', mineralogy:'Titanium dioxide; needles inside quartz ("rutilated").', whereFound:'Brazil; Australia.', metaphysical:'Gold-thread inclusions; angelic hair.', scale:'global', tier:'named', nounSeed:103 },
  { slug:'cassiterite', name:'Cassiterite', category:'oxide', formula:'SnO₂', mineralogy:'Tin ore; high density; brown to black.', whereFound:'Cornwall; Bolivia tin belt.', metaphysical:'Bronze-age memory.', scale:'global', tier:'common', nounSeed:105 },
  { slug:'corundum-ruby', name:'Ruby (corundum)', category:'oxide', formula:'Al₂O₃', mineralogy:'Aluminum oxide; chromium-red; hardness 9.', whereFound:'Mogok, Myanmar; Mozambique.', metaphysical:'Vital fire; courage.', scale:'global', tier:'foundational', nounSeed:107 },
  { slug:'corundum-sapphire', name:'Sapphire (corundum)', category:'oxide', formula:'Al₂O₃', mineralogy:'Iron-titanium gives blue; padparadscha pink-orange.', whereFound:'Kashmir; Madagascar; Yogo Gulch, Montana.', metaphysical:'Truth; royal sky.', scale:'global', tier:'foundational', nounSeed:109 },
  { slug:'chromite', name:'Chromite', category:'oxide', formula:'FeCr₂O₄', mineralogy:'Black; chromium ore; dunite associate.', whereFound:'Bushveld; Stillwater.', metaphysical:'Ancient earth-belt.', scale:'global', tier:'common', nounSeed:113 },
  { slug:'pyrolusite', name:'Pyrolusite', category:'oxide', formula:'MnO₂', mineralogy:'Sooty manganese oxide; dendritic on bedding.', whereFound:'Solnhofen limestone; Postmasburg, S.Africa.', metaphysical:'Tree-stain; the rock that grew a forest.', scale:'global', tier:'common', nounSeed:115 },
  { slug:'manganite', name:'Manganite', category:'oxide', formula:'MnO(OH)', mineralogy:'Steel-grey, prismatic crystals.', whereFound:'Ilfeld, Germany.', metaphysical:'Slow oxidation.', scale:'global', tier:'rare', nounSeed:117 },
  { slug:'goethite', name:'Goethite', category:'oxide', formula:'FeO(OH)', mineralogy:'Hydrated iron oxide; ochre pigment.', whereFound:'Bog iron; lateritic soils worldwide.', metaphysical:'Earth pigment of cave painters.', scale:'global', tier:'common', nounSeed:119 },
  { slug:'limonite', name:'Limonite', category:'oxide', mineralogy:'Mixed hydrated iron oxides; yellow-brown.', whereFound:'Weathering crusts everywhere.', metaphysical:'Rust; the soil-color of patience.', scale:'global', tier:'common', nounSeed:121 },
  { slug:'bauxite', name:'Bauxite', category:'oxide', mineralogy:'Aluminum hydroxide rock; aluminum ore.', whereFound:'Tropical lateritic terrains; Jamaica; Australia.', metaphysical:'Sky-metal\'s clay.', scale:'global', tier:'common', nounSeed:123 },
  { slug:'spinel', name:'Spinel', category:'oxide', formula:'MgAl₂O₄', mineralogy:'Octahedral; red, blue, pink, black varieties.', whereFound:'Mogok marbles; Tanzania.', metaphysical:'Octahedron; corner-light.', scale:'global', tier:'named', nounSeed:125 },
  { slug:'uraninite', name:'Uraninite', category:'oxide', formula:'UO₂', mineralogy:'Uranium ore; radioactive; pitchblende variety.', whereFound:'Joachimsthal; Athabasca, Canada.', metaphysical:'Glow without light; danger.', scale:'global', tier:'rare', nounSeed:127 },
  { slug:'cuprite', name:'Cuprite', category:'oxide', formula:'Cu₂O', mineralogy:'Red copper ore; gem variety from Tsumeb.', whereFound:'Tsumeb, Namibia; Ural Mountains.', metaphysical:'Crimson copper-light.', scale:'global', tier:'named', nounSeed:129 },
  { slug:'tenorite', name:'Tenorite', category:'oxide', formula:'CuO', mineralogy:'Black copper oxide; weathering of chalcocite.', whereFound:'Bisbee, Arizona; Vesuvius, Italy.', metaphysical:'Burnt copper; ash-shadow.', scale:'global', tier:'rare', nounSeed:131 },
  { slug:'perovskite', name:'Perovskite', category:'oxide', formula:'CaTiO₃', mineralogy:'Cubic; namesake of a whole structural class.', whereFound:'Magnet Cove, Arkansas; Achmatovsk, Urals.', metaphysical:'The structure that holds many.', scale:'global', tier:'rare', nounSeed:133 },
];

const HALIDE: CatalogStone[] = [
  { slug:'halite', name:'Halite (rock salt)', category:'halide', formula:'NaCl', mineralogy:'Cubic; cleaves on three perfect planes; tastes salty.', whereFound:'Evaporite basins; Wieliczka, Poland; Searles Lake.', metaphysical:'Purification; preservation.', scale:'global', tier:'foundational', nounSeed:140 },
  { slug:'fluorite', name:'Fluorite', category:'halide', formula:'CaF₂', mineralogy:'Octahedral cleavage; fluoresces under UV.', whereFound:'Illinois–Kentucky district; Cumbria.', metaphysical:'Mental clarity; rainbow stone.', scale:'global', tier:'foundational', nounSeed:142 },
  { slug:'sylvite', name:'Sylvite', category:'halide', formula:'KCl', mineralogy:'Potassium chloride; bitter; weakly radioactive (K-40).', whereFound:'Saskatchewan; Stassfurt, Germany.', metaphysical:'Vegetal salt; plant-fire.', scale:'global', tier:'common', nounSeed:144 },
  { slug:'atacamite', name:'Atacamite', category:'halide', formula:'Cu₂Cl(OH)₃', mineralogy:'Bright green copper chloride; arid zones.', whereFound:'Atacama Desert, Chile.', metaphysical:'Desert green; copper-thirst.', scale:'global', tier:'rare', nounSeed:146 },
  { slug:'cryolite', name:'Cryolite', category:'halide', formula:'Na₃AlF₆', mineralogy:'Nearly invisible in water; "ice stone."', whereFound:'Ivigtut, Greenland (now exhausted).', metaphysical:'Invisibility; aluminum gateway.', scale:'global', tier:'rare', nounSeed:148 },
  { slug:'carnallite', name:'Carnallite', category:'halide', formula:'KMgCl₃·6H₂O', mineralogy:'Hydrated potassium-magnesium chloride; deliquescent.', whereFound:'Stassfurt evaporites.', metaphysical:'Hygroscopic surrender.', scale:'global', tier:'rare', nounSeed:150 },
];

const CARBONATE: CatalogStone[] = [
  { slug:'calcite', name:'Calcite', category:'carbonate', formula:'CaCO₃', mineralogy:'Three perfect cleavages; double refraction (Iceland spar).', whereFound:'Limestone everywhere; Iceland; Mexico.', metaphysical:'Clearing; light amplification (literal optics).', scale:'local', tier:'foundational', nounSeed:888 },
  { slug:'aragonite', name:'Aragonite', category:'carbonate', formula:'CaCO₃', mineralogy:'Calcite\'s polymorph; orthorhombic; pearl, coral.', whereFound:'Aragón, Spain; cave straws; mollusc shells.', metaphysical:'Ocean memory.', scale:'global', tier:'common', nounSeed:155 },
  { slug:'dolomite', name:'Dolomite', category:'carbonate', formula:'CaMg(CO₃)₂', mineralogy:'Pink-white; rhombs; saddle-shaped crystals.', whereFound:'Dolomite Alps; Mississippi Valley.', metaphysical:'Settled patience.', scale:'global', tier:'common', nounSeed:160 },
  { slug:'malachite', name:'Malachite', category:'carbonate', formula:'Cu₂CO₃(OH)₂', mineralogy:'Banded green copper carbonate; oxidation zones.', whereFound:'Katanga, DRC; Bisbee, Arizona.', metaphysical:'Copper-green protection.', scale:'global', tier:'foundational', nounSeed:165 },
  { slug:'azurite', name:'Azurite', category:'carbonate', formula:'Cu₃(CO₃)₂(OH)₂', mineralogy:'Deep blue copper carbonate; alters to malachite.', whereFound:'Bisbee, Arizona; Touissit, Morocco.', metaphysical:'Sky-mind; intuition.', scale:'global', tier:'foundational', nounSeed:170 },
  { slug:'rhodochrosite', name:'Rhodochrosite', category:'carbonate', formula:'MnCO₃', mineralogy:'Pink manganese carbonate; banded ("inca rose").', whereFound:'Sweet Home Mine, Colorado; Catamarca, Argentina.', metaphysical:'Compassion; pink-pulse.', scale:'national', tier:'named', nounSeed:175 },
  { slug:'siderite', name:'Siderite', category:'carbonate', formula:'FeCO₃', mineralogy:'Iron carbonate; sphalerite-like crystals.', whereFound:'Cornwall; clay ironstone nodules.', metaphysical:'Iron will.', scale:'global', tier:'common', nounSeed:180 },
  { slug:'magnesite', name:'Magnesite', category:'carbonate', formula:'MgCO₃', mineralogy:'White; chalky; hardness 4.', whereFound:'Veitsch, Austria; Brumado, Brazil.', metaphysical:'Cool steadiness.', scale:'global', tier:'common', nounSeed:185 },
  { slug:'smithsonite', name:'Smithsonite', category:'carbonate', formula:'ZnCO₃', mineralogy:'Botryoidal; pastel pink, blue, green.', whereFound:'Kelly Mine, New Mexico; Tsumeb.', metaphysical:'Silken botryoidal calm.', scale:'global', tier:'named', nounSeed:190 },
  { slug:'cerussite', name:'Cerussite', category:'carbonate', formula:'PbCO₃', mineralogy:'Lead carbonate; adamantine; reticulated twins.', whereFound:'Tsumeb, Namibia; Touissit.', metaphysical:'Crystal architecture.', scale:'global', tier:'rare', nounSeed:195 },
  { slug:'witherite', name:'Witherite', category:'carbonate', formula:'BaCO₃', mineralogy:'Barium carbonate; toxic; yellowish.', whereFound:'Northern England; Illinois.', metaphysical:'Heavy white.', scale:'global', tier:'rare', nounSeed:200 },
  { slug:'natron', name:'Natron', category:'carbonate', formula:'Na₂CO₃·10H₂O', mineralogy:'Hydrated sodium carbonate; alkali lakes.', whereFound:'Wadi El Natrun, Egypt; Searles Lake.', metaphysical:'Mummification; preservation of essence.', scale:'global', tier:'named', nounSeed:205 },
];

const SULFATE: CatalogStone[] = [
  { slug:'gypsum', name:'Gypsum', category:'sulfate', formula:'CaSO₄·2H₂O', mineralogy:'Soft (hardness 2); selenite is the gem variety; satin spar fibrous.', whereFound:'White Sands, New Mexico; Naica, Mexico (giant crystals).', metaphysical:'Light; angelic clarity.', scale:'global', tier:'foundational', nounSeed:210 },
  { slug:'anhydrite', name:'Anhydrite', category:'sulfate', formula:'CaSO₄', mineralogy:'Gypsum\'s anhydrous form; hardens with water.', whereFound:'Evaporite sequences; Hallstatt, Austria.', metaphysical:'Dry stillness before bloom.', scale:'global', tier:'common', nounSeed:215 },
  { slug:'barite', name:'Barite', category:'sulfate', formula:'BaSO₄', mineralogy:'Heavy; tabular; "desert rose" rosettes in sand.', whereFound:'Cave-in-Rock, Illinois; Cumbria.', metaphysical:'Density; ground-magnetism.', scale:'global', tier:'common', nounSeed:220 },
  { slug:'celestine', name:'Celestine (celestite)', category:'sulfate', formula:'SrSO₄', mineralogy:'Sky-blue; tabular; strontium ore.', whereFound:'Madagascar geodes; Sicily.', metaphysical:'Sky-mind; angelic communication.', scale:'global', tier:'named', nounSeed:225 },
  { slug:'alunite', name:'Alunite', category:'sulfate', formula:'KAl₃(SO₄)₂(OH)₆', mineralogy:'Alteration mineral; volcanic acid systems.', whereFound:'Marysvale, Utah.', metaphysical:'Acid clarity.', scale:'global', tier:'rare', nounSeed:230 },
  { slug:'jarosite', name:'Jarosite', category:'sulfate', formula:'KFe₃(SO₄)₂(OH)₆', mineralogy:'Yellow-brown; acid-mine drainage; also on Mars.', whereFound:'Acid mine streams; Meridiani Planum, Mars.', metaphysical:'Yellow-Mars iron.', scale:'global', tier:'named', nounSeed:235 },
  { slug:'mirabilite', name:'Mirabilite (Glauber\'s salt)', category:'sulfate', formula:'Na₂SO₄·10H₂O', mineralogy:'Hydrated sodium sulfate; cool-loving evaporite.', whereFound:'Searles Lake; Saskatchewan saline lakes.', metaphysical:'Winter mineral.', scale:'global', tier:'rare', nounSeed:240 },
  { slug:'epsomite', name:'Epsomite (Epsom salt)', category:'sulfate', formula:'MgSO₄·7H₂O', mineralogy:'Bitter; soluble; bath salt.', whereFound:'Epsom, England; mine efflorescences.', metaphysical:'Aching-muscle relief; literal magnesium uptake.', scale:'global', tier:'common', nounSeed:245 },
];

const PHOSPHATE: CatalogStone[] = [
  { slug:'apatite', name:'Apatite', category:'phosphate', formula:'Ca₅(PO₄)₃(F,Cl,OH)', mineralogy:'Hardness 5; the calibration standard; the mineral of bone & tooth.', whereFound:'Pegmatites; Kola Peninsula; Durango, Mexico.', metaphysical:'Bone-of-the-Earth; manifestation.', scale:'global', tier:'foundational', nounSeed:250 },
  { slug:'turquoise', name:'Turquoise', category:'phosphate', formula:'CuAl₆(PO₄)₄(OH)₈·4H₂O', mineralogy:'Sky-blue copper-aluminum phosphate; arid zones.', whereFound:'Sleeping Beauty, Arizona; Iran (Nishapur).', metaphysical:'Protection; sky-stone of riders.', scale:'national', tier:'foundational', nounSeed:255 },
  { slug:'lazulite', name:'Lazulite', category:'phosphate', formula:'(Mg,Fe)Al₂(PO₄)₂(OH)₂', mineralogy:'Deep blue; pyramidal crystals.', whereFound:'Yukon; Madagascar.', metaphysical:'Deep blue; not lapis (do not confuse).', scale:'global', tier:'rare', nounSeed:260 },
  { slug:'vivianite', name:'Vivianite', category:'phosphate', formula:'Fe₃(PO₄)₂·8H₂O', mineralogy:'Colorless when fresh; oxidizes deep blue.', whereFound:'Bog iron; tooth pulp of mammoths.', metaphysical:'Old bones speaking blue.', scale:'global', tier:'rare', nounSeed:265 },
  { slug:'wavellite', name:'Wavellite', category:'phosphate', formula:'Al₃(PO₄)₂(OH)₃·5H₂O', mineralogy:'Spherical radial aggregates; hot-springs phosphate.', whereFound:'Mt. Ida, Arkansas; England.', metaphysical:'Starburst geometry.', scale:'global', tier:'rare', nounSeed:270 },
  { slug:'autunite', name:'Autunite', category:'phosphate', formula:'Ca(UO₂)₂(PO₄)₂·10–12H₂O', mineralogy:'Yellow-green; fluoresces; radioactive.', whereFound:'Autun, France.', metaphysical:'Radioactive bloom.', scale:'global', tier:'rare', nounSeed:275 },
];

const SILICATE_FRAMEWORK: CatalogStone[] = [
  { slug:'orthoclase', name:'Orthoclase feldspar', category:'silicate-framework', formula:'KAlSi₃O₈', mineralogy:'Potassium feldspar; pink in granite; the moonstone matrix.', whereFound:'Granite worldwide; Carlsbad twins everywhere.', metaphysical:'Stable will.', scale:'global', tier:'foundational', nounSeed:280 },
  { slug:'microcline', name:'Microcline (amazonite)', category:'silicate-framework', formula:'KAlSi₃O₈', mineralogy:'Triclinic K-feldspar; blue-green amazonite.', whereFound:'Pikes Peak, Colorado; Russia.', metaphysical:'Heart-throat stone.', scale:'national', tier:'named', nounSeed:285 },
  { slug:'sanidine', name:'Sanidine', category:'silicate-framework', formula:'(K,Na)AlSi₃O₈', mineralogy:'High-temperature K-feldspar; volcanic rocks.', whereFound:'Eifel, Germany; trachytes everywhere.', metaphysical:'Volcanic glass-clear.', scale:'global', tier:'common', nounSeed:290 },
  { slug:'plagioclase', name:'Plagioclase feldspar', category:'silicate-framework', formula:'(Na,Ca)Al(Si,Al)Si₂O₈', mineralogy:'Series albite to anorthite; striations on cleavage.', whereFound:'Most igneous rocks worldwide.', metaphysical:'Continuous spectrum stone.', scale:'global', tier:'foundational', nounSeed:295 },
  { slug:'labradorite', name:'Labradorite', category:'silicate-framework', formula:'(Ca,Na)(Al,Si)₄O₈', mineralogy:'Plagioclase with iridescent labradorescence.', whereFound:'Labrador; Madagascar; Finland (spectrolite).', metaphysical:'Aurora; transformation.', scale:'global', tier:'foundational', nounSeed:512 },
  { slug:'anorthite', name:'Anorthite', category:'silicate-framework', formula:'CaAl₂Si₂O₈', mineralogy:'Calcium endmember of plagioclase; lunar highlands.', whereFound:'Anorthosite; the Moon\'s bright crust.', metaphysical:'Moonlight composition.', scale:'global', tier:'common', nounSeed:300 },
  { slug:'moonstone', name:'Moonstone', category:'silicate-framework', formula:'(K,Na)AlSi₃O₈', mineralogy:'Adularescent orthoclase-albite intergrowth.', whereFound:'Sri Lanka; India; Tanzania.', metaphysical:'Lunar tide; intuition.', scale:'global', tier:'foundational', nounSeed:305 },
  { slug:'sunstone', name:'Sunstone', category:'silicate-framework', formula:'(Ca,Na)(Al,Si)₄O₈', mineralogy:'Plagioclase with copper-platelet aventurescence.', whereFound:'Oregon (state gem); Norway; India.', metaphysical:'Solar joy.', scale:'national', tier:'named', nounSeed:310 },
  { slug:'nepheline', name:'Nepheline', category:'silicate-framework', formula:'(Na,K)AlSiO₄', mineralogy:'Feldspathoid; silica-undersaturated rocks.', whereFound:'Khibiny, Kola; Litchfield, Maine.', metaphysical:'Restraint mineral.', scale:'global', tier:'common', nounSeed:315 },
  { slug:'leucite', name:'Leucite', category:'silicate-framework', formula:'KAlSi₂O₆', mineralogy:'Trapezohedral; potassium-rich lavas.', whereFound:'Vesuvius; Wyoming wyomingite.', metaphysical:'Pyramid mineral.', scale:'global', tier:'rare', nounSeed:320 },
  { slug:'sodalite', name:'Sodalite', category:'silicate-framework', formula:'Na₈(Al₆Si₆O₂₄)Cl₂', mineralogy:'Royal blue; component of lapis lazuli.', whereFound:'Bahia, Brazil; Ontario; Greenland.', metaphysical:'Truth; logical mind.', scale:'global', tier:'foundational', nounSeed:325 },
  { slug:'lazurite', name:'Lazurite (lapis lazuli)', category:'silicate-framework', formula:'(Na,Ca)₈(AlSiO₄)₆(SO₄,S,Cl)₂', mineralogy:'Deep blue feldspathoid; with pyrite, calcite = lapis lazuli.', whereFound:'Sar-i Sang, Afghanistan (since the Bronze Age).', metaphysical:'Royal blue; ancient pigment.', scale:'global', tier:'foundational', nounSeed:330 },
];

const QUARTZ_FAMILY: CatalogStone[] = [
  { slug:'quartz-clear', name:'Quartz (clear / rock crystal)', category:'quartz-family', formula:'SiO₂', mineralogy:'Trigonal; piezoelectric; the prototype crystal.', whereFound:'Veins worldwide; Hot Springs, Arkansas; Brazil.', metaphysical:'Amplification; the master stone (literal piezoelectric).', scale:'global', tier:'foundational', nounSeed:335 },
  { slug:'amethyst', name:'Amethyst', category:'quartz-family', formula:'SiO₂', mineralogy:'Iron-bearing quartz; violet from gamma irradiation.', whereFound:'Brazil; Uruguay; Veracruz; Maine.', metaphysical:'Sobriety; transcendence.', scale:'global', tier:'foundational', nounSeed:340 },
  { slug:'citrine', name:'Citrine', category:'quartz-family', formula:'SiO₂', mineralogy:'Yellow quartz; most market citrine is heat-treated amethyst.', whereFound:'Brazil; Russia; Madagascar.', metaphysical:'Solar abundance.', scale:'global', tier:'common', nounSeed:345 },
  { slug:'smoky-quartz', name:'Smoky quartz', category:'quartz-family', formula:'SiO₂', mineralogy:'Brown to black; aluminum-induced color centers.', whereFound:'Cairngorms, Scotland; Pikes Peak.', metaphysical:'Grounding; release.', scale:'global', tier:'foundational', nounSeed:350 },
  { slug:'rose-quartz', name:'Rose quartz', category:'quartz-family', formula:'SiO₂', mineralogy:'Pink from titanium-iron microfibers; rarely transparent.', whereFound:'Brazil; Madagascar; Maine.', metaphysical:'Heart-stone.', scale:'global', tier:'foundational', nounSeed:355 },
  { slug:'milky-quartz', name:'Milky quartz', category:'quartz-family', formula:'SiO₂', mineralogy:'White quartz; gas-fluid inclusions.', whereFound:'Vein quartz worldwide.', metaphysical:'Cloud-mind.', scale:'global', tier:'common', nounSeed:360 },
  { slug:'prasiolite', name:'Prasiolite', category:'quartz-family', formula:'SiO₂', mineralogy:'Green quartz; mostly heat-treated amethyst.', whereFound:'Brazil; Poland.', metaphysical:'Heart-fire.', scale:'global', tier:'rare', nounSeed:365 },
  { slug:'ametrine', name:'Ametrine', category:'quartz-family', formula:'SiO₂', mineralogy:'Bicolor amethyst-citrine.', whereFound:'Anahí Mine, Bolivia.', metaphysical:'Both-and.', scale:'global', tier:'named', nounSeed:370 },
  { slug:'aventurine', name:'Aventurine', category:'quartz-family', formula:'SiO₂', mineralogy:'Quartz with mica or hematite glitter inclusions.', whereFound:'India (green); Brazil.', metaphysical:'Lucky greenery.', scale:'global', tier:'common', nounSeed:375 },
  { slug:'jasper-red', name:'Red jasper', category:'quartz-family', formula:'SiO₂', mineralogy:'Iron-stained microcrystalline quartz.', whereFound:'Worldwide.', metaphysical:'Endurance; root-fire.', scale:'global', tier:'common', nounSeed:380 },
  { slug:'jasper-mookaite', name:'Mookaite', category:'quartz-family', formula:'SiO₂', mineralogy:'Brilliant red-yellow-purple radiolarite.', whereFound:'Mooka Creek, Western Australia.', metaphysical:'Outback warmth.', scale:'global', tier:'named', nounSeed:385 },
  { slug:'jasper-picture', name:'Picture jasper', category:'quartz-family', formula:'SiO₂', mineralogy:'Banded jasper resembling landscapes.', whereFound:'Oregon; Idaho.', metaphysical:'Earth-pictures.', scale:'national', tier:'named', nounSeed:390 },
  { slug:'agate-moss', name:'Moss agate', category:'quartz-family', formula:'SiO₂', mineralogy:'Chalcedony with green dendritic mineral inclusions.', whereFound:'India; Montana; Yellowstone.', metaphysical:'Garden mineral.', scale:'global', tier:'common', nounSeed:395 },
  { slug:'agate-blue-lace', name:'Blue lace agate', category:'quartz-family', formula:'SiO₂', mineralogy:'Banded blue chalcedony.', whereFound:'Ysterputs, Namibia.', metaphysical:'Calm speech.', scale:'global', tier:'named', nounSeed:400 },
  { slug:'agate-fire', name:'Fire agate', category:'quartz-family', formula:'SiO₂', mineralogy:'Iridescent botryoidal chalcedony with limonite-goethite layers.', whereFound:'Arizona; Mexico.', metaphysical:'Inner fire.', scale:'national', tier:'named', nounSeed:405 },
  { slug:'agate-dendritic', name:'Dendritic agate', category:'quartz-family', formula:'SiO₂', mineralogy:'Chalcedony with manganese-iron tree-like patterns.', whereFound:'Worldwide.', metaphysical:'Branching memory.', scale:'global', tier:'common', nounSeed:410 },
  { slug:'chalcedony', name:'Chalcedony', category:'quartz-family', formula:'SiO₂', mineralogy:'Microcrystalline quartz; the parent of all agates.', whereFound:'Worldwide.', metaphysical:'Patience-mineral.', scale:'global', tier:'foundational', nounSeed:415 },
  { slug:'carnelian', name:'Carnelian', category:'quartz-family', formula:'SiO₂', mineralogy:'Iron-stained orange-red chalcedony.', whereFound:'India; Brazil.', metaphysical:'Action; courage.', scale:'global', tier:'foundational', nounSeed:420 },
  { slug:'sard', name:'Sard', category:'quartz-family', formula:'SiO₂', mineralogy:'Brown-red chalcedony, darker than carnelian.', whereFound:'India; Western US.', metaphysical:'Tempered will.', scale:'global', tier:'common', nounSeed:425 },
  { slug:'onyx', name:'Onyx', category:'quartz-family', formula:'SiO₂', mineralogy:'Black-and-white banded chalcedony.', whereFound:'Brazil; India.', metaphysical:'Boundary.', scale:'global', tier:'foundational', nounSeed:430 },
  { slug:'sardonyx', name:'Sardonyx', category:'quartz-family', formula:'SiO₂', mineralogy:'Sard with onyx banding; ancient cameo stone.', whereFound:'Yemen; India.', metaphysical:'Roman-era amulet.', scale:'global', tier:'named', nounSeed:435 },
  { slug:'chrysoprase', name:'Chrysoprase', category:'quartz-family', formula:'SiO₂', mineralogy:'Apple-green nickel-bearing chalcedony.', whereFound:'Marlborough, Queensland; Poland.', metaphysical:'Heart-opening green.', scale:'global', tier:'named', nounSeed:440 },
  { slug:'heliotrope', name:'Heliotrope (bloodstone)', category:'quartz-family', formula:'SiO₂', mineralogy:'Green chalcedony with red iron-oxide spots.', whereFound:'India; Brazil.', metaphysical:'Sacrifice; warrior stone.', scale:'global', tier:'named', nounSeed:445 },
  { slug:'flint', name:'Flint', category:'quartz-family', formula:'SiO₂', mineralogy:'Cryptocrystalline quartz from chalk; conchoidal fracture.', whereFound:'Cretaceous chalk, Britain; Texas.', metaphysical:'Tool-making mind.', scale:'global', tier:'foundational', nounSeed:450 },
  { slug:'chert', name:'Chert', category:'quartz-family', formula:'SiO₂', mineralogy:'Microcrystalline quartz from radiolarian or chemical accumulation.', whereFound:'Franciscan Complex, California; worldwide.', metaphysical:'Slow-water memory.', scale:'national', tier:'foundational', nounSeed:455 },
  { slug:'opal-precious', name:'Precious opal', category:'quartz-family', formula:'SiO₂·nH₂O', mineralogy:'Hydrated silica with diffraction-grating microspheres.', whereFound:'Coober Pedy, Australia; Welo, Ethiopia.', metaphysical:'Fire-rainbow trapped in water.', scale:'global', tier:'foundational', nounSeed:460 },
  { slug:'opal-fire', name:'Fire opal', category:'quartz-family', formula:'SiO₂·nH₂O', mineralogy:'Orange-red common opal; iron pigment.', whereFound:'Querétaro, Mexico.', metaphysical:'Sacral fire.', scale:'global', tier:'named', nounSeed:465 },
  { slug:'opal-boulder', name:'Boulder opal', category:'quartz-family', formula:'SiO₂·nH₂O', mineralogy:'Precious opal in ironstone matrix.', whereFound:'Queensland, Australia.', metaphysical:'Outback rainbow.', scale:'global', tier:'named', nounSeed:470 },
];

const SILICATE_OTHER: CatalogStone[] = [
  { slug:'olivine', name:'Olivine (peridot)', category:'silicate-other', formula:'(Mg,Fe)₂SiO₄', mineralogy:'Mantle mineral; bottle-green; weathers to iddingsite.', whereFound:'Hawaii beach sand; Pakistan (gem peridot).', metaphysical:'Mantle-of-the-Earth.', scale:'global', tier:'foundational', nounSeed:475 },
  { slug:'augite', name:'Augite (pyroxene)', category:'silicate-other', formula:'(Ca,Mg,Fe)₂(Si,Al)₂O₆', mineralogy:'Black-green pyroxene; basalt minerals.', whereFound:'Basalts everywhere.', metaphysical:'Lava-mineral.', scale:'global', tier:'common', nounSeed:480 },
  { slug:'diopside', name:'Diopside', category:'silicate-other', formula:'CaMgSi₂O₆', mineralogy:'Pale-green pyroxene; star diopside chatoyant.', whereFound:'India (star); New York Adirondacks.', metaphysical:'Soothing green.', scale:'global', tier:'named', nounSeed:485 },
  { slug:'jadeite', name:'Jadeite', category:'silicate-other', formula:'NaAlSi₂O₆', mineralogy:'High-pressure pyroxene; harder of the two jades.', whereFound:'Myanmar (Hpakant); Guatemala.', metaphysical:'Imperial green.', scale:'global', tier:'foundational', nounSeed:490 },
  { slug:'spodumene-kunzite', name:'Kunzite (spodumene)', category:'silicate-other', formula:'LiAlSi₂O₆', mineralogy:'Pink lithium pyroxene.', whereFound:'Pala, California; Brazil.', metaphysical:'Heart-pink.', scale:'national', tier:'named', nounSeed:495 },
  { slug:'spodumene-hiddenite', name:'Hiddenite (spodumene)', category:'silicate-other', formula:'LiAlSi₂O₆', mineralogy:'Green chromium-bearing spodumene.', whereFound:'Hiddenite, North Carolina.', metaphysical:'Green growth.', scale:'national', tier:'rare', nounSeed:500 },
  { slug:'hornblende', name:'Hornblende (amphibole)', category:'silicate-other', formula:'Ca₂(Mg,Fe,Al)₅(Si,Al)₈O₂₂(OH)₂', mineralogy:'Black amphibole; the mafic rock workhorse.', whereFound:'Diorite and gneiss everywhere.', metaphysical:'Reliable shadow.', scale:'global', tier:'common', nounSeed:505 },
  { slug:'actinolite', name:'Actinolite', category:'silicate-other', formula:'Ca₂(Mg,Fe)₅Si₈O₂₂(OH)₂', mineralogy:'Green amphibole; nephrite jade is fibrous actinolite.', whereFound:'Greenschist worldwide.', metaphysical:'Strands of strength.', scale:'global', tier:'common', nounSeed:510 },
  { slug:'glaucophane', name:'Glaucophane', category:'silicate-other', formula:'Na₂(Mg,Fe)₃Al₂Si₈O₂₂(OH)₂', mineralogy:'Blue amphibole; defines blueschist; high-pressure low-temperature.', whereFound:'Catalina Schist; Marin Headlands.', metaphysical:'Pressure-blue.', scale:'national', tier:'named', nounSeed:515 },
  { slug:'tremolite', name:'Tremolite', category:'silicate-other', formula:'Ca₂Mg₅Si₈O₂₂(OH)₂', mineralogy:'White amphibole; a regulated asbestos form.', whereFound:'Marbles worldwide.', metaphysical:'Caution; do not powder.', scale:'global', tier:'common', nounSeed:520 },
  { slug:'biotite', name:'Biotite mica', category:'silicate-other', formula:'K(Mg,Fe)₃(AlSi₃O₁₀)(OH)₂', mineralogy:'Black mica; one perfect cleavage; "books."', whereFound:'Granite and schist everywhere.', metaphysical:'Page-mineral.', scale:'global', tier:'foundational', nounSeed:525 },
  { slug:'muscovite', name:'Muscovite mica', category:'silicate-other', formula:'KAl₂(AlSi₃O₁₀)(OH)₂', mineralogy:'Silver mica; thin enough to read through.', whereFound:'Pegmatites; New Hampshire; Brazil.', metaphysical:'Window-mind.', scale:'global', tier:'foundational', nounSeed:530 },
  { slug:'phlogopite', name:'Phlogopite mica', category:'silicate-other', formula:'KMg₃(AlSi₃O₁₀)(OH)₂', mineralogy:'Bronze magnesian mica.', whereFound:'Marbles; Madagascar.', metaphysical:'Bronze-page.', scale:'global', tier:'common', nounSeed:535 },
  { slug:'lepidolite', name:'Lepidolite', category:'silicate-other', formula:'K(Li,Al)₃(Si,Al)₄O₁₀(F,OH)₂', mineralogy:'Lilac lithium mica.', whereFound:'Pala pegmatites; Brazil.', metaphysical:'Anxious-mind soothing.', scale:'national', tier:'named', nounSeed:540 },
  { slug:'chlorite', name:'Chlorite', category:'silicate-other', formula:'(Mg,Fe)₅Al(AlSi₃O₁₀)(OH)₈', mineralogy:'Green mica-like; greenschist-facies marker.', whereFound:'Greenschist worldwide.', metaphysical:'Forest-mineral.', scale:'global', tier:'foundational', nounSeed:545 },
  { slug:'talc', name:'Talc', category:'silicate-other', formula:'Mg₃Si₄O₁₀(OH)₂', mineralogy:'Hardness 1; the calibration softness; soapstone is talc rock.', whereFound:'Vermont; New York; Italy.', metaphysical:'Surrender; baby-soft.', scale:'global', tier:'foundational', nounSeed:550 },
  { slug:'serpentine', name:'Serpentine (general)', category:'silicate-other', formula:'(Mg,Fe)₃Si₂O₅(OH)₄', mineralogy:'Hydrated Mg-silicate; California state rock.', whereFound:'Coast Ranges; Cyprus; Newfoundland.', metaphysical:'Kundalini; earth-energy.', scale:'national', tier:'foundational', nounSeed:42 },
  { slug:'antigorite', name:'Antigorite (serpentine)', category:'silicate-other', formula:'(Mg,Fe)₃Si₂O₅(OH)₄', mineralogy:'Platy serpentine; high-temperature variant.', whereFound:'Antigorio Valley, Italy.', metaphysical:'Plate-tectonic memory.', scale:'global', tier:'common', nounSeed:555 },
  { slug:'chrysotile', name:'Chrysotile', category:'silicate-other', formula:'Mg₃Si₂O₅(OH)₄', mineralogy:'Fibrous serpentine; the regulated asbestos.', whereFound:'Thetford, Quebec.', metaphysical:'Caution; sealed in matrix only.', scale:'global', tier:'common', nounSeed:560 },
  { slug:'kyanite', name:'Kyanite', category:'silicate-other', formula:'Al₂SiO₅', mineralogy:'Bladed; hardness varies with crystal direction (4 along, 7 across).', whereFound:'Switzerland; Brazil; Virginia.', metaphysical:'Alignment; never needs cleansing (folk).', scale:'global', tier:'foundational', nounSeed:565 },
  { slug:'andalusite', name:'Andalusite', category:'silicate-other', formula:'Al₂SiO₅', mineralogy:'Pleochroic; chiastolite variety has cross-shape inclusions.', whereFound:'Andalusia, Spain; California.', metaphysical:'The cross-stone.', scale:'global', tier:'named', nounSeed:570 },
  { slug:'sillimanite', name:'Sillimanite', category:'silicate-other', formula:'Al₂SiO₅', mineralogy:'Highest-grade Al₂SiO₅ polymorph; fibrous.', whereFound:'High-grade gneisses worldwide.', metaphysical:'Heat-tested clarity.', scale:'global', tier:'common', nounSeed:575 },
  { slug:'staurolite', name:'Staurolite', category:'silicate-other', formula:'Fe₂Al₉Si₄O₂₃(OH)', mineralogy:'Cruciform twin "fairy crosses."', whereFound:'Taos, New Mexico; Virginia.', metaphysical:'Fairy-cross luck.', scale:'national', tier:'named', nounSeed:580 },
  { slug:'cordierite', name:'Cordierite (iolite)', category:'silicate-other', formula:'Mg₂Al₄Si₅O₁₈', mineralogy:'Pleochroic blue-violet; "viking compass."', whereFound:'India; Tanzania.', metaphysical:'Inner navigation (literal polarization).', scale:'global', tier:'named', nounSeed:585 },
  { slug:'tourmaline', name:'Tourmaline (general)', category:'silicate-other', formula:'(Na,Ca)(Li,Mg,Al)(Al,Fe,Mn)₆(BO₃)₃Si₆O₁₈(OH)₄', mineralogy:'Pyroelectric and piezoelectric; many color varieties.', whereFound:'Pala, California; Minas Gerais.', metaphysical:'Electric protection (literal).', scale:'global', tier:'foundational', nounSeed:333 },
  { slug:'tourmaline-elbaite', name:'Elbaite tourmaline', category:'silicate-other', formula:'Na(Li,Al)₃Al₆(BO₃)₃Si₆O₁₈(OH)₄', mineralogy:'The gem tourmaline; pinks, greens, watermelons.', whereFound:'Elba; Brazil.', metaphysical:'Rainbow-current.', scale:'global', tier:'named', nounSeed:590 },
  { slug:'tourmaline-schorl', name:'Schorl (black tourmaline)', category:'silicate-other', formula:'NaFe₃Al₆(BO₃)₃Si₆O₁₈(OH)₄', mineralogy:'Iron-rich black tourmaline; common in granites.', whereFound:'Worldwide; pegmatites.', metaphysical:'Boundary; static-grounding.', scale:'global', tier:'foundational', nounSeed:595 },
  { slug:'beryl-emerald', name:'Emerald (beryl)', category:'silicate-other', formula:'Be₃Al₂Si₆O₁₈', mineralogy:'Chromium-bearing beryl; deep green; usually included.', whereFound:'Muzo, Colombia; Zambia.', metaphysical:'Heart of mountain.', scale:'global', tier:'foundational', nounSeed:600 },
  { slug:'beryl-aquamarine', name:'Aquamarine (beryl)', category:'silicate-other', formula:'Be₃Al₂Si₆O₁₈', mineralogy:'Iron-tinged sea-blue beryl.', whereFound:'Brazil; Pakistan.', metaphysical:'Sea-mind; speech.', scale:'global', tier:'foundational', nounSeed:605 },
  { slug:'beryl-morganite', name:'Morganite (beryl)', category:'silicate-other', formula:'Be₃Al₂Si₆O₁₈', mineralogy:'Pink manganese-bearing beryl.', whereFound:'Pala; Madagascar.', metaphysical:'Tender heart.', scale:'global', tier:'named', nounSeed:610 },
  { slug:'beryl-heliodor', name:'Heliodor (beryl)', category:'silicate-other', formula:'Be₃Al₂Si₆O₁₈', mineralogy:'Yellow-green iron-bearing beryl.', whereFound:'Ukraine; Brazil.', metaphysical:'Solar gift.', scale:'global', tier:'named', nounSeed:615 },
  { slug:'topaz', name:'Topaz', category:'silicate-other', formula:'Al₂SiO₄(F,OH)₂', mineralogy:'Hardness 8; many colors; Mohs reference.', whereFound:'Ouro Preto, Brazil; Texas.', metaphysical:'Manifestation.', scale:'global', tier:'foundational', nounSeed:620 },
  { slug:'garnet-almandine', name:'Almandine garnet', category:'silicate-other', formula:'Fe₃Al₂(SiO₄)₃', mineralogy:'Iron garnet; deep red; metamorphic.', whereFound:'New York; India.', metaphysical:'Vital fire.', scale:'global', tier:'foundational', nounSeed:625 },
  { slug:'garnet-pyrope', name:'Pyrope garnet', category:'silicate-other', formula:'Mg₃Al₂(SiO₄)₃', mineralogy:'Magnesian garnet; deep red; mantle origin.', whereFound:'Bohemia; Arizona ant-hill garnets.', metaphysical:'Mantle-fire.', scale:'global', tier:'common', nounSeed:630 },
  { slug:'garnet-andradite', name:'Andradite garnet', category:'silicate-other', formula:'Ca₃Fe₂(SiO₄)₃', mineralogy:'Calcium-iron; demantoid is the gem variety (green).', whereFound:'Russia (demantoid); Mexico.', metaphysical:'Brilliant green.', scale:'global', tier:'named', nounSeed:635 },
  { slug:'garnet-grossular', name:'Grossular garnet', category:'silicate-other', formula:'Ca₃Al₂(SiO₄)₃', mineralogy:'Tsavorite green and hessonite orange varieties.', whereFound:'Tsavo, Kenya; Mexico.', metaphysical:'Renewal.', scale:'global', tier:'named', nounSeed:640 },
  { slug:'garnet-spessartine', name:'Spessartine garnet', category:'silicate-other', formula:'Mn₃Al₂(SiO₄)₃', mineralogy:'Mandarin orange; manganese garnet.', whereFound:'Namibia; Nigeria.', metaphysical:'Joyful orange.', scale:'global', tier:'named', nounSeed:645 },
  { slug:'garnet-uvarovite', name:'Uvarovite garnet', category:'silicate-other', formula:'Ca₃Cr₂(SiO₄)₃', mineralogy:'Emerald-green chromium garnet; tiny crystals on chromite.', whereFound:'Outokumpu, Finland; Urals.', metaphysical:'Crown-jewel green.', scale:'global', tier:'rare', nounSeed:650 },
  { slug:'zoisite-tanzanite', name:'Tanzanite (zoisite)', category:'silicate-other', formula:'Ca₂Al₃(SiO₄)₃(OH)', mineralogy:'Trichroic blue-violet vanadium zoisite; heat-treated.', whereFound:'Mererani Hills, Tanzania (single source).', metaphysical:'New mineral, ancient color.', scale:'global', tier:'named', nounSeed:655 },
  { slug:'epidote', name:'Epidote', category:'silicate-other', formula:'Ca₂(Al,Fe)₃(SiO₄)₃(OH)', mineralogy:'Pistachio-green; greenschist-facies marker.', whereFound:'Knappenwand, Austria; Prince of Wales Island.', metaphysical:'Greenschist clarity.', scale:'global', tier:'common', nounSeed:660 },
  { slug:'prehnite', name:'Prehnite', category:'silicate-other', formula:'Ca₂Al₂Si₃O₁₀(OH)₂', mineralogy:'Pale green-yellow; botryoidal; named after Prehn.', whereFound:'Cape, South Africa; Mali.', metaphysical:'Dream-stone.', scale:'global', tier:'named', nounSeed:665 },
  { slug:'lazulite-real', name:'Lapis lazuli (rock)', category:'silicate-other', mineralogy:'Lazurite + calcite + pyrite rock.', whereFound:'Sar-i Sang, Afghanistan; Lake Baikal.', metaphysical:'Royal blue; ancient pigment.', scale:'global', tier:'foundational', nounSeed:670 },
  { slug:'rhodonite', name:'Rhodonite', category:'silicate-other', formula:'(Mn,Fe,Mg,Ca)SiO₃', mineralogy:'Pink manganese silicate; black dendrite veins.', whereFound:'Ural Mountains; Massachusetts (state gem).', metaphysical:'Pink-and-black; balanced love.', scale:'national', tier:'named', nounSeed:675 },
  { slug:'sugilite', name:'Sugilite', category:'silicate-other', formula:'KNa₂(Fe,Mn,Al)₂Li₃Si₁₂O₃₀', mineralogy:'Deep purple cyclosilicate.', whereFound:'Wessels Mine, South Africa.', metaphysical:'Purple-protection.', scale:'global', tier:'rare', nounSeed:680 },
  { slug:'charoite', name:'Charoite', category:'silicate-other', formula:'(K,Na)₅(Ca,Ba,Sr)₈(Si₆O₁₅)₂(Si₂O₇)Si₄O₉(OH,F)·H₂O', mineralogy:'Lavender swirl silicate; one locality only.', whereFound:'Chara River, Siberia (only source).', metaphysical:'Single-locality magic.', scale:'global', tier:'rare', nounSeed:685 },
  { slug:'larimar', name:'Larimar', category:'silicate-other', formula:'NaCa₂Si₃O₈(OH)', mineralogy:'Sky-blue pectolite; Caribbean only.', whereFound:'Dominican Republic (single province).', metaphysical:'Caribbean tide.', scale:'global', tier:'named', nounSeed:690 },
  { slug:'eudialyte', name:'Eudialyte', category:'silicate-other', formula:'Na₁₅Ca₆(Fe,Mn)₃Zr₃SiO(O,OH,H₂O)₃(Si₃O₉)₂(Si₉O₂₇)₂(OH,Cl)₂', mineralogy:'Raspberry-pink zirconium silicate.', whereFound:'Kola Peninsula; Quebec.', metaphysical:'Heart-blood mineral.', scale:'global', tier:'rare', nounSeed:695 },
  { slug:'datolite', name:'Datolite', category:'silicate-other', formula:'CaBSiO₄(OH)', mineralogy:'Boron silicate; vitreous; pale green.', whereFound:'Lake Superior copper district; Italy.', metaphysical:'Subtle clarity.', scale:'global', tier:'rare', nounSeed:700 },
];

const IGNEOUS: CatalogStone[] = [
  { slug:'granite', name:'Granite', category:'igneous', mineralogy:'Coarse felsic intrusive; quartz + K-feldspar + plagioclase + mica.', whereFound:'Sierra Nevada; Yosemite.', metaphysical:'Civic stability.', scale:'national', tier:'foundational', nounSeed:256 },
  { slug:'granodiorite', name:'Granodiorite', category:'igneous', mineralogy:'Granite\'s plagioclase-richer cousin; the typical Sierra rock.', whereFound:'Sierra Nevada batholith plutons.', metaphysical:'Quiet authority.', scale:'national', tier:'common', nounSeed:705 },
  { slug:'diorite', name:'Diorite', category:'igneous', mineralogy:'Intermediate intrusive; salt-and-pepper.', whereFound:'Andean continental arcs; New England.', metaphysical:'Balanced fire.', scale:'global', tier:'common', nounSeed:710 },
  { slug:'gabbro', name:'Gabbro', category:'igneous', mineralogy:'Coarse mafic intrusive; the slow basalt.', whereFound:'Skaergaard, Greenland; mid-ocean ridges.', metaphysical:'Deep mafic.', scale:'global', tier:'foundational', nounSeed:715 },
  { slug:'peridotite', name:'Peridotite', category:'igneous', mineralogy:'Olivine-pyroxene mantle rock; ultramafic.', whereFound:'Ophiolites; San Benito County, California.', metaphysical:'Mantle of the Earth.', scale:'global', tier:'foundational', nounSeed:720 },
  { slug:'dunite', name:'Dunite', category:'igneous', mineralogy:'Almost-pure olivine; rare.', whereFound:'Twin Sisters, Washington.', metaphysical:'Single-mineral mantle.', scale:'global', tier:'rare', nounSeed:725 },
  { slug:'rhyolite', name:'Rhyolite', category:'igneous', mineralogy:'Felsic extrusive; granite\'s fast cousin; flow-banded.', whereFound:'Yellowstone caldera; Coso Range.', metaphysical:'Caldera memory.', scale:'national', tier:'common', nounSeed:730 },
  { slug:'dacite', name:'Dacite', category:'igneous', mineralogy:'Intermediate-felsic extrusive.', whereFound:'Cascade volcanoes (Mt. St. Helens dome).', metaphysical:'Pyroclastic patience.', scale:'national', tier:'common', nounSeed:735 },
  { slug:'andesite', name:'Andesite', category:'igneous', mineralogy:'Intermediate extrusive; defines continental arc volcanism.', whereFound:'Andes; Cascades.', metaphysical:'Arc-volcanic backbone.', scale:'global', tier:'foundational', nounSeed:740 },
  { slug:'basalt', name:'Basalt', category:'igneous', mineralogy:'Mafic extrusive; the most abundant rock on Earth\'s surface.', whereFound:'Mid-ocean ridges; Columbia River flood basalts.', metaphysical:'Ocean-floor patience.', scale:'global', tier:'foundational', nounSeed:745 },
  { slug:'pumice', name:'Pumice', category:'igneous', mineralogy:'Frothed felsic glass; floats on water.', whereFound:'Lipari; Mono Craters.', metaphysical:'Buoyancy through fire.', scale:'global', tier:'common', nounSeed:750 },
  { slug:'scoria', name:'Scoria', category:'igneous', mineralogy:'Vesicular mafic lava; cinder cones.', whereFound:'Capulin, NM; Mauna Kea.', metaphysical:'Cinder-mind.', scale:'national', tier:'common', nounSeed:755 },
  { slug:'obsidian', name:'Obsidian', category:'igneous', formula:'~SiO₂', mineralogy:'Volcanic glass; conchoidal fracture.', whereFound:'Glass Mountain; Mono–Inyo; Coso.', metaphysical:'Mirror-blade.', scale:'national', tier:'foundational', nounSeed:7 },
  { slug:'tuff', name:'Tuff', category:'igneous', mineralogy:'Lithified volcanic ash.', whereFound:'Bishop Tuff; Italian travertines.', metaphysical:'Eruption-memory.', scale:'national', tier:'common', nounSeed:760 },
  { slug:'pegmatite', name:'Pegmatite', category:'igneous', mineralogy:'Extremely coarse-grained granite; crystal cabinet rock.', whereFound:'Pala, California; Maine; Brazil.', metaphysical:'Patient gem-host.', scale:'global', tier:'foundational', nounSeed:765 },
  { slug:'syenite', name:'Syenite', category:'igneous', mineralogy:'K-feldspar-dominant intrusive; quartz-poor.', whereFound:'Khibiny Massif, Russia; Norway (larvikite).', metaphysical:'Royal magma.', scale:'global', tier:'common', nounSeed:770 },
  { slug:'kimberlite', name:'Kimberlite', category:'igneous', mineralogy:'Ultramafic; the diamond pipe rock.', whereFound:'South Africa; Yakutia; Arkansas.', metaphysical:'Mantle-elevator.', scale:'global', tier:'named', nounSeed:775 },
  { slug:'anorthosite', name:'Anorthosite', category:'igneous', mineralogy:'~Pure plagioclase rock; lunar highlands.', whereFound:'Adirondacks; the Moon.', metaphysical:'Lunar crust.', scale:'global', tier:'named', nounSeed:780 },
];

const SEDIMENTARY: CatalogStone[] = [
  { slug:'sandstone', name:'Sandstone', category:'sedimentary', mineralogy:'Cemented sand; quartz-dominant.', whereFound:'Navajo Sandstone; Aztec Sandstone (California).', metaphysical:'Layered patience.', scale:'national', tier:'foundational', nounSeed:785 },
  { slug:'shale', name:'Shale', category:'sedimentary', mineralogy:'Fine-grained, fissile mudrock.', whereFound:'Marcellus; Pierre.', metaphysical:'Page-by-page.', scale:'global', tier:'foundational', nounSeed:790 },
  { slug:'monterey-shale', name:'Monterey Formation shale', category:'sedimentary', mineralogy:'Diatomaceous siliceous shale; California oil source.', whereFound:'Subsurface El Segundo; Palos Verdes outcrops.', metaphysical:'Plankton patience.', scale:'local', tier:'foundational', nounSeed:444 },
  { slug:'pico-formation', name:'Pico Formation sandstone', category:'sedimentary', mineralogy:'Pliocene marine sandstone-siltstone.', whereFound:'Palos Verdes; Inglewood subsurface.', metaphysical:'Pliocene shore-memory.', scale:'local', tier:'named', nounSeed:795 },
  { slug:'siltstone', name:'Siltstone', category:'sedimentary', mineralogy:'Silt-grain mudrock; between shale and sandstone.', whereFound:'Continental shelves worldwide.', metaphysical:'Mid-grain patience.', scale:'global', tier:'common', nounSeed:800 },
  { slug:'conglomerate', name:'Conglomerate', category:'sedimentary', mineralogy:'Cemented gravel; rounded clasts.', whereFound:'Great Conglomerate beds; alluvial fans.', metaphysical:'Diversity bound.', scale:'global', tier:'foundational', nounSeed:805 },
  { slug:'breccia', name:'Breccia', category:'sedimentary', mineralogy:'Cemented angular fragments.', whereFound:'Fault zones; impact craters.', metaphysical:'Sharp-mended.', scale:'global', tier:'common', nounSeed:810 },
  { slug:'limestone', name:'Limestone', category:'sedimentary', mineralogy:'Calcite/aragonite rock; mostly biogenic.', whereFound:'Edwards Plateau; Bahamas; Naica.', metaphysical:'Reef memory.', scale:'global', tier:'foundational', nounSeed:815 },
  { slug:'oolitic-limestone', name:'Oolitic limestone', category:'sedimentary', mineralogy:'Limestone of concentric calcite spheres.', whereFound:'Indiana Limestone; Bahamas shoals.', metaphysical:'Pearl-grain.', scale:'global', tier:'common', nounSeed:820 },
  { slug:'chalk', name:'Chalk', category:'sedimentary', mineralogy:'Coccolith limestone; Cretaceous plankton.', whereFound:'White Cliffs of Dover.', metaphysical:'Plankton-snowfall.', scale:'global', tier:'named', nounSeed:825 },
  { slug:'travertine', name:'Travertine', category:'sedimentary', mineralogy:'Banded freshwater limestone; hot-springs deposit.', whereFound:'Tivoli, Italy; Mammoth Hot Springs.', metaphysical:'Spring memory.', scale:'global', tier:'named', nounSeed:830 },
  { slug:'tufa', name:'Tufa', category:'sedimentary', mineralogy:'Porous freshwater limestone; cool-water.', whereFound:'Mono Lake towers.', metaphysical:'Bubble-stone.', scale:'national', tier:'named', nounSeed:835 },
  { slug:'dolostone', name:'Dolostone', category:'sedimentary', mineralogy:'Dolomite-rich limestone analogue.', whereFound:'Niagara Escarpment; Dolomite Alps.', metaphysical:'Magnesium-shore.', scale:'global', tier:'common', nounSeed:840 },
  { slug:'coal-bituminous', name:'Bituminous coal', category:'sedimentary', mineralogy:'Mid-rank coal; the workhorse.', whereFound:'Appalachians; Ruhr.', metaphysical:'Locked sunlight.', scale:'global', tier:'foundational', nounSeed:845 },
  { slug:'coal-anthracite', name:'Anthracite coal', category:'sedimentary', mineralogy:'Highest-rank coal; near-graphite.', whereFound:'Pennsylvania anthracite belt.', metaphysical:'Compressed sunlight.', scale:'national', tier:'common', nounSeed:850 },
  { slug:'banded-iron-formation', name:'Banded Iron Formation', category:'sedimentary', mineralogy:'Alternating chert and iron oxide; ~2.5–1.85 Bya.', whereFound:'Hamersley, Australia; Minnesota.', metaphysical:'Great Oxidation memory.', scale:'global', tier:'foundational', nounSeed:855 },
  { slug:'greensand', name:'Greensand (glauconitic sand)', category:'sedimentary', mineralogy:'Glauconite-rich slow-shelf sand.', whereFound:'New Jersey marl pits.', metaphysical:'Patience of the slow shelf.', scale:'global', tier:'common', nounSeed:220 },
  { slug:'diatomite', name:'Diatomite', category:'sedimentary', mineralogy:'Pure diatom silica accumulation.', whereFound:'Lompoc, California.', metaphysical:'Microbial library.', scale:'national', tier:'common', nounSeed:860 },
];

const METAMORPHIC: CatalogStone[] = [
  { slug:'slate', name:'Slate', category:'metamorphic', mineralogy:'Low-grade pelitic metamorphic; perfect cleavage.', whereFound:'Welsh slate; Vermont.', metaphysical:'Tablet-mind.', scale:'global', tier:'foundational', nounSeed:865 },
  { slug:'phyllite', name:'Phyllite', category:'metamorphic', mineralogy:'Between slate and schist; silvery sheen.', whereFound:'Eastern Europe; Carolinas.', metaphysical:'Silken page.', scale:'global', tier:'common', nounSeed:870 },
  { slug:'schist', name:'Schist (general)', category:'metamorphic', mineralogy:'Mid-grade foliated metamorphic; visible micas.', whereFound:'Manhattan schist; Manhattan Island bedrock.', metaphysical:'Visible-grain mind.', scale:'global', tier:'foundational', nounSeed:875 },
  { slug:'catalina-blueschist', name:'Catalina blueschist', category:'metamorphic', mineralogy:'High-pressure low-temperature; glaucophane-bearing.', whereFound:'Catalina Island; LA Basin basement.', metaphysical:'Compression.', scale:'local', tier:'foundational', nounSeed:600 },
  { slug:'greenschist', name:'Greenschist', category:'metamorphic', mineralogy:'Chlorite-actinolite-epidote facies; low-grade.', whereFound:'Coast Ranges; Vermont.', metaphysical:'Forest-mineral mind.', scale:'global', tier:'common', nounSeed:880 },
  { slug:'gneiss', name:'Gneiss', category:'metamorphic', mineralogy:'High-grade banded metamorphic.', whereFound:'Adirondacks; Vishnu basement of the Grand Canyon.', metaphysical:'Banded foundation.', scale:'global', tier:'foundational', nounSeed:885 },
  { slug:'quartzite', name:'Quartzite', category:'metamorphic', mineralogy:'Metamorphosed quartz sandstone; recrystallized.', whereFound:'Baraboo Range; Sierra Quartzite.', metaphysical:'Welded patience.', scale:'global', tier:'foundational', nounSeed:890 },
  { slug:'marble', name:'Marble', category:'metamorphic', mineralogy:'Metamorphosed limestone or dolostone.', whereFound:'Carrara, Italy; Vermont; Yule, Colorado.', metaphysical:'Sculptor\'s patience.', scale:'global', tier:'foundational', nounSeed:895 },
  { slug:'amphibolite', name:'Amphibolite', category:'metamorphic', mineralogy:'Hornblende + plagioclase metamorphic.', whereFound:'Mid-grade orogenic belts.', metaphysical:'Tested mafic.', scale:'global', tier:'common', nounSeed:900 },
  { slug:'eclogite', name:'Eclogite', category:'metamorphic', mineralogy:'Garnet + omphacite; ultra-high pressure.', whereFound:'Norway (Western Gneiss); Dabie Shan.', metaphysical:'Subducted memory.', scale:'global', tier:'rare', nounSeed:905 },
  { slug:'hornfels', name:'Hornfels', category:'metamorphic', mineralogy:'Contact metamorphism; fine-grained, hard.', whereFound:'Granite contact aureoles.', metaphysical:'Heat-baked clarity.', scale:'global', tier:'common', nounSeed:910 },
  { slug:'mylonite', name:'Mylonite', category:'metamorphic', mineralogy:'Ductile shear-zone rock; finely lineated.', whereFound:'Major fault zones.', metaphysical:'Ductile memory.', scale:'global', tier:'common', nounSeed:915 },
  { slug:'migmatite', name:'Migmatite', category:'metamorphic', mineralogy:'Partial-melt rock; the threshold of igneous.', whereFound:'High-grade gneiss terranes.', metaphysical:'Threshold mineral.', scale:'global', tier:'named', nounSeed:920 },
  { slug:'soapstone', name:'Soapstone (steatite)', category:'metamorphic', mineralogy:'Talc-rich rock; soft enough to carve.', whereFound:'Vermont; Brazil; Inuit carving stone.', metaphysical:'Carved warmth.', scale:'global', tier:'foundational', nounSeed:925 },
  { slug:'serpentinite', name:'Serpentinite', category:'metamorphic', mineralogy:'Hydrated peridotite; California state rock.', whereFound:'Coast Ranges; Cyprus ophiolite.', metaphysical:'Seafloor surfaced.', scale:'national', tier:'foundational', nounSeed:930 },
];

const METEORITE: CatalogStone[] = [
  { slug:'chondrite', name:'Chondrite (stony meteorite)', category:'meteorite', mineralogy:'Most common meteorite class; chondrules of olivine-pyroxene.', whereFound:'Antarctic blue ice; Sahara strewnfields.', metaphysical:'Solar nebula relic.', scale:'global', tier:'foundational', nounSeed:935 },
  { slug:'achondrite', name:'Achondrite', category:'meteorite', mineralogy:'Differentiated parent-body fragments; basaltic.', whereFound:'HED meteorites from Vesta.', metaphysical:'Differentiated memory.', scale:'global', tier:'common', nounSeed:940 },
  { slug:'iron-meteorite', name:'Iron meteorite', category:'meteorite', mineralogy:'Fe-Ni alloy; Widmanstätten pattern.', whereFound:'Canyon Diablo, Arizona; Sikhote-Alin, Russia.', metaphysical:'Core-of-a-planet memory.', scale:'global', tier:'foundational', nounSeed:945 },
  { slug:'pallasite', name:'Pallasite', category:'meteorite', mineralogy:'Iron-nickel matrix with olivine crystals.', whereFound:'Brenham, Kansas; Imilac, Chile.', metaphysical:'Stained-glass meteorite.', scale:'global', tier:'rare', nounSeed:950 },
  { slug:'lunar-meteorite', name:'Lunar meteorite', category:'meteorite', mineralogy:'Anorthositic or basaltic; from the Moon.', whereFound:'Found in Antarctica and NW Africa.', metaphysical:'Returned moonlight.', scale:'global', tier:'rare', nounSeed:955 },
  { slug:'martian-meteorite', name:'Martian meteorite (SNC)', category:'meteorite', mineralogy:'Igneous rocks ejected from Mars.', whereFound:'Found in Antarctica; NW Africa; Egypt.', metaphysical:'Mail from Mars.', scale:'global', tier:'rare', nounSeed:960 },
  { slug:'tektite-moldavite', name:'Moldavite (tektite)', category:'meteorite', mineralogy:'Impact glass from Ries crater (~14.7 Mya).', whereFound:'Czech Republic strewnfield.', metaphysical:'Impact transformation.', scale:'global', tier:'named', nounSeed:965 },
  { slug:'libyan-glass', name:'Libyan Desert Glass', category:'meteorite', mineralogy:'Yellow impact glass; ~98% silica.', whereFound:'Western Egypt; Tutankhamun pectoral.', metaphysical:'Pharaoh\'s star-glass.', scale:'global', tier:'rare', nounSeed:970 },
];

const ORGANIC: CatalogStone[] = [
  { slug:'amber', name:'Amber', category:'organic', mineralogy:'Fossilized tree resin; preserves inclusions.', whereFound:'Baltic; Dominican Republic; Burma.', metaphysical:'Sunlight resin; preservation.', scale:'global', tier:'foundational', nounSeed:975 },
  { slug:'jet', name:'Jet', category:'organic', mineralogy:'Fossilized lignite from monkey-puzzle wood.', whereFound:'Whitby, England.', metaphysical:'Mourning-stone.', scale:'global', tier:'named', nounSeed:980 },
  { slug:'pearl', name:'Pearl', category:'organic', formula:'CaCO₃', mineralogy:'Nacre concentric layers from molluscs.', whereFound:'Persian Gulf; Tahiti; Mississippi River mussels.', metaphysical:'Irritation made beautiful.', scale:'global', tier:'foundational', nounSeed:985 },
  { slug:'coral-red', name:'Mediterranean red coral', category:'organic', formula:'CaCO₃', mineralogy:'Calcium carbonate skeleton of Corallium rubrum.', whereFound:'Western Mediterranean.', metaphysical:'Tree-of-the-sea.', scale:'global', tier:'named', nounSeed:990 },
  { slug:'shungite', name:'Shungite', category:'organic', mineralogy:'Precambrian carbon-rich rock; partial fullerene content.', whereFound:'Karelia, Russia (single source).', metaphysical:'EMF-folk; carbon allotrope curiosity.', scale:'global', tier:'named', nounSeed:995 },
  { slug:'fulgurite', name:'Fulgurite', category:'organic', mineralogy:'Lightning-fused sand glass tubes.', whereFound:'Sandy beaches struck by lightning.', metaphysical:'Lightning-frozen.', scale:'global', tier:'named', nounSeed:1005 },
];

export const STONE_CATALOG: CatalogStone[] = [
  ...NATIVE,
  ...SULFIDE,
  ...OXIDE,
  ...HALIDE,
  ...CARBONATE,
  ...SULFATE,
  ...PHOSPHATE,
  ...SILICATE_FRAMEWORK,
  ...QUARTZ_FAMILY,
  ...SILICATE_OTHER,
  ...IGNEOUS,
  ...SEDIMENTARY,
  ...METAMORPHIC,
  ...METEORITE,
  ...ORGANIC,
];

export const STONE_CATALOG_BY_CATEGORY: Record<MineralCategory, CatalogStone[]> = {
  'native': NATIVE,
  'sulfide': SULFIDE,
  'oxide': OXIDE,
  'halide': HALIDE,
  'carbonate': CARBONATE,
  'sulfate': SULFATE,
  'phosphate': PHOSPHATE,
  'silicate-framework': SILICATE_FRAMEWORK,
  'silicate-other': SILICATE_OTHER,
  'quartz-family': QUARTZ_FAMILY,
  'igneous': IGNEOUS,
  'sedimentary': SEDIMENTARY,
  'metamorphic': METAMORPHIC,
  'meteorite': METEORITE,
  'organic': ORGANIC,
};

export const STONE_CATALOG_STATS = {
  total: STONE_CATALOG.length,
  byCategory: Object.fromEntries(Object.entries(STONE_CATALOG_BY_CATEGORY).map(([k, v]) => [k, v.length])),
  byScale: {
    local: STONE_CATALOG.filter((s) => s.scale === 'local').length,
    national: STONE_CATALOG.filter((s) => s.scale === 'national').length,
    global: STONE_CATALOG.filter((s) => s.scale === 'global').length,
  },
  byTier: {
    foundational: STONE_CATALOG.filter((s) => s.tier === 'foundational').length,
    common: STONE_CATALOG.filter((s) => s.tier === 'common').length,
    named: STONE_CATALOG.filter((s) => s.tier === 'named').length,
    rare: STONE_CATALOG.filter((s) => s.tier === 'rare').length,
  },
};
