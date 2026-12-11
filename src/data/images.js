// Central image registry: dimensions (to prevent layout shift), bilingual alt
// text and licence/credit information for every photograph on the site.
//
// None of the stock images below show work by Nadeem Marbles. They are used as
// illustrative material only and should be replaced with authentic project
// photography as it becomes available.

const unsplash = (photographer, id) => ({
  source: "Unsplash",
  license: "Unsplash License",
  licenseUrl: "https://unsplash.com/license",
  photographer,
  url: `https://unsplash.com/photos/${id}`,
});

const pexels = (photographer, path) => ({
  source: "Pexels",
  license: "Pexels License",
  licenseUrl: "https://www.pexels.com/license/",
  photographer,
  url: `https://www.pexels.com/photo/${path}/`,
});

const commons = (photographer, file, license, licenseUrl) => ({
  source: "Wikimedia Commons",
  license,
  licenseUrl,
  photographer,
  url: `https://commons.wikimedia.org/wiki/File:${file}`,
});

export const images = {
  developerPortrait: {
    src: "/images/developer-portrait.webp",
    width: 1000,
    height: 1250,
    alt: {
      en: "Muhammad Hassan, Full Stack Developer of the Nadeem Marbles website, in a grey suit and sunglasses",
      ur: "ندیم ماربلز ویب سائٹ کے فل اسٹیک ڈیولپر محمد حسن، سرمئی سوٹ اور دھوپ کے چشمے میں",
    },
  },
  ownerPortrait: {
    src: "/images/founder-portrait.webp",
    width: 1145,
    height: 1374,
    alt: {
      en: "Portrait of the founder of Nadeem Marbles in a cream jacket and branded black polo shirt",
      ur: "ندیم ماربلز کے بانی کی تصویر، کریم رنگ کی جیکٹ اور برانڈڈ سیاہ پولو شرٹ میں",
    },
    credit: null,
  },
  tileLaying: {
    src: "/images/stock/tile-installation-adhesive.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Tiler laying floor tiles on a fresh adhesive bed with spacers", ur: "کاریگر تازہ مسالے پر اسپیسرز کے ساتھ فرش کی ٹائلیں بچھا رہا ہے" },
    credit: pexels("Sergei Starostin", "construction-worker-laying-tile-in-renovation-project-29181494"),
  },
  tilingTools: {
    src: "/images/stock/tiling-tools-mallet.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Rubber mallet, level and tiling tools on patterned floor tiles", ur: "ڈیزائن والی فرش ٹائلوں پر ربڑ کا ہتھوڑا، لیول اور ٹائلنگ کے اوزار" },
    credit: pexels("Bimbim Sindu", "tiling-equipment-laid-out-on-a-job-18861859"),
  },
  marbleVeinsDark: {
    src: "/images/stock/black-marble-veins.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Close-up of black marble with fine white veins", ur: "باریک سفید دھاریوں والے سیاہ ماربل کا قریبی منظر" },
    credit: pexels("Karola G", "black-marble-surface-texture-6634140"),
  },
  wetShowerFloor: {
    src: "/images/stock/wet-shower-floor-tiles.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Bare feet on a wet, patterned shower floor", ur: "گیلے، ڈیزائن والے شاور فرش پر ننگے پاؤں" },
    credit: pexels("cottonbro studio", "a-man-in-a-shower-9376098"),
  },
  housePorch: {
    src: "/images/stock/house-porch-terrace.webp",
    width: 1600,
    height: 1068,
    alt: { en: "Covered porch and tiled terrace of a modern house beside a lawn", ur: "جدید گھر کا ڈھکا ہوا پورچ اور لان کے ساتھ ٹائل والا ٹیرس" },
    credit: pexels("Max Vakhtbovych", "porch-of-a-house-with-furniture-7546776"),
  },
  brickMasonry: {
    src: "/images/stock/brick-masonry-wall.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Mason laying a course of bricks on a wall at a construction site", ur: "تعمیراتی سائٹ پر دیوار پر اینٹوں کا ردّا لگاتا ہوا مستری" },
    credit: pexels("Yura Forrat", "brick-workers-at-construction-site-11429199"),
  },
  wallPlastering: {
    src: "/images/stock/wall-plastering-trowel.webp",
    width: 1067,
    height: 1600,
    alt: { en: "Worker applying cement plaster to a block wall with a trowel", ur: "کرنی سے بلاک کی دیوار پر سیمنٹ کا پلستر لگاتا ہوا کاریگر" },
    credit: pexels("Trần Hồng Công", "a-man-working-at-a-construction-site-10383588"),
  },
  marbleStaircase: {
    src: "/images/stock/marble-staircase-grand.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Grand staircase with marble steps and contrasting stone treads", ur: "ماربل کی سیڑھیوں اور مختلف رنگ کے پتھر کے پائیدانوں والا شاندار زینہ" },
    credit: pexels("Quang Nguyen Vinh", "staircase-in-a-luxurious-palace-14012693"),
  },
  whiteTilesGrout: {
    src: "/images/stock/white-tiles-grout-lines.webp",
    width: 1600,
    height: 1067,
    alt: { en: "White rectangular wall tiles with neat grout lines beside a shower", ur: "شاور کے ساتھ صاف گراؤٹ لائنوں والی سفید مستطیل دیواری ٹائلیں" },
    credit: pexels("Karola G", "bathroom-with-white-tiles-4194867"),
  },
  roomSampleBath: {
    src: "/images/stock/sample-bathroom-plain.webp",
    width: 1600,
    height: 1068,
    alt: { en: "Modern bathroom with plain white walls, a bathtub and wooden floor, ready for tiles", ur: "سادہ سفید دیواروں، باتھ ٹب اور لکڑی کے فرش والا جدید باتھ روم، ٹائلوں کے لیے تیار" },
    credit: pexels("Max Vakhtbovych", "modern-bathroom-interior-with-white-walls-and-furniture-7031565"),
  },
  // Illustration: two phone screens (area search and a WhatsApp enquiry) placed on the gold-veined marble photo below.
  phoneMockup: {
    src: "/images/stock/phone-mockup.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Two phones on gold-veined marble: the Nadeem Marbles area search and a WhatsApp enquiry",
      ur: "سنہری دھاریوں والے ماربل پر دو فون: ندیم ماربلز کے علاقے کی تلاش اور واٹس ایپ پر انکوائری",
    },
    credit: unsplash("Martin Leitgeb", "eqOxVR2xMrQ"),
  },
  heroLobby: {
    src: "/images/stock/hero-marble-lobby.webp",
    width: 2400,
    height: 1440,
    alt: {
      en: "Double-height lobby with a white and gold marble reception desk and polished stone floor",
      ur: "دو منزلہ اونچی لابی جس میں سفید اور سنہری ماربل کا استقبالیہ کاؤنٹر اور چمکدار پتھر کا فرش ہے",
    },
    credit: unsplash("Aalo Lens", "Accg0bUgp7k"),
  },
  marbleWhite: {
    src: "/images/stock/marble-white-veined.webp",
    width: 1600,
    height: 2400,
    alt: { en: "Close-up of white marble with soft grey veining", ur: "ہلکی سرمئی دھاریوں والے سفید ماربل کا قریبی منظر" },
    credit: unsplash("Augustine Wong", "li0iC0rjvvg"),
  },
  marbleGrey: {
    src: "/images/stock/marble-grey-veined.webp",
    width: 1600,
    height: 1067,
    alt: { en: "White marble surface with fine grey veins", ur: "باریک سرمئی دھاریوں والی سفید ماربل کی سطح" },
    credit: unsplash("Akbar Nemati", "WQqWJb_9tDc"),
  },
  marbleGold: {
    src: "/images/stock/marble-gold-veined.webp",
    width: 1600,
    height: 1067,
    alt: { en: "White marble with warm brown and gold veining", ur: "گرم بھوری اور سنہری دھاریوں والا سفید ماربل" },
    credit: unsplash("Martin Leitgeb", "eqOxVR2xMrQ"),
  },
  marbleBlack: {
    src: "/images/stock/marble-black-nero.webp",
    width: 1600,
    height: 1199,
    alt: { en: "Black marble with bright white veining", ur: "نمایاں سفید دھاریوں والا سیاہ ماربل" },
    credit: unsplash("Kier in Sight Archives", "HXPUOdHuYoU"),
  },
  stoneGreen: {
    src: "/images/stock/stone-green.webp",
    width: 1600,
    height: 1067,
    alt: { en: "Deep green natural stone with dark veining", ur: "گہری دھاریوں والا گہرا سبز قدرتی پتھر" },
    credit: unsplash("Olga Thelavart", "lIg6fu2yxFk"),
  },
  stoneQuartziteGold: {
    src: "/images/stock/stone-quartzite-gold.webp",
    width: 1600,
    height: 1199,
    alt: { en: "Pale stone with amber and rust coloured veins", ur: "کہربائی اور زنگ آلود رنگ کی دھاریوں والا ہلکا پتھر" },
    credit: unsplash("Kier in Sight Archives", "zxQ6bSkHVC0"),
  },
  tilePattern: {
    src: "/images/stock/tile-geometric-pattern.webp",
    width: 1600,
    height: 2133,
    alt: { en: "Geometric cube-pattern tiles in yellow, green and white", ur: "پیلے، سبز اور سفید رنگ کی جیومیٹرک کیوب ڈیزائن ٹائلز" },
    credit: unsplash("Bernd Dittrich", "_Zz-pcaQ7mM"),
  },
  floorPolishedMarble: {
    src: "/images/stock/floor-polished-marble.webp",
    width: 2000,
    height: 2999,
    alt: { en: "Large-format polished white marble floor tiles with grey veining", ur: "سرمئی دھاریوں والی بڑے سائز کی چمکدار سفید ماربل فرش ٹائلز" },
    credit: unsplash("Tile Merchant Ireland", "5SjqBAXf9_E"),
  },
  kitchenGoldVein: {
    src: "/images/stock/kitchen-gold-vein-island.webp",
    width: 2000,
    height: 1125,
    alt: { en: "Bright kitchen with a gold-veined white marble island and matching splashback", ur: "سنہری دھاریوں والے سفید ماربل آئی لینڈ اور ہم رنگ دیوار والا روشن کچن" },
    credit: unsplash("Smart Renovations", "07b4cw2eOzM"),
  },
  kitchenDarkIsland: {
    src: "/images/stock/kitchen-dark-island.webp",
    width: 2000,
    height: 1231,
    alt: { en: "Kitchen with a long dark stone island, bar stools and light stone floor", ur: "لمبے گہرے پتھر کے آئی لینڈ، اسٹولز اور ہلکے پتھر کے فرش والا کچن" },
    credit: unsplash("Brian Zajac", "lE7pmNZZ3Fw"),
  },
  kitchenWhiteIsland: {
    src: "/images/stock/kitchen-white-island.webp",
    width: 2000,
    height: 1333,
    alt: { en: "Open-plan kitchen with a white veined marble island", ur: "سفید دھاری دار ماربل آئی لینڈ والا کھلا کچن" },
    credit: unsplash("Zac Gudakov", "JyeUdbb9TOg"),
  },
  kitchenWaterfall: {
    src: "/images/stock/kitchen-waterfall-island.webp",
    width: 2000,
    height: 1333,
    alt: { en: "Kitchen island with a waterfall marble edge and bar seating", ur: "آبشار نما ماربل کنارے اور بیٹھنے کی جگہ والا کچن آئی لینڈ" },
    credit: unsplash("Zac Gudakov", "o-uPDNNSsDA"),
  },
  kitchenOpenPlan: {
    src: "/images/stock/kitchen-open-plan.webp",
    width: 2000,
    height: 1333,
    alt: { en: "White kitchen with a large marble island and pendant lights", ur: "بڑے ماربل آئی لینڈ اور لٹکتی روشنیوں والا سفید کچن" },
    credit: unsplash("Zac Gudakov", "9j9b2L0qAYU"),
  },
  bathroomMarbleWalls: {
    src: "/images/stock/bathroom-marble-walls.webp",
    width: 2000,
    height: 2000,
    alt: { en: "Bathroom with full-height gold-veined marble walls and a floating vanity", ur: "پوری اونچائی کی سنہری دھاری دار ماربل دیواروں اور تیرتی وینٹی والا باتھ روم" },
    credit: unsplash("Puscas Adryan", "cctXsbxydg0"),
  },
  bathroomVanity: {
    src: "/images/stock/bathroom-marble-vanity.webp",
    width: 2000,
    height: 2000,
    alt: { en: "Marble vanity top with a round stone basin and fluted tiles", ur: "گول پتھر کے بیسن اور لکیر دار ٹائلز کے ساتھ ماربل وینٹی ٹاپ" },
    credit: unsplash("Ela De Pure", "GqlosWVi5zo"),
  },
  bathroomShower: {
    src: "/images/stock/bathroom-marble-shower.webp",
    width: 2000,
    height: 1334,
    alt: { en: "Walk-in shower with large white marble-look wall panels and a recessed niche", ur: "سفید ماربل جیسے بڑے دیواری پینلز اور طاق والا واک اِن شاور" },
    credit: unsplash("Smart Renovations", "Ies-rhvusTs"),
  },
  bathroomDarkTile: {
    src: "/images/stock/bathroom-dark-tile.webp",
    width: 2000,
    height: 3000,
    alt: { en: "Bathroom with dark large-format wall tiles and a white vanity", ur: "گہرے رنگ کی بڑی دیواری ٹائلز اور سفید وینٹی والا باتھ روم" },
    credit: unsplash("Alex Tyson", "0e3jwsgNA40"),
  },
  staircaseStone: {
    src: "/images/stock/staircase-stone-glass.webp",
    width: 2000,
    height: 3333,
    alt: { en: "Stone staircase with a glass balustrade beside a pale marble wall", ur: "ہلکی ماربل دیوار کے ساتھ شیشے کی ریلنگ والی پتھر کی سیڑھیاں" },
    credit: unsplash("Wesley Shen", "2l2EslhTaOM"),
  },
  staircaseCurved: {
    src: "/images/stock/staircase-curved.webp",
    width: 2000,
    height: 3553,
    alt: { en: "Curved stone staircase with a wrought-iron balustrade", ur: "لوہے کی ریلنگ والی خم دار پتھر کی سیڑھی" },
    credit: unsplash("Amy W.", "dTTjLxK3zD8"),
  },
  lobbyReception: {
    src: "/images/stock/commercial-lobby-reception.webp",
    width: 2000,
    height: 1125,
    alt: { en: "Office lobby with a marble reception desk, wood panelling and polished floor", ur: "ماربل استقبالیہ، لکڑی کی پینلنگ اور چمکدار فرش والی دفتری لابی" },
    credit: unsplash("Aalo Lens", "pt0nGH-NvoA"),
  },
  elevatorLobby: {
    src: "/images/stock/commercial-elevator-lobby.webp",
    width: 2000,
    height: 1500,
    alt: { en: "Elevator lobby with stone-clad walls and a polished light marble floor", ur: "پتھر سے ڈھکی دیواروں اور چمکدار ہلکے ماربل فرش والی لفٹ لابی" },
    credit: unsplash("Aalo Lens", "713E0LsFGz0"),
  },
  officeLobby: {
    src: "/images/stock/commercial-office-lobby.webp",
    width: 2000,
    height: 1125,
    alt: { en: "Office lobby with a dark marble feature wall beside the elevators", ur: "لفٹوں کے ساتھ گہرے ماربل کی نمایاں دیوار والی دفتری لابی" },
    credit: unsplash("Aalo Lens", "b08Pe9MV_eU"),
  },
  receptionStone: {
    src: "/images/stock/commercial-reception-stone.webp",
    width: 2000,
    height: 1125,
    alt: { en: "Reception desk with a back-lit onyx-style stone front", ur: "پیچھے سے روشن اونکس طرز کے پتھر والا استقبالیہ کاؤنٹر" },
    credit: unsplash("Aalo Lens", "tUcVQwXsNck"),
  },
  lobbyWoodStone: {
    src: "/images/stock/commercial-lobby-wood-stone.webp",
    width: 2000,
    height: 1125,
    alt: { en: "Lobby with timber walls, a stone reception counter and a light stone floor", ur: "لکڑی کی دیواروں، پتھر کے کاؤنٹر اور ہلکے پتھر کے فرش والی لابی" },
    credit: unsplash("Aalo Lens", "Ypv0MH4izf8"),
  },
  hospitalityCorridor: {
    src: "/images/stock/hospitality-corridor.webp",
    width: 2000,
    height: 1500,
    alt: { en: "Hotel corridor with travertine-look wall cladding and a polished floor", ur: "ٹراورٹائن جیسی دیواری کلیڈنگ اور چمکدار فرش والی ہوٹل راہداری" },
    credit: unsplash("Aalo Lens", "1PXsFfTbEcI"),
  },
  institutionalArches: {
    src: "/images/stock/institutional-arches.webp",
    width: 2000,
    height: 3000,
    alt: { en: "Pointed stone arches reflected in a polished marble floor", ur: "چمکدار ماربل فرش میں منعکس نوکیلی پتھر کی محرابیں" },
    credit: unsplash("Rafael Peier", "Lym5SOrPoF4"),
  },
  livingRoom: {
    src: "/images/stock/residential-living-room.webp",
    width: 2000,
    height: 1032,
    alt: { en: "Calm residential living room with panelled walls and pale flooring", ur: "پینل والی دیواروں اور ہلکے فرش والا پُرسکون رہائشی کمرہ" },
    credit: unsplash("JALG TV Stand", "jEljLQKeY10"),
  },
  installLargeFormat: {
    src: "/images/stock/install-large-format-tiles.webp",
    width: 1600,
    height: 1200,
    alt: { en: "Two tilers setting large-format floor tiles with lifting equipment", ur: "دو کاریگر لفٹنگ آلات کی مدد سے بڑے سائز کی فرش ٹائلز لگا رہے ہیں" },
    credit: commons(
      "Alexander Eichler",
      "Großformate_-_Verlegung_Donauhalle_Ulm.jpg",
      "CC BY 3.0",
      "https://creativecommons.org/licenses/by/3.0/",
    ),
  },
  installTrowel: {
    src: "/images/stock/install-trowel-floor-tiles.webp",
    width: 1920,
    height: 1920,
    alt: { en: "Hand spreading tile adhesive with a notched trowel", ur: "دندانے دار کرنی سے ٹائل کا مسالہ پھیلاتا ہوا ہاتھ" },
    credit: commons(
      "Francisco Gonzalez",
      "Using_a_trowel_to_lay_floor_tiles.jpg",
      "CC BY 2.0",
      "https://creativecommons.org/licenses/by/2.0/",
    ),
  },

  // Original diagrams drawn for the site (scripts/generate-construction-illustrations.mjs).
  // They are illustrations, not photos of real work, so they carry no third-party credit.
  illoBoundaryWallStyles: {
    src: "/images/illustrations/boundary-wall-styles.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of four boundary wall styles: grooved plaster, exposed brick, low wall with iron grill, and stone cladding with lights",
      ur: "باؤنڈری وال کے چار انداز کی تصویری خاکہ: لائنوں والا پلستر، کھلی اینٹ، لوہے کی گرل والی نیچی دیوار، اور لائٹس کے ساتھ پتھر کی کلیڈنگ",
    },
    credit: null,
  },
  illoBoundaryWallParts: {
    src: "/images/illustrations/boundary-wall-parts.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of the parts of a boundary wall: pillars, wall panel, coping, plinth band and gate opening",
      ur: "باؤنڈری وال کے حصوں کا خاکہ: ستون، دیوار کا پینل، اوپر کی کوپنگ، نیچے کی پٹی اور گیٹ کی جگہ",
    },
    credit: null,
  },
  illoPlasterLayers: {
    src: "/images/illustrations/plaster-layers.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of plaster on a brick wall in section, and level guides on a wall being plastered",
      ur: "اینٹ کی دیوار پر پلستر کی تہوں کا خاکہ، اور پلستر ہوتی دیوار پر لیول کے نشان",
    },
    credit: null,
  },
  illoPlasterCracks: {
    src: "/images/illustrations/plaster-crack-types.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of four wall crack patterns from fine surface cracks to a wide stepped crack in brickwork",
      ur: "دیوار کی چار قسم کی دراڑوں کا خاکہ، باریک سطحی دراڑوں سے اینٹوں میں چوڑی سیڑھی نما دراڑ تک",
    },
    credit: null,
  },
  illoFrontElevation: {
    src: "/images/illustrations/front-elevation-finishes.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of a two-storey house front with stone cladding, a wood-look tile band, grooved plaster, glass railing and stone gate pillars",
      ur: "دو منزلہ گھر کے فرنٹ کا خاکہ: پتھر کی کلیڈنگ، لکڑی نما ٹائل کی پٹی، لائنوں والا پلستر، شیشے کی ریلنگ اور پتھر کے گیٹ ستون",
    },
    credit: null,
  },
  illoBathroomDesigns: {
    src: "/images/illustrations/bathroom-tile-designs.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of four bathroom tile designs: one tile floor to ceiling, a marble-look feature wall, tiles to part height with paint above, and a dark floor with a shower niche",
      ur: "باتھ روم ٹائل کے چار ڈیزائن کا خاکہ: فرش سے چھت تک ایک ٹائل، ماربل نما فیچر وال، آدھی دیوار تک ٹائل اور اوپر رنگ، اور گہرا فرش اور شاور طاق",
    },
    credit: null,
  },
  illoKitchenPlatform: {
    src: "/images/illustrations/kitchen-platform-dimensions.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of a kitchen platform in side section and front view, with numbered height, depth, splashback and wall cabinet positions",
      ur: "کچن پلیٹ فارم کا سائیڈ اور سامنے کا خاکہ، جس میں اونچائی، گہرائی، اسپلیش بیک اور اوپری کیبنٹ کی جگہ نمبروں سے دکھائی گئی ہے",
    },
    credit: null,
  },
  illoChipsFlooring: {
    src: "/images/illustrations/chips-flooring-layers.webp",
    width: 1600,
    height: 900,
    alt: {
      en: "Illustration of chips (terrazzo) flooring: base slab, bed, chips topping and divider strip in section, and a finished floor with strips from above",
      ur: "چپس (ٹیرازو) فرش کا خاکہ: نیچے کا سلیب، بیڈ، چپس کی تہہ اور ڈیوائیڈر پٹی، اور اوپر سے پٹیوں والا تیار فرش",
    },
    credit: null,
  },
};

export function getImage(key) {
  const image = images[key];
  if (!image) throw new Error(`Unknown image key: ${key}`);
  return image;
}
