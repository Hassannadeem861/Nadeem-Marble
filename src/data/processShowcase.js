// Text shown inside the animated visuals of the home page process section
// (one entry per step in `processSteps`, same order). The visuals illustrate
// how a project runs; the room size and the chat are examples, not records of
// a real job, and they are labelled as such on screen. No prices, ratings or
// timings are claimed.

export const processShowcase = {
  consultation: {
    chatName: { en: "Nadeem Marbles", ur: "ندیم ماربلز" },
    status: { en: "online", ur: "آن لائن" },
    photos: ["livingRoom", "floorPolishedMarble"],
    messages: [
      {
        from: "client",
        text: {
          en: "Assalam o Alaikum! I want marble on my lounge floor. Sharing a photo of the room and the look I like.",
          ur: "السلام علیکم! مجھے اپنے لاؤنج کے فرش پر ماربل لگوانا ہے۔ کمرے کی تصویر اور پسندیدہ ڈیزائن بھیج رہا ہوں۔",
        },
        withPhotos: true,
      },
      {
        from: "business",
        text: {
          en: "Walaikum Assalam! Thank you for the photos. We will first measure the floor on site. Which area are you in?",
          ur: "وعلیکم السلام! تصاویر کا شکریہ۔ ہم پہلے سائٹ پر فرش کی پیمائش کریں گے۔ آپ کس علاقے میں ہیں؟",
        },
      },
      { from: "client", text: { en: "Gulshan-e-Iqbal, Karachi.", ur: "گلشنِ اقبال، کراچی۔" } },
    ],
    typing: { en: "typing…", ur: "لکھ رہے ہیں…" },
  },

  measurement: {
    room: { en: "Lounge", ur: "لاؤنج" },
    widthFt: 14,
    lengthFt: 12,
    unit: { en: "ft", ur: "فٹ" },
    areaLabel: { en: "Floor area", ur: "فرش کا رقبہ" },
    areaUnit: { en: "sq ft", ur: "مربع فٹ" },
    note: { en: "Example measurement", ur: "مثالی پیمائش" },
  },

  design: {
    views: ["2D", "3D"],
    patternLabel: { en: "Pattern", ur: "پیٹرن" },
    patterns: [
      { en: "Straight lay", ur: "سیدھی ترتیب" },
      { en: "Chequerboard", ur: "شطرنجی" },
    ],
    // swatches come from `materialSwatches` (company.js) so names stay in one place
    swatchCount: 4,
    accentImage: "marbleBlack",
  },

  installation: {
    photo: "tileLaying",
    checks: [
      { en: "Level", ur: "لیول" },
      { en: "Straight lines", ur: "سیدھی لائنیں" },
      { en: "Even joints", ur: "یکساں جوڑ" },
    ],
    tileImage: "marbleWhite",
  },

  finishing: {
    title: { en: "Handover checklist", ur: "حوالگی کی فہرست" },
    checks: [
      { en: "Grouting", ur: "گراؤٹنگ" },
      { en: "Edge details", ur: "کناروں کی تفصیل" },
      { en: "Final clean", ur: "مکمل صفائی" },
      { en: "Ready to use", ur: "استعمال کے لیے تیار" },
    ],
    tileImage: "marbleGrey",
  },
};
