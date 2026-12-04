// Services offered by Nadeem Marbles.
//
// verified: true  -> confirmed by the business (the hiring poster's "Kam ka kaam"
//                    section, and the owner's confirmation in October 2026 of
//                    cladding, polishing/restoration, staircases and supply).
// verified: false -> an offering the business has NOT confirmed. It renders with
//                    an "ask about availability" note, is excluded from Service
//                    structured data, and is noindexed and left out of the sitemap.

export const services = [
  {
    slug: "tile-installation",
    verified: true,
    icon: "LayoutGrid",
    image: "installLargeFormat",
    title: { en: "Tile Fixing & Installation", ur: "ٹائل فکسنگ اور تنصیب" },
    summary: {
      en: "Floor and wall tiles set level, aligned and finished cleanly, from surface preparation to the final grout line.",
      ur: "فرش اور دیوار کی ٹائلز کی ہموار، سیدھی اور صاف تنصیب، سطح کی تیاری سے لے کر آخری گراؤٹ لائن تک۔",
    },
    body: {
      en: [
        "Good tiling is mostly invisible: straight lines, even joints, no hollow spots and clean edges around every corner, drain and socket. That is the standard we work to.",
        "We check the base surface before anything is fixed, set out the layout so cut tiles fall in sensible places, and fix each tile with the right adhesive bed for its size and location. Grouting and cleaning are treated as part of the job, not an afterthought.",
      ],
      ur: [
        "اچھی ٹائلنگ کی پہچان یہ ہے کہ وہ نظر میں کھٹکتی نہیں: سیدھی لائنیں، برابر جوڑ، کوئی کھوکھلا حصہ نہیں اور ہر کونے، نالی اور ساکٹ کے گرد صاف کنارے۔ ہم اسی معیار پر کام کرتے ہیں۔",
        "کچھ بھی لگانے سے پہلے ہم بنیادی سطح چیک کرتے ہیں، لے آؤٹ اس طرح ترتیب دیتے ہیں کہ کٹی ہوئی ٹائلیں مناسب جگہ پر آئیں، اور ہر ٹائل کو اس کے سائز اور جگہ کے مطابق درست مسالے کے ساتھ لگاتے ہیں۔ گراؤٹنگ اور صفائی کام کا حصہ ہیں، بعد کی سوچ نہیں۔",
      ],
    },
    includes: {
      en: [
        "Inspection of the base surface and levels",
        "Layout set-out before fixing begins",
        "Floor and wall tile fixing",
        "Cutting around corners, drains and fittings",
        "Grouting, edge finishing and clean-up",
      ],
      ur: [
        "بنیادی سطح اور لیول کا معائنہ",
        "فکسنگ سے پہلے لے آؤٹ کی ترتیب",
        "فرش اور دیوار کی ٹائلوں کی فکسنگ",
        "کونوں، نالیوں اور فٹنگز کے گرد کٹنگ",
        "گراؤٹنگ، کناروں کی فنشنگ اور صفائی",
      ],
    },
  },
  {
    slug: "marble-installation",
    verified: true,
    icon: "Gem",
    image: "floorPolishedMarble",
    title: { en: "Marble Fixing & Installation", ur: "ماربل فکسنگ اور تنصیب" },
    summary: {
      en: "Marble fixed on floors, walls, stairs and sills, with each piece matched for tone and vein, set flat and finished with tight, even joints.",
      ur: "فرش، دیواروں، سیڑھیوں اور سِل پر ماربل کی فکسنگ، ہر ٹکڑا رنگ اور دھاریوں کے لحاظ سے ملا کر، ہموار لگا کر اور تنگ، یکساں جوڑوں کے ساتھ۔",
    },
    body: {
      en: [
        "Marble is a natural material, so no two pieces are the same. Fixing it well means looking at each piece before it goes down: matching tone and veining across the room, placing stronger patterns where they will be appreciated, and keeping joints tight and consistent.",
        "We take care with handling and setting so edges are not chipped and surfaces stay flat, then finish the joints and clean the stone so it is ready to use.",
      ],
      ur: [
        "ماربل ایک قدرتی پتھر ہے، اس لیے کوئی دو ٹکڑے ایک جیسے نہیں ہوتے۔ اسے اچھی طرح لگانے کا مطلب ہے کہ ہر ٹکڑے کو لگانے سے پہلے دیکھا جائے: پورے کمرے میں رنگ اور دھاریوں کو ملانا، نمایاں ڈیزائن کو ایسی جگہ رکھنا جہاں وہ نظر آئے، اور جوڑوں کو تنگ اور یکساں رکھنا۔",
        "ہم اٹھانے اور لگانے میں احتیاط کرتے ہیں تاکہ کنارے نہ ٹوٹیں اور سطح ہموار رہے، پھر جوڑوں کی فنشنگ اور پتھر کی صفائی کر کے اسے استعمال کے لیے تیار کرتے ہیں۔",
      ],
    },
    includes: {
      en: [
        "Dry-laying and matching pieces for tone and veining",
        "Floor and wall marble fixing",
        "Consistent, tight joints",
        "Edge and corner detailing",
        "Final finishing and clean-up",
      ],
      ur: [
        "رنگ اور دھاریوں کے لیے ٹکڑوں کو پہلے بچھا کر ملانا",
        "فرش اور دیوار پر ماربل کی فکسنگ",
        "یکساں اور تنگ جوڑ",
        "کناروں اور کونوں کی تفصیلی فنشنگ",
        "آخری فنشنگ اور صفائی",
      ],
    },
  },
  {
    slug: "2d-3d-surface-modelling",
    verified: true,
    icon: "Box",
    image: "marbleGrey",
    title: { en: "2D/3D Modelling & Site Measurement", ur: "2D/3D ماڈلنگ اور سائٹ کی پیمائش" },
    summary: {
      en: "We measure your site and draw the floors and walls in 2D and 3D, so you can check the layout, the cuts and the quantities before any material is bought.",
      ur: "ہم آپ کی سائٹ کی پیمائش کر کے فرش اور دیواروں کو 2D اور 3D میں بناتے ہیں، تاکہ مٹیریل خریدنے سے پہلے آپ لے آؤٹ، کٹنگ اور مقدار دیکھ سکیں۔",
    },
    relatedPosts: ["calculate-tiles-and-marble-quantity", "tile-layout-patterns", "floor-tile-sizes-guide"],
    body: {
      en: [
        "Before a single tile is cut, it helps to see the finished surface. We measure the actual site, then model the floors and walls in 2D and 3D so you can review the layout, the pattern and where cuts will fall.",
        "A measured model also makes material quantities clearer and reduces surprises on site, because problems such as out-of-square rooms or awkward openings are spotted early.",
      ],
      ur: [
        "کوئی بھی ٹائل کاٹنے سے پہلے مکمل سطح کو دیکھ لینا فائدہ مند ہوتا ہے۔ ہم اصل سائٹ کی پیمائش کرتے ہیں، پھر فرش اور دیواروں کا 2D اور 3D ماڈل بناتے ہیں تاکہ آپ لے آؤٹ، ڈیزائن اور کٹنگ کی جگہیں پہلے سے دیکھ سکیں۔",
        "پیمائش پر مبنی ماڈل سے مٹیریل کی مقدار بھی واضح ہو جاتی ہے اور سائٹ پر غیر متوقع مسائل کم ہوتے ہیں، کیونکہ ٹیڑھے کمرے یا مشکل کھڑکی دروازے جیسے مسائل پہلے ہی سامنے آ جاتے ہیں۔",
      ],
    },
    includes: {
      en: [
        "On-site measurement of floors and walls",
        "2D layout drawings of tile and marble areas",
        "3D views of the planned finish",
        "Visual check of cut positions and pattern alignment",
      ],
      ur: [
        "فرش اور دیواروں کی سائٹ پر پیمائش",
        "ٹائل اور ماربل والے حصوں کے 2D لے آؤٹ ڈرائنگز",
        "منصوبہ بند فنش کے 3D مناظر",
        "کٹنگ کی جگہوں اور ڈیزائن کی سیدھ کی بصری جانچ",
      ],
    },
  },
  {
    slug: "surface-design",
    verified: true,
    icon: "PenTool",
    image: "kitchenGoldVein",
    title: { en: "Surface Design Consultation", ur: "سطح کے ڈیزائن کی مشاورت" },
    summary: {
      en: "Help deciding which tiles and marble to use, and where: materials, sizes and finishes matched to how the room is used, cleaned and lit.",
      ur: "یہ طے کرنے میں مدد کہ کون سی ٹائلیں اور ماربل کہاں لگیں: مٹیریل، سائز اور فنش، کمرے کے استعمال، صفائی اور روشنی کے مطابق۔",
    },
    relatedPosts: ["choose-marble-for-your-home", "marble-vs-porcelain-tiles", "select-tiles-for-kitchens-and-bathrooms"],
    body: {
      en: [
        "Design starts with your needs: who uses the room, how much wear it gets, how it is cleaned and the feeling you want it to have. From there we suggest tile and marble combinations, formats and finishes that suit the space.",
        "We aim for designs that look current without chasing short-lived trends, so the surface still feels right years from now.",
      ],
      ur: [
        "ڈیزائن آپ کی ضرورت سے شروع ہوتا ہے: کمرہ کون استعمال کرتا ہے، اس پر کتنا بوجھ پڑتا ہے، صفائی کیسے ہوتی ہے اور آپ اس میں کیسا ماحول چاہتے ہیں۔ اسی بنیاد پر ہم جگہ کے مطابق ٹائل اور ماربل کے امتزاج، سائز اور فنش تجویز کرتے ہیں۔",
        "ہماری کوشش ہوتی ہے کہ ڈیزائن جدید ہو مگر وقتی فیشن کے پیچھے نہ بھاگے، تاکہ برسوں بعد بھی سطح اچھی لگے۔",
      ],
    },
    includes: {
      en: [
        "Discussion of use, maintenance and style",
        "Tile and marble combination ideas",
        "Advice on tile formats and surface finishes",
        "Design options aligned with your budget",
      ],
      ur: [
        "استعمال، دیکھ بھال اور انداز پر گفتگو",
        "ٹائل اور ماربل کے امتزاج کی تجاویز",
        "ٹائل کے سائز اور سطح کی فنشنگ پر مشورہ",
        "آپ کے بجٹ کے مطابق ڈیزائن کے انتخاب",
      ],
    },
  },
  {
    slug: "pattern-and-layout-planning",
    verified: true,
    icon: "Grid3x3",
    image: "tilePattern",
    title: { en: "Pattern & Layout Planning", ur: "ڈیزائن پیٹرن اور لے آؤٹ کی منصوبہ بندی" },
    summary: {
      en: "Herringbone, borders, medallions and other patterns set out from the room's centre lines, so cuts are balanced and nothing ends in a thin sliver.",
      ur: "ہیرنگ بون، بارڈر، میڈلین اور دیگر پیٹرن کمرے کی مرکزی لائنوں سے ترتیب دیے جاتے ہیں، تاکہ کٹنگ متوازن رہے اور کوئی ٹائل باریک پٹی پر ختم نہ ہو۔",
    },
    relatedPosts: ["tile-layout-patterns", "floor-tile-sizes-guide", "select-tiles-for-kitchens-and-bathrooms"],
    body: {
      en: [
        "Herringbone, chevron, borders, medallions and mixed-size layouts all depend on where they start. Started from the wrong wall, a herringbone drifts off line across the room and a medallion ends up off-centre.",
        "We find the room's real centre lines and the spot people see first, usually the entrance, then plan where the pattern starts, how it meets doors and walls, and how cut pieces are balanced on each side.",
      ],
      ur: [
        "ہیرنگ بون، شیورون، بارڈر، میڈلین اور مختلف سائز کے لے آؤٹ کا دارومدار اس پر ہے کہ وہ کہاں سے شروع ہوں۔ غلط دیوار سے شروع کیا جائے تو ہیرنگ بون کمرے میں ٹیڑھا ہوتا جاتا ہے اور میڈلین مرکز سے ہٹ جاتا ہے۔",
        "ہم کمرے کی اصل مرکزی لائنیں اور وہ جگہ دیکھتے ہیں جس پر سب سے پہلے نظر پڑتی ہے، عموماً داخلی دروازہ، پھر طے کرتے ہیں کہ پیٹرن کہاں سے شروع ہو، دروازوں اور دیواروں سے کیسے ملے اور ہر طرف کٹی ٹائلوں کا توازن کیسے رہے۔",
      ],
    },
    includes: {
      en: [
        "Pattern selection and set-out",
        "Centre lines, borders and focal points",
        "Balanced cuts at walls and thresholds",
        "Transitions between rooms and materials",
      ],
      ur: [
        "پیٹرن کا انتخاب اور ترتیب",
        "مرکزی لائنیں، بارڈر اور نمایاں حصے",
        "دیواروں اور دہلیز پر متوازن کٹنگ",
        "کمروں اور مختلف مٹیریل کے درمیان ملاپ",
      ],
    },
  },
  {
    // Bathroom and kitchen work is tile and marble fixing (confirmed), applied
    // to the two rooms people most often renovate.
    slug: "bathroom-tile-and-marble-installation",
    verified: true,
    icon: "Droplets",
    image: "bathroomShower",
    title: { en: "Bathroom Tile & Marble Installation", ur: "باتھ روم ٹائل اور ماربل کی تنصیب" },
    summary: {
      en: "Bathroom floors, walls and showers tiled with slip-aware finishes, proper falls to the drain and neat cuts around every fitting.",
      ur: "باتھ روم کے فرش، دیواریں اور شاور، پھسلن سے محفوظ فنش، نالی کی طرف درست ڈھلوان اور ہر فٹنگ کے گرد صاف کٹنگ کے ساتھ۔",
    },
    body: {
      en: [
        "A bathroom is the hardest-working room to tile. Water, steam and cleaning products test every joint, and the room is full of awkward details: drains, the WC, the basin, taps, niches and the shower screen. Most of what goes wrong in a bathroom comes from these details being worked out on the day instead of in advance.",
        "We measure the room, plan where every joint and cut will fall, and agree the floor and wall layout with you in 2D/3D before fixing begins. Floors are set with a fall towards the drain, wall joints are lined up with the floor where the design calls for it, and every edge is finished cleanly so the room is easy to keep clean.",
      ],
      ur: [
        "باتھ روم ٹائل لگانے کے لیے سب سے مشکل کمرہ ہے۔ پانی، بھاپ اور صفائی کی اشیا ہر جوڑ کو آزماتی ہیں، اور کمرہ مشکل تفصیلات سے بھرا ہوتا ہے: نالیاں، ڈبلیو سی، بیسن، نلکے، طاق اور شاور اسکرین۔ باتھ روم میں زیادہ تر خرابیاں اس وجہ سے ہوتی ہیں کہ یہ تفصیلات پہلے سے طے کرنے کے بجائے کام کے دن طے کی جاتی ہیں۔",
        "ہم کمرے کی پیمائش کرتے ہیں، طے کرتے ہیں کہ ہر جوڑ اور کٹنگ کہاں آئے گی، اور فکسنگ شروع ہونے سے پہلے فرش اور دیوار کا لے آؤٹ 2D/3D میں آپ کے ساتھ طے کرتے ہیں۔ فرش نالی کی طرف ڈھلوان کے ساتھ لگایا جاتا ہے، ڈیزائن کے مطابق دیوار کے جوڑ فرش سے ملائے جاتے ہیں، اور ہر کنارہ صاف فنش کیا جاتا ہے تاکہ کمرہ آسانی سے صاف رہے۔",
      ],
    },
    includes: {
      en: [
        "Measurement and 2D/3D layout of floor and walls",
        "Floor tiling with a fall towards the drain",
        "Wall tiling, including shower areas and niches",
        "Marble or marble-look feature walls and vanity surrounds",
        "Cutting around the WC, basin, drains and fittings",
        "Grouting, edge trims and final clean",
      ],
      ur: [
        "فرش اور دیواروں کی پیمائش اور 2D/3D لے آؤٹ",
        "نالی کی طرف ڈھلوان کے ساتھ فرش کی ٹائلنگ",
        "دیواروں کی ٹائلنگ، بشمول شاور ایریا اور طاق",
        "ماربل یا ماربل نما نمایاں دیواریں اور وینٹی کے اطراف",
        "ڈبلیو سی، بیسن، نالیوں اور فٹنگز کے گرد کٹنگ",
        "گراؤٹنگ، کناروں کی ٹرم اور آخری صفائی",
      ],
    },
  },
  {
    slug: "kitchen-tile-and-marble-installation",
    verified: true,
    icon: "ChefHat",
    image: "kitchenGoldVein",
    title: { en: "Kitchen Tile & Marble Installation", ur: "کچن ٹائل اور ماربل کی تنصیب" },
    summary: {
      en: "Kitchen splashbacks, walls and floors tiled to line up with your cabinets, with easy-clean surfaces and tidy cuts around sockets and windows.",
      ur: "کچن کی دیوار (اسپلیش بیک)، دیواریں اور فرش، آپ کی کیبنٹس کی سیدھ میں، آسانی سے صاف ہونے والی سطحوں اور ساکٹس و کھڑکیوں کے گرد صاف کٹنگ کے ساتھ۔",
    },
    body: {
      en: [
        "In a kitchen the tiles sit right next to cabinets, worktops, sockets and windows, so small mistakes are easy to see. A splashback that ends with a thin sliver under the wall cabinets, or a floor tile line that runs crooked along the island, spoils an otherwise expensive kitchen.",
        "We plan the splashback and floor around the cabinet layout, choose surfaces that cope with grease, heat and frequent cleaning, and fix them so lines are straight and cuts are balanced. Marble can be used where it will be appreciated, such as a feature splashback, with honest advice about how it behaves in a busy kitchen.",
      ],
      ur: [
        "کچن میں ٹائلیں کیبنٹس، ورک ٹاپ، ساکٹس اور کھڑکیوں کے بالکل ساتھ لگتی ہیں، اس لیے چھوٹی غلطیاں بھی آسانی سے نظر آتی ہیں۔ اوپری کیبنٹس کے نیچے باریک پٹی پر ختم ہونے والا اسپلیش بیک، یا آئی لینڈ کے ساتھ ٹیڑھی چلتی فرش کی لائن ایک مہنگے کچن کو خراب کر دیتی ہے۔",
        "ہم اسپلیش بیک اور فرش کی منصوبہ بندی کیبنٹس کے لے آؤٹ کے مطابق کرتے ہیں، چکنائی، حرارت اور بار بار صفائی برداشت کرنے والی سطحیں منتخب کرتے ہیں، اور انہیں اس طرح لگاتے ہیں کہ لائنیں سیدھی اور کٹنگ متوازن ہو۔ ماربل ان جگہوں پر استعمال کیا جا سکتا ہے جہاں وہ نمایاں ہو، جیسے نمایاں اسپلیش بیک، اور اس بارے میں دیانتدار مشورہ دیا جاتا ہے کہ مصروف کچن میں یہ کیسا رہتا ہے۔",
      ],
    },
    includes: {
      en: [
        "Splashback layout planned around cabinets and sockets",
        "Wall and splashback tiling",
        "Kitchen floor tiling, including around islands",
        "Marble feature splashbacks",
        "Edge trims and clean finishes at worktops",
        "Grouting suited to grease and frequent cleaning",
      ],
      ur: [
        "کیبنٹس اور ساکٹس کے مطابق اسپلیش بیک کا لے آؤٹ",
        "دیوار اور اسپلیش بیک کی ٹائلنگ",
        "کچن کے فرش کی ٹائلنگ، بشمول آئی لینڈ کے اطراف",
        "ماربل کے نمایاں اسپلیش بیک",
        "ورک ٹاپ کے پاس کناروں کی ٹرم اور صاف فنش",
        "چکنائی اور بار بار صفائی کے مطابق گراؤٹنگ",
      ],
    },
  },
  {
    // Marble flooring is marble fixing (confirmed by the business) on floors.
    slug: "marble-flooring",
    verified: true,
    icon: "Square",
    image: "elevatorLobby",
    title: { en: "Marble Flooring Installation", ur: "ماربل فلورنگ کی تنصیب" },
    summary: {
      en: "Marble floors laid flat and level, with the finish, layout and vein direction planned for how each room is used.",
      ur: "ہموار اور لیول ماربل فرش، جن کا فنش، لے آؤٹ اور دھاریوں کی سمت ہر کمرے کے استعمال کے مطابق طے کی جاتی ہے۔",
    },
    body: {
      en: [
        "A marble floor sets the tone for a whole space. The right choice depends on footfall, whether the area gets wet, and how much natural variation you are comfortable with.",
        "Flooring work covers selecting a suitable finish (polished, honed or textured), planning the layout and fixing the floor flat and level.",
      ],
      ur: [
        "ماربل کا فرش پوری جگہ کا تاثر طے کرتا ہے۔ درست انتخاب کا انحصار آمد و رفت، اس بات پر کہ جگہ گیلی ہوتی ہے یا نہیں، اور قدرتی رنگ و دھاریوں کے فرق کو آپ کتنا پسند کرتے ہیں، پر ہوتا ہے۔",
        "فلورنگ کے کام میں مناسب فنش (پالش، ہونڈ یا کھردرا) کا انتخاب، لے آؤٹ کی منصوبہ بندی اور فرش کو ہموار اور لیول لگانا شامل ہے۔",
      ],
    },
    includes: {
      en: ["Finish selection for each area", "Layout and vein planning", "Level floor fixing", "Thresholds and skirting details"],
      ur: ["ہر جگہ کے لیے فنش کا انتخاب", "لے آؤٹ اور دھاریوں کی منصوبہ بندی", "ہموار فرش کی فکسنگ", "دہلیز اور اسکرٹنگ کی تفصیلات"],
    },
  },
  {
    slug: "wall-cladding-and-feature-walls",
    verified: true,
    icon: "PanelsTopLeft",
    image: "bathroomMarbleWalls",
    title: { en: "Wall Cladding & Feature Walls", ur: "دیواری کلیڈنگ اور نمایاں دیواریں" },
    summary: {
      en: "Marble and tile cladding for feature walls, TV walls, receptions and bathrooms, with veining matched across panels and clean, finished edges.",
      ur: "نمایاں دیواروں، ٹی وی وال، استقبالیہ اور باتھ روم کے لیے ماربل اور ٹائل کلیڈنگ، احتیاط سے ملائی گئی دھاریوں اور کناروں کے ساتھ۔",
    },
    body: {
      en: [
        "A stone feature wall works best when the veining is laid out deliberately, often as mirrored (book-matched) pairs, and when edges, sockets and lighting are planned before fixing.",
        "Wall cladding needs a sound backing and suitable fixing method for the weight and size of the panels.",
      ],
      ur: [
        "پتھر کی نمایاں دیوار اس وقت سب سے اچھی لگتی ہے جب دھاریوں کو سوچ سمجھ کر ترتیب دیا جائے، اکثر آئینے کی طرح ملتے جوڑوں (بُک میچ) میں، اور کنارے، ساکٹ اور روشنی فکسنگ سے پہلے طے کر لیے جائیں۔",
        "دیواری کلیڈنگ کے لیے مضبوط بنیاد اور پینلز کے وزن و سائز کے مطابق مناسب فکسنگ طریقہ ضروری ہے۔",
      ],
    },
    includes: {
      en: ["Feature and TV wall layouts", "Vein matching across panels", "Edge, corner and opening details", "Coordination with lighting and sockets"],
      ur: ["نمایاں اور ٹی وی دیوار کے لے آؤٹ", "پینلز میں دھاریوں کا ملاپ", "کناروں، کونوں اور کھلی جگہوں کی تفصیل", "روشنی اور ساکٹس کے ساتھ ہم آہنگی"],
    },
  },
  {
    slug: "marble-polishing-and-restoration",
    verified: true,
    icon: "Sparkles",
    image: "marbleWhite",
    title: { en: "Marble Polishing & Restoration", ur: "ماربل پالشنگ اور بحالی" },
    summary: {
      en: "Machine grinding, honing, crystallisation and sealing to bring dull, scratched or uneven marble floors back to a clean, even finish.",
      ur: "مشین گرائنڈنگ، ہوننگ، کرسٹلائزیشن اور سیلنگ کے ذریعے مدھم، خراش زدہ یا ناہموار ماربل فرش کو دوبارہ صاف اور یکساں فنش دینا۔",
    },
    body: {
      en: [
        "Marble loses its shine slowly. Grit carried in on shoes acts like sandpaper in the walking routes, lemon, vinegar and many household cleaners etch dull marks into the surface, and over the years some tiles settle so their edges no longer sit level with the next one. Replacing the floor is rarely necessary. In most cases the existing marble can be brought back by working the surface itself.",
        "Restoration is done in stages, and not every floor needs all of them. We look at the floor first, then agree which stages it needs, depending on the floor's condition, the type of marble and whether you want a high gloss or a softer honed finish.",
      ],
      ur: [
        "ماربل کی چمک آہستہ آہستہ کم ہوتی ہے۔ جوتوں کے ساتھ آنے والی مٹی چلنے کے راستوں میں ریگ مال کی طرح کام کرتی ہے، لیموں، سرکہ اور گھریلو صفائی کی کئی اشیا سطح پر مدھم نشان چھوڑ دیتی ہیں، اور برسوں میں کچھ ٹائلیں بیٹھ جاتی ہیں جس سے ان کے کنارے ساتھ والی ٹائل کے برابر نہیں رہتے۔ فرش بدلنے کی ضرورت کم ہی پڑتی ہے۔ زیادہ تر صورتوں میں موجودہ ماربل کی سطح پر کام کر کے اسے بحال کیا جا سکتا ہے۔",
        "بحالی مرحلہ وار ہوتی ہے، اور ہر فرش کو تمام مراحل کی ضرورت نہیں ہوتی۔ ہم پہلے فرش دیکھتے ہیں، پھر فرش کی حالت، ماربل کی قسم اور اس بات کے مطابق کہ آپ تیز چمک چاہتے ہیں یا ہلکا ہونڈ فنش، مراحل طے کرتے ہیں۔",
      ],
    },
    includes: {
      en: ["Inspection of the floor's condition", "Machine grinding to level uneven joints and remove deep scratches", "Honing to an even, smooth surface", "Crystallisation to raise the gloss", "Sealing and care advice"],
      ur: ["فرش کی حالت کا معائنہ", "ناہموار جوڑ برابر کرنے اور گہری خراشیں ہٹانے کے لیے مشین گرائنڈنگ", "یکساں اور ہموار سطح کے لیے ہوننگ", "چمک بڑھانے کے لیے کرسٹلائزیشن", "سیلنگ اور دیکھ بھال کا مشورہ"],
    },
  },
  {
    slug: "staircases-and-custom-marble-work",
    verified: true,
    icon: "Footprints",
    image: "staircaseStone",
    title: { en: "Staircases & Custom Marble Work", ur: "سیڑھیاں اور خصوصی ماربل کام" },
    summary: {
      en: "Marble stair treads and risers, vanity tops, sills and other made-to-measure stone details.",
      ur: "ماربل کی سیڑھیوں کے پائیدان اور رائزر، وینٹی ٹاپ، سِل اور دیگر ناپ کے مطابق پتھر کا کام۔",
    },
    body: {
      en: [
        "Staircases and custom pieces demand the most precise measuring: every tread must sit level, nosings must be consistent and joints must line up from top to bottom.",
        "Custom work such as vanity tops, window sills and thresholds is measured on site so each piece fits the space it was made for.",
      ],
      ur: [
        "سیڑھیاں اور خصوصی ٹکڑے سب سے زیادہ درست پیمائش مانگتے ہیں: ہر پائیدان لیول ہو، کنارے یکساں ہوں اور اوپر سے نیچے تک جوڑ سیدھ میں ہوں۔",
        "وینٹی ٹاپ، کھڑکی کی سِل اور دہلیز جیسا خصوصی کام سائٹ پر ناپا جاتا ہے تاکہ ہر ٹکڑا اپنی جگہ پر پورا آئے۔",
      ],
    },
    includes: {
      en: ["Stair treads, risers and landings", "Nosing and edge profiles", "Vanity tops, sills and thresholds", "Made-to-measure pieces"],
      ur: ["سیڑھی کے پائیدان، رائزر اور لینڈنگ", "کناروں کی پروفائل", "وینٹی ٹاپ، سِل اور دہلیز", "ناپ کے مطابق تیار ٹکڑے"],
    },
  },
  {
    slug: "tile-and-marble-supply",
    verified: true,
    icon: "Package",
    image: "marbleGold",
    title: { en: "Tile & Marble Supply", ur: "ٹائل اور ماربل کی فراہمی" },
    summary: {
      en: "Help sourcing suitable tiles and marble for your project, alongside installation.",
      ur: "تنصیب کے ساتھ ساتھ آپ کے منصوبے کے لیے مناسب ٹائلز اور ماربل حاصل کرنے میں مدد۔",
    },
    body: {
      en: [
        "Choosing material and fixing it are closely linked: the tile size, thickness and finish all affect how it should be installed.",
        "Ask us whether we can source materials for your project or advise on materials you are buying yourself.",
      ],
      ur: [
        "مٹیریل کا انتخاب اور اس کی فکسنگ آپس میں جڑے ہوئے ہیں: ٹائل کا سائز، موٹائی اور فنش سب اس بات پر اثر ڈالتے ہیں کہ اسے کیسے لگایا جائے۔",
        "ہم سے پوچھیں کہ کیا ہم آپ کے منصوبے کے لیے مٹیریل فراہم کر سکتے ہیں یا آپ کے خود خریدے گئے مٹیریل پر مشورہ دے سکتے ہیں۔",
      ],
    },
    includes: {
      en: ["Material suggestions for each area", "Quantity estimates from measurements", "Advice on materials you source yourself"],
      ur: ["ہر جگہ کے لیے مٹیریل کی تجاویز", "پیمائش سے مقدار کا اندازہ", "خود خریدے گئے مٹیریل پر مشورہ"],
    },
  },

  // Construction and finishing scope confirmed by the owner in November 2026:
  // brick masonry (chonai), wall plastering, tiles, marble and complete house
  // finishing. No other construction trades are claimed.
  {
    slug: "brick-masonry",
    verified: true,
    icon: "BrickWall",
    image: "brickMasonry",
    title: { en: "Brick Masonry (Chonai)", ur: "اینٹوں کی چنائی" },
    summary: {
      en: "Brick walls and boundary walls for houses in Karachi, built to the plan, straight, level and ready for plaster.",
      ur: "کراچی میں گھروں کی اینٹوں کی دیواریں اور باؤنڈری وال، نقشے کے مطابق، سیدھی، ہموار اور پلستر کے لیے تیار۔",
    },
    body: {
      en: [
        "Brick masonry, or chonai, is the work of building walls from bricks bonded with mortar. It decides where every room, door and window sits, and how straight the walls are before any plaster, tile or marble goes on.",
        "A wall that leans or bows costs more later: plaster has to be built up thicker to hide it, and tiles and marble show every error along the edges. Good chonai keeps each course level, the joints even and the corners square, so the finishing trades have a true base to work from.",
        "We build the inside and outside walls of a house, and boundary walls around the plot. A boundary wall faces sun and rain on both sides, so it needs the same care with line, level and joints as the walls of the house.",
      ],
      ur: [
        "اینٹوں کی چنائی کا مطلب ہے مسالے کی مدد سے اینٹیں جوڑ کر دیواریں کھڑی کرنا۔ اسی سے طے ہوتا ہے کہ ہر کمرہ، دروازہ اور کھڑکی کہاں ہوگی، اور پلستر، ٹائل یا ماربل سے پہلے دیواریں کتنی سیدھی ہیں۔",
        "ٹیڑھی یا ابھری ہوئی دیوار بعد میں مہنگی پڑتی ہے: اسے چھپانے کے لیے پلستر موٹا کرنا پڑتا ہے، اور ٹائل و ماربل کے کناروں پر ہر غلطی نظر آتی ہے۔ اچھی چنائی میں ہر ردّا ہموار، جوڑ برابر اور کونے سیدھے رہتے ہیں، تاکہ آگے کا کام درست بنیاد پر ہو۔",
        "ہم گھر کی اندرونی اور بیرونی دیواریں، اور پلاٹ کے گرد باؤنڈری وال بناتے ہیں۔ باؤنڈری وال دونوں طرف سے دھوپ اور بارش جھیلتی ہے، اس لیے اس میں بھی گھر کی دیواروں جیسی سیدھ، لیول اور جوڑوں کی احتیاط چاہیے۔",
      ],
    },
    includes: {
      en: [
        "Marking out walls to the agreed plan",
        "Internal and external house walls",
        "Boundary wall construction around the plot",
        "Laying bricks in mortar, course by course",
        "Keeping courses level and walls plumb",
        "Leaving door and window openings as per the plan",
        "Handing over walls ready for plaster",
      ],
      ur: [
        "طے شدہ نقشے کے مطابق دیواروں کی نشان دہی",
        "گھر کی اندرونی اور بیرونی دیواریں",
        "پلاٹ کے گرد باؤنڈری وال کی تعمیر",
        "مسالے میں ردّا بہ ردّا اینٹوں کی چنائی",
        "ردّوں کو ہموار اور دیواروں کو سیدھا (پلمب) رکھنا",
        "نقشے کے مطابق دروازوں اور کھڑکیوں کی جگہ چھوڑنا",
        "پلستر کے لیے تیار دیواریں",
      ],
    },
  },
  {
    slug: "wall-plastering",
    verified: true,
    icon: "PaintRoller",
    image: "wallPlastering",
    title: { en: "Wall & Ceiling Plastering", ur: "دیوار اور چھت کا پلستر" },
    summary: {
      en: "Cement plaster for interior and exterior walls and ceilings, finished flat and true for paint, tiles or marble.",
      ur: "اندرونی اور بیرونی دیواروں اور چھت پر سیمنٹ کا پلستر، ہموار اور سیدھا، رنگ، ٹائل یا ماربل کے لیے تیار۔",
    },
    body: {
      en: [
        "Plaster is the layer that turns a rough brick wall into a smooth, even surface. It protects the masonry and gives paint, tiles and marble a flat base to sit on.",
        "Most plaster problems, such as hollow patches, cracks and wavy walls, start with poor preparation or rushed work rather than the material itself. Wetting and cleaning the wall, setting level guides and finishing each section evenly matter as much as the mix.",
        "We plaster interior walls, exterior walls and ceilings. Exterior plaster has to cope with sun, rain and Karachi's salty air, and ceiling plaster is applied overhead, so each gets its own preparation and finish.",
      ],
      ur: [
        "پلستر وہ تہہ ہے جو کھردری اینٹوں کی دیوار کو ہموار اور برابر سطح بنا دیتی ہے۔ یہ چنائی کی حفاظت کرتا ہے اور رنگ، ٹائل اور ماربل کو سیدھی بنیاد دیتا ہے۔",
        "پلستر کے زیادہ تر مسائل، جیسے کھوکھلے حصے، دراڑیں اور لہردار دیواریں، مٹیریل سے زیادہ کمزور تیاری یا جلد بازی سے پیدا ہوتے ہیں۔ دیوار کو صاف اور گیلا کرنا، لیول کے نشان لگانا اور ہر حصے کو برابر فنش کرنا اتنا ہی اہم ہے جتنا مسالہ۔",
        "ہم اندرونی دیواروں، بیرونی دیواروں اور چھت کا پلستر کرتے ہیں۔ بیرونی پلستر کو دھوپ، بارش اور کراچی کی نمکین ہوا کا سامنا ہوتا ہے، اور چھت کا پلستر سر کے اوپر لگتا ہے، اس لیے ہر ایک کی تیاری اور فنش الگ ہوتی ہے۔",
      ],
    },
    includes: {
      en: [
        "Cleaning and wetting the wall before plaster",
        "Setting level guides so the wall finishes flat",
        "Interior wall plaster",
        "Exterior wall plaster",
        "Ceiling plaster",
        "Finishing corners, edges and openings neatly",
        "Plastered walls ready for paint, tiles or marble",
      ],
      ur: [
        "پلستر سے پہلے دیوار کی صفائی اور اسے گیلا کرنا",
        "لیول کے نشان لگانا تاکہ دیوار سیدھی بنے",
        "اندرونی دیواروں کا پلستر",
        "بیرونی دیواروں کا پلستر",
        "چھت کا پلستر",
        "کونوں، کناروں اور کھلی جگہوں کی صاف فنشنگ",
        "رنگ، ٹائل یا ماربل کے لیے تیار پلستر شدہ دیواریں",
      ],
    },
  },
  {
    slug: "house-construction-and-finishing",
    verified: true,
    icon: "Home",
    image: "housePorch",
    title: { en: "House Construction & Finishing", ur: "گھر کی تعمیر اور فنشنگ" },
    summary: {
      en: "One team for the main building and finishing stages of a house in Karachi: brick masonry, plaster, tiles and marble.",
      ur: "کراچی میں گھر کے بنیادی تعمیری اور فنشنگ مراحل کے لیے ایک ٹیم: اینٹوں کی چنائی، پلستر، ٹائلز اور ماربل۔",
    },
    body: {
      en: [
        "Building a house involves several trades, and problems usually appear where one hands over to the next: a wall that is not straight makes plaster thick, uneven plaster makes tiles hard to set, and a poor floor base shows through marble.",
        "Nadeem Marbles covers brick masonry (chonai), wall plastering, tile installation and marble installation, so these stages are planned together and each one leaves a proper base for the next. Other work, such as structural design, electrical and plumbing, is not part of this service.",
      ],
      ur: [
        "گھر بنانے میں کئی کاریگر شامل ہوتے ہیں، اور مسائل عموماً وہاں آتے ہیں جہاں ایک کا کام ختم ہو کر دوسرے کا شروع ہوتا ہے: ٹیڑھی دیوار پر پلستر موٹا ہوتا ہے، ناہموار پلستر پر ٹائل لگانا مشکل ہوتا ہے، اور کمزور فرش کی بنیاد ماربل میں نظر آتی ہے۔",
        "ندیم ماربلز اینٹوں کی چنائی، دیواروں کا پلستر، ٹائل کی تنصیب اور ماربل کی تنصیب کا کام کرتا ہے، تاکہ یہ مراحل ایک ساتھ منصوبہ بند ہوں اور ہر مرحلہ اگلے کے لیے درست بنیاد چھوڑے۔ دیگر کام، جیسے ڈھانچے کا ڈیزائن، بجلی اور پلمبنگ، اس سروس میں شامل نہیں۔",
      ],
    },
    includes: {
      en: [
        "Brick masonry (chonai) for house walls and boundary walls",
        "Interior, exterior and ceiling plastering",
        "Floor and wall tile installation",
        "Marble installation for floors, stairs and walls",
        "Planning the stages so each one is ready for the next",
      ],
      ur: [
        "گھر کی دیواروں اور باؤنڈری وال کی چنائی",
        "اندرونی، بیرونی دیواروں اور چھت کا پلستر",
        "فرش اور دیوار کی ٹائلوں کی تنصیب",
        "فرش، سیڑھیوں اور دیواروں پر ماربل کی تنصیب",
        "مراحل کی ترتیب تاکہ ہر کام اگلے کے لیے تیار ہو",
      ],
    },
  },
];

export function getService(slug) {
  return services.find((service) => service.slug === slug);
}

export const verifiedServices = services.filter((service) => service.verified);

// Unconfirmed services are reachable on the site but kept out of search
// results and the sitemap until the business confirms them.
export const isServiceIndexable = (service) => service.verified;
