// Edit this file to update projects, paintings and series.
const series = [
  { id: "wander-notes", name: "Wander Notes" },
  { id: "furball", name: "The Multiverse of Furball" },
  { id: "small-world", name: "Small World" },
];

function mobileThemeSection({ id, label, width, height, screenSuffix = "-web.jpg" }) {
  const coverId = "cover-" + id;
  return {
    label,
    rows: [1, 3],
    items: [
      { id: coverId, file: coverId + ".jpg", thumbnail: coverId + "-small.jpg",
        width, height, naturalSize: true, alt: label + " cover." },
      ...[1, 2, 3].map(number => {
        const screenId = id + "-" + number;
        return {
          id: screenId,
          file: screenId + screenSuffix,
          width: 1080,
          height: 1920,
          alt: label + ", interface screen " + number + ".",
        };
      }),
    ],
  };
}

const projects = [
  {
    id: "the-outcast",
    title: "The Outcast",
    subtitle: "Official Merchandise Illustrations",
    year: 2026,
    imageFolder: "work/the-outcast",
    collectionDescription: "Eight characters from *The Outcast* (一人之下), reimagined in loose brushwork and vivid colour for official merchandise.",
    detailDescription: [
      "Commissioned for official merchandise, this series reimagines eight characters from *The Outcast* (一人之下) through loose brushwork and vivid colour. The portraits depart from the animated series’ visual style while retaining the distinctive hairstyles, expressions and accessories that make each character recognisable.",
    ],
    covers: ["feng-baobao", "wang-ye", "xia-he"],
    gallery: [
      { id: "feng-baobao", file: "feng-baobao.jpg", thumbnail: "feng-baobao-small.jpg", title: "Feng Baobao", width: 1560, height: 1560 },
      { id: "wang-ye", file: "wang-ye.jpg", thumbnail: "wang-ye-small.jpg", title: "Wang Ye", width: 1560, height: 1560 },
      { id: "xia-he", file: "xia-he.jpg", thumbnail: "xia-he-small.jpg", title: "Xia He", width: 1560, height: 1560 },
      { id: "chen-duo", file: "chen-duo.jpg", title: "Chen Duo", width: 1560, height: 1560 },
      { id: "wang-zhenqiu", file: "wang-zhenqiu.jpg", title: "Wang Zhenqiu", width: 1560, height: 1560 },
      { id: "zhang-chulan", file: "zhang-chulan.jpg", title: "Zhang Chulan", width: 1557, height: 1560 },
      { id: "zhang-lingyu", file: "zhang-lingyu.jpg", title: "Zhang Lingyu", width: 1560, height: 1560 },
      { id: "zhuge-qing", file: "zhuge-qing.jpg", title: "Zhuge Qing", width: 1560, height: 1560 },
    ],
  },
  {
    id: "a-world-in-one-stroke",
    title: "A World in One Stroke",
    subtitle: "Tencent Tiangong Project Recruitment Poster",
    year: 2025,
    alignGallery: true,
    imageFolder: "work/a-world-in-one-stroke",
    collectionDescription: "Created for Tencent’s Tiangong Project recruitment campaign, this illustration pairs Chinese landscape motifs with gaming imagery, tracing a glowing world in gold from the tip of a Wacom pen.",
    detailDescription: [
      "The poster imagines a game world at the moment it’s drawn. Gold rivers and mountain peaks emerge from the tip of a Wacom pen, echoing the forms of traditional Chinese landscape painting. A game controller, a handheld console and a VR headset tucked among the clouds bring that landscape into the world of games. The final composition shows only the hand, leaving the artist’s identity open and keeping the focus on the act of drawing.",
    ],
    covers: ["keyvisual", "detail-1", ["sketch-1", "sketch-2", "sketch-3", "sketch-4"]],
    gallerySections: [
      {
        title: "Final Poster and Details",
        rows: [1, 2, 1],
        items: [
          { id: "keyvisual", file: "keyvisual.jpg", thumbnail: "keyvisual-small.jpg", width: 8000, height: 5224, alt: "The final recruitment poster, with a gold landscape flowing from the tip of a Wacom pen." },
          { id: "detail-1", file: "detail-1.jpg", thumbnail: "detail-1-small.jpg", width: 2800, height: 2367, alt: "First close-up of the final poster." },
          { id: "detail-2", file: "detail-2.jpg", width: 1200, height: 1188, alt: "Second close-up of the final poster." },
          { id: "detail-3", file: "detail-3.jpg", width: 2800, height: 1570, alt: "Third close-up of the final poster." },
        ],
      },
      {
        title: "Early Concept Exploration",
        rows: [2, 2],
        items: [
          { id: "sketch-1", file: "sketch-1.png", thumbnail: "sketch-1-small.png", width: 1801, height: 1800, alt: "Early concept sketch 1." },
          { id: "sketch-2", file: "sketch-2.png", thumbnail: "sketch-2-small.png", width: 1200, height: 1200, alt: "Early concept sketch 2." },
          { id: "sketch-3", file: "sketch-3.png", thumbnail: "sketch-3-small.png", width: 1200, height: 1200, alt: "Early concept sketch 3." },
          { id: "sketch-4", file: "sketch-4.png", thumbnail: "sketch-4-small.png", width: 1200, height: 1200, alt: "Early concept sketch 4." },
        ],
      },
    ],
  },
  {
    id: "egyptian-cat-temple",
    title: "Egyptian Cat Temple",
    subtitle: "2D Game Art for the Shanghai Museum",
    year: 2024,
    alignGallery: true,
    imageFolder: "work/egyptian-cat-temple",
    collectionDescription: "Created in collaboration with the Shanghai Museum, this puzzle game turns ancient Egyptian artefacts from the exhibition into pixel art that visitors can match to the originals on display.",
    detailDescription: [
      "The 2D work spans character design, environment art and pixel puzzles, with the puzzles forming the closest link to the exhibition. Each pixel artefact was based on a real object on display. The challenge was deciding which details to keep: the spread wings of a scarab, the silhouette of a painted coffin, or a few bands of colour. Those details had to read clearly on a small grid and give visitors enough clues to recognise the same object in a display case.",
    ],
    covers: ["characters", "environment", "puzzles"],
    gallery: [
      { id: "characters", file: "characters.jpg", width: 1200, height: 919, alt: "Character designs for Egyptian Cat Temple." },
      { id: "environment", file: "environment.jpg", width: 1200, height: 919, alt: "Environment art for Egyptian Cat Temple." },
      { id: "puzzles", file: "puzzles.jpg", width: 1200, height: 1083, alt: "Pixel puzzles based on artefacts from the Shanghai Museum exhibition." },
    ],
  },
  {
    id: "painted-nights",
    title: "Painted Nights",
    subtitle: "Tencent QQ · Mobile Theme Design",
    year: 2019,
    imageFolder: "work/painted-nights",
    alignGallery: true,
    collectionDescription: "Two illustrated mobile themes for Tencent QQ, pairing Van Gogh–inspired swirls with textured crayon strokes and warm pools of light against deep blue skies.",
    detailDescription: [
      "In Lighting for You, the viewer looks down from the height of a streetlamp as a girl looks up and lights it with a long pole. Summer Night Park brings the same crayon texture to a fairground, where roller-coaster tracks sweep across the night sky. Both themes carry the colour and motifs of the illustrations through to the custom icons in QQ’s side drawer, message list and chat screen.",
    ],
    covers: ["cover-light", "cover-night", "light-3"],
    gallerySections: [
      { id: "light", label: "Lighting for You", width: 933, height: 700, screenSuffix: ".webp" },
      { id: "night", label: "Summer Night Park", width: 933, height: 700, screenSuffix: ".webp" },
    ].map(mobileThemeSection),
  },
  {
    id: "love-in-gold",
    title: "Love in Gold",
    subtitle: "Lao Miao Gold · Qixi Campaign Animation Keyframes",
    year: 2023,
    imageFolder: "work/love-in-gold",
    collectionDescription: "Created for Lao Miao Gold’s Qixi Festival campaign, this project combines the crisp silhouettes of Chinese paper-cut art with the lustre of gold jewellery.",
    detailDescription: [
      "The project covered the creative concept, art direction and illustrated keyframes for Lao Miao Gold’s Qixi animation. The keyframes borrow the bold contours and open spaces of Chinese paper-cut art to frame a story about enduring love. Against those flat shapes, metallic highlights and fine textures draw the eye to the jewellery’s craftsmanship.",
    ],
    covers: ["01", "05", "07"],
    gallery: Array.from({ length: 10 }, (_, index) => {
      const id = String(index).padStart(2, "0");
      return {
        id,
        file: id + "-web.jpg",
        thumbnail: ["01", "05", "07"].includes(id) ? id + "-small.jpg" : undefined,
        width: 1921,
        height: 1080,
        alt: "Lao Miao Gold Qixi animation keyframe " + id + ".",
      };
    }),
  },
  {
    id: "stage-personas",
    title: "Stage Personas",
    subtitle: "G-Dragon · Blind Box Concept Illustrations",
    year: 2026,
    imageFolder: "work/stage-personas",
    collectionDescription: "Concept illustrations for a proposed G-Dragon blind box series, reimagining selected stage looks in styles ranging from bold colour blocking to neon linework.",
    detailDescription: [
      "These illustrations were developed for a planned collectible toy series based on G-Dragon’s stage outfits. Using the proposed figures’ proportions as a starting point, each illustration takes its cues from a different look: a rose-covered jacket in a pared-back yellow and black palette, a jewelled crown framed by oversized comic lettering, and a white hat picked out in layers of neon strokes",
    ],
    covers: ["f3", "c", "e1"],
    gallery: [
      { id: "f3", file: "f3.jpg", thumbnail: "f3-small.jpg", width: 1680, height: 2400, alt: "G-Dragon in a red jewelled crown and rose-covered jacket against oversized yellow lettering." },
      { id: "c", file: "c.jpg", thumbnail: "c-small.jpg", width: 1680, height: 2400, alt: "G-Dragon in yellow sunglasses and a dark jacket patterned with yellow roses." },
      { id: "e1", file: "e1.jpg", thumbnail: "e1-small.jpg", width: 1680, height: 2400, alt: "G-Dragon in a white hat and teal jacket outlined in layered neon strokes." },
      { id: "b1", file: "b1.jpg", width: 1680, height: 2400, alt: "G-Dragon in a striped yellow and dark blue suit with a daisy pin." },
      { id: "a1", file: "a1.jpg", width: 1680, height: 2400, alt: "G-Dragon in a teal suit and cream hat holding a microphone against pink geometric shapes." },
    ],
  },
  {
    id: "beyond-the-screen",
    title: "Beyond the Screen",
    subtitle: "Huawei VR Glass Animated Concept Posters",
    year: 2019,
    imageFolder: "work/beyond-the-screen",
    collectionDescription: "Commissioned by Huawei, this animated poster series uses neon colour, layered illustration and looping motion to imagine what watching, browsing and connecting could feel like in VR.",
    detailDescription: [
      "Each poster turns a Huawei VR Glass feature into a place the viewer could imagine stepping into. A lone cinema seat looks out over Earth to convey the scale of big-screen viewing. A neon city turns a catalogue of entertainment into a skyline, while a familiar phone interface opens out into a space of floating panels. Looping animation adds movement to these layered scenes, suggesting how each experience might feel from inside the headset.",
    ],
    covers: ["cover", "vr1", "vr2"],
    galleryRows: [1, 3],
    gallery: [
      { id: "cover", file: "cover.jpg", width: 2800, height: 2667, alt: "Overview of the Huawei VR Glass concept poster series." },
      { id: "vr1", file: "vr1.webp", width: 750, height: 1483, alt: "First animated Huawei VR Glass concept poster." },
      { id: "vr2", file: "vr2.webp", width: 750, height: 1483, alt: "Second animated Huawei VR Glass concept poster." },
      { id: "vr3", file: "vr3.webp", width: 750, height: 1483, alt: "Third animated Huawei VR Glass concept poster." },
    ],
  },
  {
    id: "cny-key-visuals",
    title: "CNY Key Visuals",
    subtitle: "Huawei Chinese New Year Poster Series",
    year: 2021,
    collectionDescription: "Commissioned by Huawei for its CNY campaign, this poster series gives traditional Chinese New Year blessings a contemporary visual style, with circular compositions, fine gold linework and rich festive colours.",
    detailDescription: [
      "Each poster in this series for Huawei builds a scene around a four-character New Year blessing. A white crane among pines accompanies a wish for good health, while lantern-lit doors open onto a winding river to illustrate a wish for safe travels. The circular frames give the series a consistent format, while details like pine branches, clouds and flowing water extend beyond the borders.",
      "The series blends contemporary illustration with culturally resonant motifs, aiming to deliver an uplifting visual identity for the holiday season.",
    ],
    imageFolder: "work/cny-key-visuals",
    covers: ["cover", "good-health", "a-joyful-union"],
    galleryRows: [1, 6, 1],
    posterGrid: true,
    gallery: [
      {
        id: "cover", file: "cover.jpg", thumbnail: "cover-small.jpg", width: 2400, height: 1574,
        titleZh: "系列海报总览", title: "Series Overview",
        alt: "Six circular illustrations of Chinese New Year blessings arranged in two rows on textured paper.",
      },
      {
        id: "good-health", file: "good-health.jpg", thumbnail: "good-health-small.jpg", width: 1351, height: 2200,
        titleZh: "身体健康", title: "Good Health",
        alt: "A white crane spreads its wings among pines and mountains above a Huawei watch.",
      },
      {
        id: "leap-into-the-extraordinary", file: "leap-into-the-extraordinary.jpg", width: 1351, height: 2200,
        titleZh: "跃见非凡", title: "Leap into the Extraordinary",
        alt: "Two orange carp circle a pavilion and a pink lotus above a Huawei phone.",
      },
      {
        id: "a-joyful-union", file: "a-joyful-union.jpg", thumbnail: "a-joyful-union-small.jpg", width: 1351, height: 2200,
        titleZh: "美满良缘", title: "A Joyful Union",
        alt: "Two birds perch on flowering branches around a glowing lantern above a pair of Huawei earbuds.",
      },
      {
        id: "exceed-your-hopes", file: "exceed-your-hopes.jpg", width: 1351, height: 2200,
        titleZh: "万事胜意", title: "May Everything Exceed Your Hopes",
        alt: "Two magpies fly past lanterns and a fruiting tree above a Huawei tablet.",
      },
      {
        id: "academic-honours", file: "academic-honours.jpg", width: 1351, height: 2200,
        titleZh: "金榜题名", title: "Academic Honours",
        alt: "Flowers and pink clouds flank a brightly lit hall above a pair of Huawei headphones.",
      },
      {
        id: "safe-journeys", file: "safe-journeys.jpg", width: 1351, height: 2200,
        titleZh: "出入平安", title: "Safe Journeys",
        alt: "Lantern-lit red doors open onto a winding river that flows towards a Huawei laptop.",
      },
      {
        id: "the-ox-turns-the-tide", file: "the-ox-turns-the-tide.jpg", width: 1351, height: 2200,
        titleZh: "牛转乾坤", title: "The Ox Turns the Tide",
        alt: "Two golden oxen circle above stylised waves, with the same motif on a red Huawei phone case below.",
      },
    ],
  },
  {
    id: "dunhuang-in-patterns",
    title: "Dunhuang in Patterns",
    subtitle: "Modular Motif System for Cultural Merchandise",
    year: 2022,
    imageFolder: "work/dunhuang-in-patterns",
    alignGallery: true,
    collectionDescription: "A contemporary pattern collection that reinterprets motifs from Dunhuang’s cave murals as a modular system for packaging and everyday objects.",
    detailDescription: [
      "Motifs from Dunhuang’s cave murals were redrawn with clean contours and a restrained palette, retaining the shapes and rhythms that make them recognisable. Each motif can stand alone or be combined with others into a repeat, giving the same visual language room to work at different scales. The mockups explore how those patterns could carry across packaging, cultural merchandise and lifestyle products.",
    ],
    covers: ["cover-1", "cover-2", "cover-3"],
    coverImages: [
      { id: "cover-1", file: "cover-1-small.jpg", width: 1040, height: 810, alt: "Dunhuang pattern collection, cover 1." },
      { id: "cover-2", file: "cover-2-small.jpg", width: 1040, height: 671, alt: "Dunhuang pattern collection, cover 2." },
      { id: "cover-3", file: "cover-3-small.jpg", width: 1040, height: 704, alt: "Dunhuang pattern collection, cover 3." },
    ],
    gallery: Array.from({ length: 12 }, (_, index) => {
      const number = index + 1;
      const id = "dunhuang-" + String(number).padStart(2, "0");
      return { id, file: id + ".png", width: 2000, height: 1517, alt: "Dunhuang pattern collection, artwork " + number + "." };
    }),
  },
  {
    id: "ink-in-motion",
    title: "Ink in Motion",
    subtitle: "Huawei Smartphone Imaging Campaign",
    year: 2021,
    imageFolder: "work/ink-in-motion",
    alignGallery: true,
    collectionDescription: "Commissioned by Huawei, this animated poster series uses soft ink washes and fine gongbi brushwork to bring the smartphone’s imaging capabilities to life through looping illustration.",
    detailDescription: [
      "The phone screen becomes the frame for a moving ink painting. In one poster, warm-toned leaves and soft branches sit against a paper-like ground, giving the image the depth of a close-up. The series pairs the delicacy of gongbi brushwork with the softer edges of ink wash, using short loops to explore focus and detail without leaving the world of the painting.",
    ],
    covers: ["cover", "ink-01", "ink-03"],
    galleryRows: [1, 3],
    gallery: [
      { id: "cover", file: "cover.jpg", width: 1200, height: 911, alt: "Overview of the Huawei smartphone imaging campaign." },
      { id: "ink-01", file: "ink-01.webp", width: 800, height: 1189, alt: "First animated ink painting in the Huawei imaging campaign." },
      { id: "ink-02", file: "ink-02.webp", width: 800, height: 1189, alt: "Second animated ink painting in the Huawei imaging campaign." },
      { id: "ink-03", file: "ink-03.webp", width: 800, height: 1189, alt: "Third animated ink painting in the Huawei imaging campaign." },
    ],
  },
  {
    id: "murals-in-gold",
    title: "Murals in Gold",
    subtitle: "Yongle Palace · Motif Design for Cultural Products",
    year: 2019,
    imageFolder: "work/murals-in-gold",
    collectionDescription: "Inspired by the murals of Yongle Palace, this series distils painted details into symmetrical emblems and patterns, drawn in fine gold lines for cultural merchandise.",
    detailDescription: [
      "The designs isolate ornamental details from the murals and rebuild them around clear, symmetrical forms. In *Sacred Instruments*, layered lotus petals and dotted garlands are drawn in gold against a charcoal ground, with open space around the finer lines. A consistent approach to linework and spacing ties the series together, so the motifs can appear individually or as part of a pattern across different products.",
    ],
    covers: ["01", "cover", "cover2"],
    coverImages: [
      { id: "cover", file: "cover-small.png", width: 1040, height: 931, alt: "Gold linework of a bird in flight among clouds." },
      { id: "cover2", file: "cover2-small.png", width: 799, height: 1040, alt: "A gold bird motif surrounded by rays, clouds and floral ornaments." },
    ],
    gallery: [
      { id: "01", file: "01.jpg", thumbnail: "01-small.jpg", width: 1920, height: 1280, alt: "Sacred Instruments design with layered gold lotus petals and dotted garlands." },
      { id: "02", file: "02.jpg", width: 1920, height: 1280, alt: "Sacred Instruments design with a detailed gold emblem in a circular frame." },
      { id: "03", file: "03.jpg", width: 1920, height: 1280, alt: "Auspicious Beasts design with a symmetrical beast face and curling gold lines." },
      { id: "04", file: "04.jpg", width: 1920, height: 1280, alt: "Auspicious Beasts design with a radiant sun surrounded by clouds and hanging ornaments." },
      { id: "05", file: "05.jpg", width: 1920, height: 1280, alt: "Auspicious Beasts design with a gold beast face framed by hanging tassels." },
      { id: "06", file: "06.jpg", width: 1920, height: 1280, alt: "Auspicious Beasts design with a bird in flight among clouds." },
      { id: "07", file: "07.jpg", width: 1920, height: 2327, alt: "Divine Beasts design with a gold bird amid rays and floral ornaments." },
    ],
  },
  {
    id: "woven-light",
    title: "Woven Light",
    subtitle: "Tencent QQ · Mobile Theme Design",
    year: 2019,
    imageFolder: "work/woven-light",
    alignGallery: true,
    collectionDescription: "Three mobile themes for Tencent QQ, drawn in layers of looping, single-colour strokes. The same threadlike texture runs from luminous backgrounds to custom interface icons.",
    detailDescription: [
      "The colour shifts come from overlapping strokes, not from a gradient fill. Up close, the blue, violet and gold lines stay distinct; at screen size, they blend into glowing clouds and star fields. The approach echoes how neighbouring marks mix in the eye in Impressionist painting. Each theme covers the side drawer, message list and chat screen, with original artwork drawn for everything from the backgrounds to the smallest icons.",
      "*Tencent’s QQ team reported this as its best-selling mobile theme series that year.*",
    ],
    covers: ["cover-cloud", "cover-forest", "cover-star"],
    gallerySections: [
      { id: "cloud", label: "Cloud theme", width: 934, height: 700 },
      { id: "forest", label: "Forest theme", width: 933, height: 700 },
      { id: "star", label: "Star theme", width: 867, height: 650 },
    ].map(mobileThemeSection),
  },
];

const paintings = [
  {
    file: "a-seat-in-the-sun.webp",
    title: "A Seat in the Sun",
    medium: "Gouache, pastel and coloured pencil",
    size: "29.5 × 20.8 cm",
    width: 2000,
    height: 1413,
    alt: "A wooden chair sits in a sunlit garden surrounded by dense green foliage.",
    series: ["wander-notes"],
  },
  {
    file: "clouds-crossing.webp",
    title: "Clouds Crossing",
    medium: "watercolour",
    size: "20 × 27 cm",
    width: 1488,
    height: 2000,
    alt: "Clouds drift over green hills, a winding stream, a red-roofed cottage and grazing sheep.",
    series: ["wander-notes"],
  },
  {
    file: "little-stone-trolls.webp",
    title: "Little Stone Trolls",
    medium: "watercolour",
    size: "20 × 27 cm",
    width: 1488,
    height: 2000,
    alt: "Pale stones dot a green lakeshore below grassy cliffs and a cloudy sky.",
    series: ["wander-notes"],
  },
  {
    file: "pink-cover.webp",
    title: "Pink Light",
    workCount: 3,
    medium: "Oil",
    size: "10 × 10 cm each",
    width: 2000,
    height: 1500,
    alt: "Three square oil paintings on a wall show still water, woodland and a coastline in pink evening light.",
    additionalImages: [
      {
        file: "pink-coast.jpg",
        width: 1080,
        height: 1616,
        alt: "A small canvas beside a brush shows an orange sky above blue water.",
      },
      {
        file: "pink-reflections.jpg",
        width: 1080,
        height: 1616,
        alt: "A small painting on an easel shows blue trees reflected in pink water.",
      },
      {
        file: "pink-woods.jpg",
        width: 1080,
        height: 1616,
        alt: "A small painting on an easel shows warm light between dark blue trees.",
      },
      {
        file: "pink-studio.jpg",
        width: 1080,
        height: 1616,
        alt: "Two paintings sit on miniature easels and the third lies flat on the studio table.",
      },
      {
        file: "pink-palette.jpg",
        width: 1080,
        height: 1616,
        alt: "An angled view of the coastline painting beside a palette and paintbrushes.",
      },
    ],
    series: ["small-world"],
  },
  {
    file: "pocket-dusks-cover.jpg",
    title: "Pocket Dusks",
    workCount: 4,
    medium: "Gouache",
    size: "12 × 6 cm each",
    width: 1080,
    height: 1618,
    alt: "Four miniature dusk landscapes arranged on an open sketchbook.",
    additionalImages: [
      {
        file: "pocket-dusks-01.jpg",
        width: 1440,
        height: 1080,
        alt: "An orange sun hangs above lavender water and a rust-coloured shore.",
      },
      {
        file: "pocket-dusks-02.jpg",
        width: 1440,
        height: 1080,
        alt: "Dark trees frame a green landscape beneath yellow and lilac clouds.",
      },
      {
        file: "pocket-dusks-03.jpg",
        width: 1440,
        height: 1080,
        alt: "Yellow evening light shines through a dense stand of purple trees.",
      },
      {
        file: "pocket-dusks-04.jpg",
        width: 1440,
        height: 1080,
        alt: "Blue and purple treetops catch orange light beneath a pale sky.",
      },
    ],
    series: ["small-world"],
  },
  {
    file: "pocket-sunset-cover.jpg",
    title: "Pocket Sunset",
    workCount: 4,
    medium: "Gouache",
    size: "6 × 12 cm each",
    width: 1080,
    height: 1618,
    alt: "Four miniature sunset paintings arranged on an open sketchbook.",
    additionalImages: [
      {
        file: "pocket-sunset-01.jpg",
        width: 1080,
        height: 1618,
        alt: "Blue trees silhouette against a pink sky and low red sun.",
      },
      {
        file: "pocket-sunset-02.jpg",
        width: 1080,
        height: 1618,
        alt: "Orange light catches a tall tree against a violet sky.",
      },
      {
        file: "pocket-sunset-03.jpg",
        width: 1080,
        height: 1618,
        alt: "A road leads between dark hills towards a golden sunset.",
      },
      {
        file: "pocket-sunset-04.jpg",
        width: 1080,
        height: 1618,
        alt: "A pale sun glows over a winding river beneath blue and pink clouds.",
      },
    ],
    series: ["small-world"],
  },
  {
    file: "prague.jpg",
    title: "Autumn in Prague",
    medium: "watercolour",
    size: "20 × 20 cm",
    width: 1545,
    height: 1767,
    alt: "A black cat stretches on a path covered in orange leaves.",
    additionalImages: [
      {
        file: "prague-angle.jpg",
        width: 1080,
        height: 1440,
        alt: "An angled view of Autumn in Prague on a table beside an open watercolour palette.",
      },
      {
        file: "prague-detail.jpg",
        width: 745,
        height: 994,
        alt: "A close-up of the painted black cat stretching among yellow and orange leaves.",
      },
    ],
    series: ["furball"],
  },
  {
    file: "tree-hollow.jpg",
    title: "The Little Tree Hollow",
    medium: "watercolour",
    size: "20 × 20 cm",
    width: 1736,
    height: 1752,
    alt: "A black cat peers from a mossy hollow among autumn trees.",
    additionalImages: [
      {
        file: "tree-hollow-angle.jpg",
        width: 1080,
        height: 1440,
        alt: "An angled photograph of the painting resting open on a wooden table.",
      },
    ],
    series: ["furball"],
  },
];
