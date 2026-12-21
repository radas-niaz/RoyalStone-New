/* ============================================================
   Royal Stone Countertop — shared JavaScript
   Plain vanilla JS. No frameworks.
   ============================================================ */

/* ---- Editable settings ---- */
const BUSINESS_EMAIL = "info@royalstonecountertops.ca";
const BUSINESS_PHONE = "+15145615982";
const WHATSAPP_NUMBER = "";

const COMPANY = {
  name: 'Royal Stone Countertop',
  tagline: 'Premium stone surfaces. Templated, fabricated & installed in Winnipeg.',
  phone: '(514) 561-5982',
  phoneHref: 'tel:+15145615982',
  email: 'info@royalstonecountertops.ca',
  address: 'Winnipeg, Manitoba',
};

const PRODUCTS = [
  {
    slug: "tce-1221-pebble-white",
    name: "TCE 1221 Pebble White",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Pebble White features a soft white base with delicate, pebble-like speckles, creating a clean and timeless aesthetic. Its subtle texture adds depth and character while complementing a wide range of interior styles.",
    main: "1221-Scaled-556x930.jpg",
    images: ["1221-Scaled-556x930.jpg", "1221-Scaled-2.jpg", "1221-Scaled.jpg"]
  },
  {
    slug: "tce-5600-calacatta-seta",
    name: "TCE 5600 Calacatta Seta",
    style: ["Ultra Veined", "Veined"],
    finish: ["Polished"],
    colours: ["Grey", "White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Inspired by the timeless elegance of Calacatta marble, Calacatta Seta features a luminous white background with delicate, flowing veins in soft grey and warm taupe, creating a refined sense of movement and sophistication. Engineered exclusively for indoor use only. Surfaces must not be sanded or re-polished.",
    main: "5600-Full-Slab-Scaled-556x930.jpg",
    images: ["5600-Full-Slab-Scaled-556x930.jpg", "5600-Detail-Scaled.jpg", "5600-Full-Slab-Scaled.jpg", "5600-Render-1.jpg", "5600-Side-Scaled.jpg"]
  },
  {
    slug: "tce-5601-taj-dune",
    name: "TCE 5601 Taj Dune",
    style: ["Ultra Veined", "Veined"],
    finish: ["Polished"],
    colours: ["Cream", "Gold"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Inspired by natural Taj Mahal quartzite, Taj Dune showcases a soft, misty greige background with subtle, cloud-like veining, bringing understated elegance and a serene, contemporary feel to any space. Engineered exclusively for indoor use only. Surfaces must not be sanded or re-polished.",
    main: "5601-Full-Slab-Scaled-556x930.jpg",
    images: ["5601-Full-Slab-Scaled-556x930.jpg", "5601-Detail-Scaled.jpg", "5601-Full-Slab-Scaled.jpg", "5601-Render-1.jpg", "5601-Side.jpg"]
  },
  {
    slug: "tce-5602-travertino-classico",
    name: "TCE 5602 Travertino Classico",
    style: ["Ultra Veined", "Veined"],
    finish: ["Polished"],
    colours: ["Cream"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Inspired by the organic beauty of natural travertine, Travertino Classico features soft grey-beige tones and gently layered, linear patterns that bring natural warmth, texture, and timeless architectural appeal to any space. Engineered exclusively for indoor use only. Surfaces must not be sanded or re-polished.",
    main: "5602-Full-Slab-Scaled-556x930.jpg",
    images: ["5602-Full-Slab-Scaled-556x930.jpg", "5602-Detail-1-Scaled.jpg", "5602-Detail-2-Scaled.jpg", "5602-Full-Slab-Scaled.jpg", "5602-Render-1.jpg", "5602-Side-Scaled.jpg"]
  },
  {
    slug: "tce-1220-carrara-velo",
    name: "TCE 1220 Carrara Velo",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A refined interpretation of classic Carrara, softened with delicate veining that flows like a gentle veil across a luminous white base.",
    main: "1220-Detail-2.jpg",
    images: ["1220-Detail-2.jpg", "1220-Detail.jpg", "1220-Full-Slab-VS-Scaled.jpg"]
  },
  {
    slug: "tce-1516-absolute-grey",
    name: "TCE 1516 Absolute Grey",
    style: ["Solid"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A timeless and versatile, cool-toned true dark grey with no added hues — pure dark grey at its finest. Perfect for sleek urban and modern spaces.",
    main: "1516-Comparison-2.jpg",
    images: ["1516-Comparison-2.jpg", "1516-Detail.jpg", "1516-Full-Slab.jpg"]
  },
  {
    slug: "tce-1518-pure-black",
    name: "TCE 1518 Pure Black",
    style: ["Solid"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A deep, uninterrupted black surface that delivers bold simplicity and modern sophistication — the ultimate statement of minimalism.",
    main: "1518-Detail-Scaled-3000x2000-1.jpg",
    images: ["1518-Detail-Scaled-3000x2000-1.jpg", "1518-Detail-Scaled-Edited.jpg"]
  },
  {
    slug: "tce-2028-crystal-mist-ii",
    name: "TCE 2028 Crystal Mist II",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "Soft, airy translucence with a delicate crystalline texture, offering a subtle yet refined aesthetic that brightens any space with quiet elegance.",
    main: "2028-Comparison.jpg",
    images: ["2028-Comparison.jpg", "2028-Detail-Scaled.jpg", "2028-Full-Slab.jpg"]
  },
  {
    slug: "tce-2049-calacatta-dorato",
    name: "TCE 2049 Calacatta Dorato",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A bright super-white background highlighted with fine golden-brown veining, accented by subtle grey strands. The delicate movement creates a warm, sophisticated look with timeless appeal.",
    main: "2049-Detail-2-Scaled.jpg",
    images: ["2049-Detail-2-Scaled.jpg", "2049-Detail-Scaled.jpg", "2049-Full-Slab-VS.jpg"]
  },
  {
    slug: "tce-2050-nero-dorato",
    name: "TCE 2050 Nero Dorato",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Black", "Gold"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Rich black infused with graceful golden and subtle white veining, creating a dramatic, luxurious contrast that elevates any design with striking presence.",
    main: "2050-Detail-2-Scaled-3000x2000-1.jpg",
    images: ["2050-Detail-2-Scaled-3000x2000-1.jpg", "2050-Detail-Scaled-3000x2000-1.jpg", "2050-Full-Slab.jpg"]
  },
  {
    slug: "tce-2051-calacatta-venato",
    name: "TCE 2051 Calacatta Venato",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A fresh take on classic Calacatta — elegant veining flows across a crisp, super-white background, offering timeless beauty, refined movement, and modern simplicity.",
    main: "2051-Detail-2-Scaled.jpg",
    images: ["2051-Detail-2-Scaled.jpg", "2051-Detail-Scaled-Edit.jpg", "2051-Full-Slab-Scaled-Edit.jpg"]
  },
  {
    slug: "tce-2052-calacatta-aurora",
    name: "TCE 2052 Calacatta Aurora",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A pure white canvas accented by flowing Calacatta-inspired grey veining delicately infused with soft gold tones, seamlessly blended to create a natural, fluid pattern that feels both luminous and refined.",
    main: "2052-Full-Slab-Scaled-556x930.jpg",
    images: ["2052-Full-Slab-Scaled-556x930.jpg", "2052-Detail-1-Scaled.jpg", "2052-Detail-2-Scaled.jpg", "2052-Full-Slab-Scaled.jpg"]
  },
  {
    slug: "tce-4042-seraphina-oro",
    name: "TCE 4042 Seraphina Oro",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Embodying opulent beauty with its flowing golden hues, Seraphina Oro infuses space with warmth, elegance, and a touch of divine splendor.",
    main: "4042-Detail.jpg",
    images: ["4042-Detail.jpg", "4042-Full-Slab.jpg", "4042-R2.jpg", "4042-R3.jpg", "4042-Render-1-scaled-1.jpg"]
  },
  {
    slug: "tce-4043-luna-grigio",
    name: "TCE 4043 Luna Grigio",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Exuding timeless elegance with its soft grey tones, Luna Grigio captures the serene of moonlight, adding a touch of sophistication and tranquility.",
    main: "4043-Detail-Scaled.jpg",
    images: ["4043-Detail-Scaled.jpg", "4043-Full-Slab-Scaled.jpg", "4043-Render-1-scaled-1.jpg", "4043-Render-2-scaled-1.jpg", "4043-Render-3-scaled-1.jpg", "4043-Render-4-scaled-1.jpg"]
  },
  {
    slug: "tce-4044-solara",
    name: "TCE 4044 Solara",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A luminous white background adorned with delicate and curvy bright golden veining, interspersed with finer, delicate patterns for an elegant touch.",
    main: "4044-Detail.jpg",
    images: ["4044-Detail.jpg", "4044-Full-Slab.jpg", "4044-R2-2.jpg", "4044-R3.jpg", "4044-R4.jpg", "4044-WechatIMG353.jpg"]
  },
  {
    slug: "new-tce-4045-antico",
    name: "TCE 4045 Antico",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Exquisite multicolored veins against a pristine white background, with hints of light grey, golden, and rustic tones, offering mysterious appeal.",
    main: "4045-Full-Slab-Edit-556x930.jpg",
    images: ["4045-Full-Slab-Edit-556x930.jpg", "4045-Detail-Photographed.jpg", "4045-Full-Slab-Edit.jpg", "4045-R2.jpg", "4045-Render-1-scaled-1.jpg", "4045-Render-2-edit-scaled-1.jpg"]
  },
  {
    slug: "tce-4046-statuario-grigio",
    name: "TCE 4046 Statuario Grigio",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Statuario Grigio captures the sublime elegance of statuario marble, enhanced by gentle, river-like veins in soft grey, blends natural beauty with understated sophistication. Statuario Grigio is available for book match.",
    main: "4046-Detail.jpg",
    images: ["4046-Detail.jpg", "4046-Full-Slab.jpg", "4046-Render-1.jpg", "4046-Render-4.jpg"]
  },
  {
    slug: "tce-4047-bianco-oro",
    name: "TCE 4047 Bianco Oro",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A luminous white base enriched with delicate gold-toned veining, softly layered in a natural, flowing pattern that brings warmth, elegance, and refined brightness to any space.",
    main: "4047-Full-Slab-Scaled-556x930.jpg",
    images: ["4047-Full-Slab-Scaled-556x930.jpg", "4047-CRender-1.jpg", "4047-CRender-2.jpg", "4047-Detail-1-Scaled.jpg", "4047-Detail-2-Scaled.jpg", "4047-Detail-3-Scaled.jpg", "4047-Full-Slab-Scaled.jpg"]
  },
  {
    slug: "tce-4048-bianco-blu",
    name: "TCE 4048 Bianco Blu",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Grey", "Vibrant", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A softly translucent white background layered with delicate white patterning and subtle blue veining, creating depth, movement, and a refined stone-inspired aesthetic.",
    main: "4048-Full-Slab-556x930.jpg",
    images: ["4048-Full-Slab-556x930.jpg", "4048-CRender-1.jpg", "4048-CRender-2.jpg", "4048-Detail-1.jpg", "4048-Detail-2.jpg", "4048-Full-Slab.jpg"]
  },
  {
    slug: "tce-4049-silver-coast",
    name: "TCE 4049 Silver Coast",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A refined white surface defined by elegant flowing veining with subtle luminous detail, inspired by the quiet movement and light of a coastal landscape.",
    main: "4049-Full-Slab-Scaled-556x930.jpg",
    images: ["4049-Full-Slab-Scaled-556x930.jpg", "4049-CRenderps-1.jpg", "4049-CRenderps-2.jpg", "4049-Detail-1-Scaled.jpg", "4049-Detail-2-Scaled.jpg", "4049-Full-Slab-Scaled.jpg"]
  },
  {
    slug: "tce-4052-natural-cream",
    name: "TCE 4052 Natural Cream",
    style: ["Patterned"],
    finish: ["Leathered"],
    colours: ["Cream"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Combining earthy design with a creamy tone, suggesting a natural, concrete-like texture, ideal for sophisticated and neutral interior designs.",
    main: "4052-Detail.jpg",
    images: ["4052-Detail.jpg", "4052-Full-Slab.jpg", "4052-Render-1.jpg", "4052-Render-2.jpg"]
  },
  {
    slug: "tce-4060-botticino-crema",
    name: "TCE 4060 Botticino Crema",
    style: ["Veined", "Patterned"],
    finish: ["Polished"],
    colours: ["Cream", "Gold"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A warm cream-toned surface with softly layered, linear veining and subtle tonal variation, creating a calm, timeless aesthetic well suited for refined interior applications.",
    main: "4060-Full-Slab-2-Scaled-556x930.jpg",
    images: ["4060-Full-Slab-2-Scaled-556x930.jpg", "4060-Detail-1-2-Scaled.jpg", "4060-Detail-2-2-Scaled.jpg", "4060-Full-Slab-2-Scaled.jpg"]
  },
  {
    slug: "tce-4061-nuvolato-grigio",
    name: "TCE 4061 Nuvolato Grigio",
    style: ["Veined", "Patterned"],
    finish: ["Polished"],
    colours: ["Grey", "White"],
    bookmatch: "Not Available",
    thickness: "2cm / 3cm",
    size: "126&quot; x 63&quot;",
    description: "A soft white surface with delicate, cloud-like movement and subtle tonal depth, offering a calm and refined aesthetic for timeless interior designs.",
    main: "4061-Full-Slab-Scaled-556x930.jpg",
    images: ["4061-Full-Slab-Scaled-556x930.jpg", "4061-Detail-1-Scaled.jpg", "4061-Detail-2-Scaled.jpg", "4061-Detail-3-Scaled.jpg", "4061-Full-Slab-Scaled.jpg"]
  },
  {
    slug: "tce-4062-dolce-crema",
    name: "TCE 4062 Dolce Crema",
    style: ["Veined", "Patterned"],
    finish: ["Polished"],
    colours: ["Cream", "Gold"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A graceful ivory canvas layered with warm cream and soft gray, defined by elegant, soft long veining with whisper-brown accents for a luminous, timeless elegance.",
    main: "4062-Full-Slab-Scaled-556x930.jpg",
    images: ["4062-Full-Slab-Scaled-556x930.jpg", "4062-Detail-1-Scaled.jpg", "4062-Detail-2-Scaled.jpg", "4062-Detail-3-Scaled.jpg", "4062-Full-Slab-Scaled.jpg"]
  },
  {
    slug: "tce-1219-gardenia",
    name: "TCE 1219 Gardenia",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot; / 118&quot; x 63&quot;",
    description: "A sleek white canvas with very subtle and delicate light veins, exuding modern sophistication.",
    main: "1219-detail-556x930.jpg",
    images: ["1219-detail-556x930.jpg", "1219-detail.jpg", "1219.jpg"]
  },
  {
    slug: "tce-1504-pure-grey",
    name: "TCE 1504 Pure Grey",
    style: ["Solid"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "118&quot; x 63&quot;",
    description: "A timeless, classic, solid soft grey shade with fine speckling, embodying a minimalist aesthetic with its pure, plain elegance, perfect for understated sophistication.",
    main: "1-3.jpg",
    images: ["1-3.jpg", "1504.jpg", "1504_detail-556x930.jpg", "1504_detail.jpg", "2-3.jpg"]
  },
  {
    slug: "tce-1538-electric-red",
    name: "TCE 1538 Electric Red",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Vibrant"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A striking, ultra-saturated red that commands attention. Electric Red delivers vibrant energy and modern confidence — a statement surface designed for bold spaces and unforgettable impressions.",
    main: "1538-Detail-VS-Scaled.jpg",
    images: ["1538-Detail-VS-Scaled.jpg", "1538-Full-Slab-VS-Scaled.jpg"]
  },
  {
    slug: "tce-1560-slate-grey",
    name: "TCE 1560 Slate Grey",
    style: ["Solid"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "118&quot; x 63&quot;",
    description: "A deep and dramatic gray hue, infusing any space with depth and intrigue.",
    main: "1560-detail-556x930.jpg",
    images: ["1560-detail-556x930.jpg", "1560-detail.jpg", "1560-full-slab.jpg", "1560-render-1-overview-scaled.jpg", "1560-render-2-scaled.jpg"]
  },
  {
    slug: "tce-1565-moss-green",
    name: "TCE 1565 Moss Green",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Vibrant"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "118&quot; x 63&quot;",
    description: "A vibrant green countertop material imbued with subtle sparkles, radiating warmth and energy, ideal for enhancing the ambiance of bars and restaurants. This is a discontinued color on clearance with limited stock.",
    main: "1565_L-556x614.jpg",
    images: ["1565_L-556x614.jpg", "1565_L.jpg"]
  },
  {
    slug: "tce-1607-pacific-grey",
    name: "TCE 1607 Pacific Grey",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot; / 118&quot; x 63&quot;",
    description: "A serene grey with subtle marbling, reminiscent of a tranquil sea mist settling over the vast Pacific.",
    main: "1607-detail-2-556x930.jpg",
    images: ["1607-detail-2-556x930.jpg", "1607-detail-2.jpg", "1607.jpg"]
  },
  {
    slug: "tce-1674-baltic-brown",
    name: "TCE 1674 Baltic Brown",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Brown"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "118&quot; x 63&quot;",
    description: "A robust earth-toned base richly peppered with darker granules, conveying the enduring strength and beauty of Baltic landscapes. This is a discontinued color on clearance with limited stock.",
    main: "674-556x662.jpg",
    images: ["674-556x662.jpg", "674.jpg"]
  },
  {
    slug: "tce-1902-simple-stream",
    name: "TCE 1902 Simple Stream",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A minimalist white canvas gracefully mapped with slender, meandering lines, evoking the purity of a gently flowing stream.",
    main: "14-scaled.jpg",
    images: ["14-scaled.jpg", "15-scaled.jpg", "1902-1-556x930.jpg", "1902-1.jpg", "1902-detail.jpg"]
  },
  {
    slug: "tce-2011-cream-nougat",
    name: "TCE 2011 Cream Nougat",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Cream", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A delightful cream base with subtle speckling, akin to the smooth texture and sweet allure of classic nougat.",
    main: "2011-556x600.jpg",
    images: ["2011-556x600.jpg", "2011.jpg"]
  },
  {
    slug: "tce-2012-speckled-cream",
    name: "TCE 2012 Speckled Cream",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Cream", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A creamy base flecked with a constellation of speckles, reflecting the warm, inviting feel of a sunlit pebble beach.",
    main: "2012_Large-556x604.jpg",
    images: ["2012_Large-556x604.jpg", "2012_Large.jpg"]
  },
  {
    slug: "tce-2013-crystal-frost",
    name: "TCE 2013 Crystal Frost",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A crisp white canvas imbued with delicate white and crystalline speckles, suggesting a fresh, early morning frost on a clear day.",
    main: "2013.jpg",
    images: ["2013.jpg", "2013_detail-556x930.jpg", "2013_detail.jpg"]
  },
  {
    slug: "tce-2014-jet-black",
    name: "TCE 2014 Jet Black",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A deep, enigmatic black surface with a plain black speckles, presenting a sleek and sophisticated backdrop for modern designs.",
    main: "TCE2014-556x637.jpg",
    images: ["TCE2014-556x637.jpg", "TCE2014.jpg"]
  },
  {
    slug: "2015-starry-night",
    name: "TCE 2015 Starry Night",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "An abyssal black canvas speckled with miniature twinkling silvery flecks, capturing the infinite wonder of a clear, star-studded sky.",
    main: "2015-Detail-556x930.jpg",
    images: ["2015-Detail-556x930.jpg", "2015-Detail.jpg", "2015.jpg"]
  },
  {
    slug: "tce-2016-crystal-grey",
    name: "TCE 2016 Crystal Grey",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A cool grey base interlaced with subtle crystal-like fragments, offering a sleek and refined aesthetic.",
    main: "2016-detail-1-556x930.jpg",
    images: ["2016-detail-1-556x930.jpg", "2016-detail-1.jpg", "2016.jpg"]
  },
  {
    slug: "tce-2017-crystal-black",
    name: "TCE 2017 Crystal Black",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A deep black canvas speckled with medium sized, bright, crystalline specks, offering a luxurious and dynamic finish.",
    main: "2017-detail-3-556x930.jpg",
    images: ["2017-detail-3-556x930.jpg", "2017-detail-3.jpg", "2017.jpg"]
  },
  {
    slug: "tce-2019-crystal-white",
    name: "TCE 2019 Crystal White",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A frosty white canvas adorned with shimmering, crystal-like speckles, epitomizing the timeless elegance of the crystal collection.",
    main: "2013.jpg",
    images: ["2013.jpg", "2019_detail-556x930.jpg", "2019_detail.jpg", "TCE1012effect.jpg"]
  },
  {
    slug: "tce-2020-butter-white",
    name: "TCE 2020 Butter White",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Cream"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A smooth, creamy white surface with a fine speckled pattern, conveying warmth and simplicity with an elegant finish.",
    main: "2020-556x550.jpg",
    images: ["2020-556x550.jpg", "2020.jpg"]
  },
  {
    slug: "tce-2026-crystal-mist",
    name: "TCE 2026 Crystal Mist",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A soft, light grey hue adorned with delicate crystalline speckles, gently infused with a subtle hint of warmth, evoking a serene and inviting atmosphere.",
    main: "2026-detail-1-556x930.jpg",
    images: ["2026-detail-1-556x930.jpg", "2026-detail-1.jpg", "2026.jpg"]
  },
  {
    slug: "tce-2031-crystal-khaki",
    name: "TCE 2031 Crystal Khaki",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Brown", "Cream"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "Featuring a khaki-toned backdrop with a crystal-textured finish, this surface exudes understated elegance with a hint of natural charm. This is a discontinued color on clearance with limited stock.",
    main: "2031-556x600.jpg",
    images: ["2031-556x600.jpg", "2031.jpg"]
  },
  {
    slug: "tce-2032-multi-grey",
    name: "TCE 2032 Multi Grey",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A sleek grey base intricately textured with black and white crystal patterns, offering a modern yet timeless allure. This is a discontinued color on clearance with limited stock.",
    main: "2032-556x930.jpg",
    images: ["2032-556x930.jpg", "2032.jpg"]
  },
  {
    slug: "tce-2033-multi-rust",
    name: "TCE 2033 Multi Rust",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: [],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A pristine white canvas adorned with crystalline formations in rusty brown with a subtle grey undertone, adding depth and character. This is a discontinued color on clearance with limited stock.",
    main: "2033_Large-556x613.jpg",
    images: ["2033_Large-556x613.jpg", "2033_Large.jpg"]
  },
  {
    slug: "tce-2034-multi-taro",
    name: "TCE 2034 Multi Taro",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: [],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A cozy white canvas adorned with a mesmerizing blend of crystal formations, light purple hues, and grey patterns, evoking a sense of comfort and sophistication. This is a discontinued color on clearance with limited stock.",
    main: "2034_Large-556x613.jpg",
    images: ["2034_Large-556x613.jpg", "2034_Large.jpg"]
  },
  {
    slug: "tce-2036-multi-panda",
    name: "TCE 2036 Multi Panda",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: [],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A white background peppered with scattered spots of deep black and crystalline speckles. This is a discontinued color on clearance with limited stock.",
    main: "2036_detail-556x930.jpg",
    images: ["2036_detail-556x930.jpg", "2036_detail.jpg"]
  },
  {
    slug: "tce-2037-multi-light",
    name: "TCE 2037 Multi Light",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A luminous white canvas punctuated by light gray and white speckles, imparting a subtle yet enchanting radiance to any space. This is a discontinued color with limited stock (Except for Laval, QC).",
    main: "2037.jpg",
    images: ["2037.jpg", "2037_detail_1.jpg", "2037_detail_2-556x930.jpg", "2037_detail_2.jpg"]
  },
  {
    slug: "tce-2038-classic-calacatta",
    name: "TCE 2038 Classic Calacatta",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A timeless quartz pattern inspired by the beauty of calacatta marble, featuring elegant veining and subtle warmth for a luxurious touch to any space.",
    main: "17-scaled.jpg",
    images: ["17-scaled.jpg", "18-scaled.jpg", "2038-Detail-VS-Scaled-2.jpg", "2038-Detail-VS-Scaled.jpg", "2038-Full-Slab-VS-Scaled.jpg"]
  },
  {
    slug: "tce-2040-vivid-stream",
    name: "TCE 2040 Vivid Stream",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "Bold electric veins against a luminous white background, infuses spaces with dramatic contrast and versatile personality, complementing both classic and contemporary aesthetics.",
    main: "2040-556x930.jpg",
    images: ["2040-556x930.jpg", "2040-1.jpg", "2040-2.jpg", "2040-detail.jpg", "2040.jpg"]
  },
  {
    slug: "tce-2041-striking-stream",
    name: "TCE 2041 Striking Stream",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A bold grey stream meandering across a pristine white background, punctuated by sporadic spots, creating a captivating and dynamic visual narrative.",
    main: "2041-1.jpg",
    images: ["2041-1.jpg", "2041-2.jpg", "2041-556x930.jpg", "2041-detail.jpg", "2041.jpg"]
  },
  {
    slug: "tce-2042-calacatta-extra",
    name: "TCE 2042 Calacatta Extra",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "Serene white expanse accentuated by long, medium grey streams reminiscent of majestic mountain ranges, embodying timeless natural beauty.",
    main: "2042-1.jpg",
    images: ["2042-1.jpg", "2042-2.jpg", "2042-556x930.jpg", "2042-Detail.jpg", "2042.jpg"]
  },
  {
    slug: "2045-calacatta-lux",
    name: "TCE 2045 Calacatta Lux",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A crisp super-white background with subtle burnt orange and light gray veining, inspired by classic calacatta marble, adding elegance and timeless beauty to any space.",
    main: "2045-Detail-2-VS-Scaled.jpg",
    images: ["2045-Detail-2-VS-Scaled.jpg", "2045-Detail-VS-Scaled.jpg", "2045-Full-Slab-VS-Scaled.jpg"]
  },
  {
    slug: "tce-2046-marquina",
    name: "TCE 2046 Marquina",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A refined black background with clean, crisp white veins and delicate thinner veins, inspired by the timeless elegance of Black Calacatta Marquina marble.",
    main: "2046-Detail.jpg",
    images: ["2046-Detail.jpg", "2046-Full-Slab-Scaled.jpg"]
  },
  {
    slug: "tce-9001-pure-white-2",
    name: "TCE 4001 Pure White",
    style: ["Solid"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "The classic pure white, emblematic of timeless elegance, effortlessly complementing all styles with its classic and versatile appeal.",
    main: "9001-556x930.jpg",
    images: ["9001-556x930.jpg", "9001.jpg"]
  },
  {
    slug: "tce-4002-ivory-white",
    name: "TCE 4002 Ivory White",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A tranquil white backdrop adorned with subtle and delicate crystal formations, evoking the gentle whisper of sea foam on a serene shoreline.",
    main: "4002.jpg",
    images: ["4002.jpg", "4002_detail-556x930.jpg", "4002_detail.jpg"]
  },
  {
    slug: "tce-4004-ivory-nougat",
    name: "TCE 4004 Ivory Nougat",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Cream", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "An ivory-hued canvas adorned with classic shell-like speckles, reminiscent of the natural charm and warmth of classic nougat, offering a timeless elegance to any space.",
    main: "4004-detail-556x930.jpg",
    images: ["4004-detail-556x930.jpg", "4004-detail.jpg", "4004.jpg"]
  },
  {
    slug: "tce-4005-carrara-cloud",
    name: "TCE 4005 Carrara Cloud",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A serene ivory-white canvas delicately veiled with a grey cloud pattern, evoking a sense of tranquility and grace.",
    main: "16-1-scaled.jpg",
    images: ["16-1-scaled.jpg", "4005-Full-Slab.jpg", "4005-Overview.jpg", "4005-detail-556x930.jpg", "4005-detail.jpg", "4005-slides.jpg"]
  },
  {
    slug: "tce-4006-organic-grey",
    name: "TCE 4006 Organic Grey",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A grey background featuring subtle, water-like patterns in light grey, reminiscent of natural fluidity and organic beauty.",
    main: "4006-2.jpg",
    images: ["4006-2.jpg", "4006-Detail-556x930.jpg", "4006-Detail.jpg", "4006.jpg"]
  },
  {
    slug: "tce-4018-soft-haze",
    name: "TCE 4018 Soft Haze",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A serene white background delicately accented by faint, gentle grey streams, exuding a subtle and ethereal beauty reminiscent of a gentle mist.",
    main: "4018-1.jpg",
    images: ["4018-1.jpg", "4018-2.jpg", "4018-Detail-2-556x930.jpg", "4018-Detail-2.jpg"]
  },
  {
    slug: "tce-4019-reflective-scatter",
    name: "TCE 4019 Reflective Scatter",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A striking black background adorned with reflective speckles, offering a reflective and dynamic aesthetic reminiscent of scattered starlight. This is a discontinued color on clearance with limited stock.",
    main: "4019-detail-1-556x930.jpg",
    images: ["4019-detail-1-556x930.jpg", "4019-detail-1.jpg", "4019.jpg"]
  },
  {
    slug: "tce-4020-reflective-grey",
    name: "TCE 4020 Reflective Grey",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A sleek grey background embellished with bold reflective speckles, creating a reflective and sophisticated ambiance reminiscent of polished stone. This is a discontinued color on clearance with limited stock.",
    main: "4020-Detail-556x930.jpg",
    images: ["4020-Detail-556x930.jpg", "4020-Detail.jpg", "4020.jpg"]
  },
  {
    slug: "tce-4021-reflective-black",
    name: "TCE 4021 Reflective Black",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["Black"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A deep black background enhanced by reflective and black speckles, offering a reflective and captivating allure reminiscent of a starry night sky. This is a discontinued color on clearance with limited stock.",
    main: "4021-1.jpg",
    images: ["4021-1.jpg", "4021-Detail-1-556x930.jpg", "4021-Detail-1.jpg"]
  },
  {
    slug: "tce-4022-lagoon",
    name: "TCE 4022 Lagoon",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A pristine white background adorned with three river-like grey streams, creating a tranquil and serene ambiance reminiscent of a secluded lagoon.",
    main: "4022-556x930.jpg",
    images: ["4022-556x930.jpg", "4022-detail.jpg", "4022.jpg", "5-scaled.jpg", "6-scaled.jpg"]
  },
  {
    slug: "tce-4023-estuary",
    name: "TCE 4023 Estuary",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A pure white background with grey streams extending from the edges to the center, resembling the convergence of rivers in a tranquil estuary.",
    main: "20-scaled.jpg",
    images: ["20-scaled.jpg", "4023-1-556x930.jpg", "4023-1.jpg", "4023-2.jpg", "4023-detail-2.jpg"]
  },
  {
    slug: "tce-4024-carrara-bianca",
    name: "TCE 4024 Carrara Bianca",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A pristine white background with delicate, shallow grey veins, capturing the timeless beauty and elegance of carrara marble.",
    main: "4024-1.jpg",
    images: ["4024-1.jpg", "4024-2.jpg", "4024-detail-556x930.jpg", "4024-detail.jpg", "4024.jpg"]
  },
  {
    slug: "tce-4025-carrara-crema",
    name: "TCE 4025 Carrara Crema",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["Cream"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "Enchants with its warm yellow undertones, evoking the sweetness of golden honey, intertwined with graceful veining, infusing spaces with an air of refined luxury.",
    main: "3.jpg",
    images: ["3.jpg", "4.jpg", "4025-detail-556x930.jpg", "4025-detail.jpg", "4025.jpg"]
  },
  {
    slug: "tce-4026-carrara-bruno",
    name: "TCE 4026 Carrara Bruno",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["Brown"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A delectable blend of rich brown undertones reminiscent of sweet toffee, accentuated by creamy veins that add a touch of elegance and warmth to any environment.",
    main: "18-scaled.jpg",
    images: ["18-scaled.jpg", "19-scaled.jpg", "4026-detail-1-556x930.jpg", "4026-detail-1.jpg", "4026.jpg"]
  },
  {
    slug: "tce-4028-ice-river",
    name: "TCE 4028 Ice River",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A pristine white background with grey veins arranged diagonally and in artistic parallel, reminiscent of the graceful flow of icy rivers.",
    main: "4028-detail-2.jpg",
    images: ["4028-detail-2.jpg", "4028-ps-3-556x930.jpg", "4028-ps-3.jpg", "6-1.jpg", "7-1.jpg", "TCE4028effect.jpg"]
  },
  {
    slug: "tce-4029-calacatta-max",
    name: "TCE 4029 Calacatta Max",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Delicate grey veins resembling rugged mountains and rocks on a pristine white background, echoing the timeless beauty of calacatta marble.",
    main: "4029-Detail.jpg",
    images: ["4029-Detail.jpg", "4029-ps-556x930.jpg", "4029.jpg", "8-1.jpg", "9.jpg"]
  },
  {
    slug: "tce-4030-glacier",
    name: "TCE 4030 Glacier",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A white background with very thin veins arranged in a zigzag pattern, reminiscent of sharp ice peaks towering like glaciers.",
    main: "10-scaled.jpg",
    images: ["10-scaled.jpg", "11-scaled.jpg", "4030-556x930.jpg", "4030-detail-2.jpg", "4030.jpg"]
  },
  {
    slug: "tce-4031-calacatta-forest",
    name: "TCE 4031 Calacatta Forest",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A white background with veins varying in thickness, resembling the intricate branches of a forest, evoking the natural beauty of Calacatta marble.",
    main: "TCE4031-556x930.jpg",
    images: ["TCE4031-556x930.jpg", "4033-Detail.jpg", "TCE4031.jpg", "TCE4031effect.jpg"]
  },
  {
    slug: "tce-4032-calacatta-flow",
    name: "TCE 4032 Calacatta Flow",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A white background with grey veins, reminiscent of flowing rock formations, capturing the dynamic beauty of Calacatta marble.",
    main: "12-1.jpg",
    images: ["12-1.jpg", "13-1.jpg", "4032-Detail-2.jpg", "TCE4032-ps-556x930.jpg", "TCE4032-ps.jpg"]
  },
  {
    slug: "tce-4033-winter-whisper",
    name: "TCE 4033 Winter Whisper",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "A duo-toned white background with softly blurred, faint grey lines, resembling the gentle and hazy ambiance of falling snowflakes.",
    main: "TCE4033-556x930.jpg",
    images: ["TCE4033-556x930.jpg", "4033-1.jpg", "4033-2.jpg", "4033-detail-1.jpg", "TCE4033.jpg"]
  },
  {
    slug: "tce-4034-origin",
    name: "TCE 4034 Origin",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A duo-toned white background with organic thin veins, resembling granules flowing freely, creating a dynamic and organic aesthetic.",
    main: "4034-556x930.jpg",
    images: ["4034-556x930.jpg", "13-scaled.jpg", "14-scaled.jpg", "4034-scaled.jpg"]
  },
  {
    slug: "tce-4035-blossom",
    name: "TCE 4035 Blossom",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2cm / 3 cm",
    size: "126” x 63”",
    description: "A white background with sparse granular-like thin grey veins, evoking the delicate beauty of blossoms blooming in spring.",
    main: "TCE4035_edited-556x930.jpg",
    images: ["TCE4035_edited-556x930.jpg", "TCE4035_edited-scaled.jpg", "TCE4035effect.jpg"]
  },
  {
    slug: "tce-4036-tranquility",
    name: "TCE 4036 Tranquility",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Soft, pale grey veins running parallel on a pristine white background, evoking a sense of serene calmness and tranquility.",
    main: "TCE_4036-556x930.jpg",
    images: ["TCE_4036-556x930.jpg", "1-1-scaled.jpg", "2-1-scaled.jpg", "TCE_4036-scaled.jpg"]
  },
  {
    slug: "tce-4037-misty-arabescato",
    name: "TCE 4037 Misty Arabescato",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "An elegant, light gray hue inspired by arabescato marble, infusing depth and drama into any space.",
    main: "4037-556x930.jpg",
    images: ["4037-556x930.jpg", "4037-Detail.jpg", "4037.jpg", "7-scaled.jpg", "8-scaled.jpg"]
  },
  {
    slug: "tce-4038-charcoal-arabescato",
    name: "TCE 4038 Charcoal Arabescato",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A bold, deep gray hue, echoing the elegance of arabescato marble, infusing spaces with depth and drama.",
    main: "4038-556x930.jpg",
    images: ["4038-556x930.jpg", "4038-Detail.jpg", "4038.jpg", "TCE4038effect.jpg"]
  },
  {
    slug: "tce-4039-golden-flow",
    name: "TCE 4039 Golden Flow",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["Gold", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A radiant golden flow on a pure white background, exuding warmth, luxury, and elegance of natural calacatta marble.",
    main: "4039-556x930.jpg",
    images: ["4039-556x930.jpg", "4039-Detail.jpg", "4039.jpg", "TCE4039effect.jpg"]
  },
  {
    slug: "tce-4040-arctic-flow",
    name: "TCE 4040 Arctic Flow",
    style: ["Veined"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A shimmering arctic silver flow against a pristine white background, offering a sleek and sophisticated aesthetic that resembles natural calacatta marble.",
    main: "16-scaled.jpg",
    images: ["16-scaled.jpg", "4040-556x930.jpg", "4040-Detail-2.jpg", "4040.jpg"]
  },
  {
    slug: "tce-4041-tundra",
    name: "TCE 4041 Tundra",
    style: ["Veined", "Patterned"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A white background with horizontal bands of soft, muted grey patterns, reminiscent of the gentle ripples of tundra.",
    main: "11-scaled.jpg",
    images: ["11-scaled.jpg", "12-scaled.jpg", "4041-Detail-556x930.jpg", "4041-Detail.jpg", "TCE4041-1-scaled.jpg"]
  },
  {
    slug: "tce-4050-deep-concrete",
    name: "TCE 4050 Deep Concrete",
    style: ["Patterned"],
    finish: ["Leathered"],
    colours: ["Black", "Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Drawing inspiration from aged concrete, this color exudes a worn, dark grey tone with subtle white highlights, capturing the essence of urban sophistication.",
    main: "4050-small-1.jpg",
    images: ["4050-small-1.jpg", "4050_detail-small-1-556x930.jpg", "4050_detail-small-1.jpg", "TCE4050effect.jpg"]
  },
  {
    slug: "tce-4051-light-concrete",
    name: "TCE 4051 Light Concrete",
    style: ["Patterned"],
    finish: ["Leathered"],
    colours: ["Black", "Grey"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "Reflecting the weathered charm of cement, this color boasts a light grey base with hints of white and warmth, adding an industrial edge to any space.",
    main: "4051-small.jpg",
    images: ["4051-small.jpg", "4051_detail-small-556x930.jpg", "4051_detail-small.jpg"]
  },
  {
    slug: "tce-6002-spring-sky",
    name: "TCE 6002 Spring Sky",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "118&quot; x 63&quot;",
    description: "A minimalist design featuring a white background with delicate, narrow black lines forming a subtle pattern.",
    main: "6002-Detail-556x930.jpg",
    images: ["6002-Detail-556x930.jpg", "6002-pts2.jpg", "6002.jpg"]
  },
  {
    slug: "tce-6024-linen-swirl",
    name: "TCE 6024 Linen Swirl",
    style: ["Patterned"],
    finish: ["Polished"],
    colours: ["Cream", "White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126” x 63”",
    description: "A serene design featuring a delicate swirl of creamy floral motifs against a pristine white backdrop.",
    main: "6024-Detail-2-556x930.jpg",
    images: ["6024-Detail-2-556x930.jpg", "6024-Detail-2.jpg", "6024.jpg", "7-scaled.jpg", "8-scaled.jpg"]
  },
  {
    slug: "tce-8003-icy-mist",
    name: "TCE 8003 Icy Mist",
    style: ["Speckled"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "An pristine composition of icy white tones, delicately adorned with miniature crystalline speckles, echoing the serene essence of an icy mist.",
    main: "8003.jpg",
    images: ["8003.jpg", "8003_detail-556x930.jpg", "8003_detail.jpg"]
  },
  {
    slug: "tce-9001-pure-white",
    name: "TCE 9001 Pure White",
    style: ["Solid"],
    finish: ["Polished"],
    colours: ["White"],
    bookmatch: "Not Available",
    thickness: "2 cm / 3 cm",
    size: "126&quot; x 63&quot;",
    description: "The classic pure white, emblematic of timeless elegance, effortlessly complementing all styles with its classic and versatile appeal.",
    main: "9001-556x930.jpg",
    images: ["9001-556x930.jpg", "9001-CRender-1.jpg", "9001-CRender-2.jpg", "9001.jpg"]
  },
];

/* ---------- New-arrival flags (from the source site listing) ---------- */
var NEW_SLUGS = ["new-tce-4045-antico","tce-1220-carrara-velo","tce-1221-pebble-white","tce-1516-absolute-grey","tce-1518-pure-black","tce-2028-crystal-mist-ii","tce-2049-calacatta-dorato","tce-2050-nero-dorato","tce-2051-calacatta-venato","tce-2052-calacatta-aurora","tce-4042-seraphina-oro","tce-4043-luna-grigio","tce-4044-solara","tce-4046-statuario-grigio","tce-4047-bianco-oro","tce-4048-bianco-blu","tce-4049-silver-coast","tce-4052-natural-cream","tce-4060-botticino-crema","tce-4061-nuvolato-grigio","tce-4062-dolce-crema","tce-5600-calacatta-seta","tce-5601-taj-dune","tce-5602-travertino-classico"];
PRODUCTS.forEach(function (p) { p.isNew = NEW_SLUGS.indexOf(p.slug) !== -1; });

/* ---------- Shared helpers ---------- */
function escHtml(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function imgSrc(stone, file) {
  return 'images/products/' + encodeURIComponent(stone.name) + '/' + encodeURIComponent(file);
}

function stoneBySlug(slug) {
  return PRODUCTS.find(p => p.slug === slug) || null;
}

function primaryStyle(stone) {
  return stone.style && stone.style.length ? stone.style[0] : '—';
}

function primaryFinish(stone) {
  return stone.finish && stone.finish.length ? stone.finish[0] : '—';
}

/* ---------- Header scroll + mobile menu ---------- */
function initChrome() {
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }
  var path = location.pathname.split('/').pop().toLowerCase();
  if (path === '') path = 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    var href = a.getAttribute('href') || '';
    var target = href.split('#')[0].split('?')[0];
    if (target === path || (path === 'index.html' && target === '')) {
      a.classList.add('active');
    }
  });
}

/* ---------- Modal (shared) ---------- */
var modalOverlay = null;
var lightbox = null;

function ensureModal() {
  if (modalOverlay) return;
  modalOverlay = document.createElement('div');
  modalOverlay.className = 'modal-overlay';
  modalOverlay.setAttribute('role', 'dialog');
  modalOverlay.setAttribute('aria-modal', 'true');
  modalOverlay.innerHTML = '<div class="modal" role="document"><button class="modal-close" aria-label="Close">&times;</button><div class="modal-inner"><div class="modal-media"><img class="hero-img" alt=""><div class="thumbs"></div></div><div class="modal-info"></div></div></div>';
  document.body.appendChild(modalOverlay);
  modalOverlay.addEventListener('click', function (e) {
    if (e.target === modalOverlay) closeModal();
  });
  modalOverlay.querySelector('.modal-close').addEventListener('click', closeModal);
  lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button><img alt="">';
  document.body.appendChild(lightbox);
  lightbox.addEventListener('click', function (e) {
    if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { closeModal(); closeLightbox(); }
  });
}

function openModal(slug) {
  ensureModal();
  var stone = stoneBySlug(slug);
  if (!stone) return;
  var hero = modalOverlay.querySelector('.hero-img');
  var thumbs = modalOverlay.querySelector('.thumbs');
  var info = modalOverlay.querySelector('.modal-info');

  hero.alt = stone.name + ' — main image';
  hero.src = imgSrc(stone, stone.images[0]);
  hero.style.display = 'block';

  thumbs.innerHTML = '';
  stone.images.forEach(function (file, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = i === 0 ? 'active' : '';
    b.setAttribute('aria-label', 'View image ' + (i + 1));
    b.innerHTML = '<img src="' + imgSrc(stone, file) + '" alt="' + escHtml(stone.name) + ' image ' + (i + 1) + '" loading="lazy">';
    b.addEventListener('click', function () {
      hero.src = imgSrc(stone, file);
      hero.alt = stone.name + ' — image ' + (i + 1);
      thumbs.querySelectorAll('button').forEach(function (x, j) { x.classList.toggle('active', j === i); });
    });
    thumbs.appendChild(b);
  });

  hero.onclick = function () { openLightbox(imgSrc(stone, stone.images[0]), stone.name); };

  var colours = stone.colours && stone.colours.length ? stone.colours : ['Not tagged'];
  var styleTags = (stone.style && stone.style.length ? stone.style : ['—']).map(function (s) { return '<span>' + escHtml(s) + '</span>'; }).join('');
  var colourTags = colours.map(function (c) { return '<span class="gold">' + escHtml(c) + '</span>'; }).join('');
  var finishTags = (stone.finish && stone.finish.length ? stone.finish : ['—']).map(function (f) { return '<span>' + escHtml(f) + ' finish</span>'; }).join('');

  info.innerHTML =
    '<div class="kicker">Royal Stone Countertop</div>' +
    '<h2>' + escHtml(stone.name) + '</h2>' +
    '<div class="meta">' + styleTags + colourTags + finishTags + '</div>' +
    (stone.description ? '<p class="desc">' + escHtml(stone.description) + '</p>' : '') +
    '<div class="specs">' +
      '<div>Finish<strong>' + escHtml(primaryFinish(stone)) + '</strong></div>' +
      '<div>Style<strong>' + escHtml(stone.style && stone.style.length ? stone.style.join(' / ') : '—') + '</strong></div>' +
      (stone.thickness ? '<div>Thickness<strong>' + escHtml(stone.thickness) + '</strong></div>' : '') +
      (stone.size ? '<div>Size<strong>' + escHtml(stone.size) + '</strong></div>' : '') +
      (stone.bookmatch ? '<div>Book match<strong>' + escHtml(stone.bookmatch) + '</strong></div>' : '') +
    '</div>' +
    '<div class="cta-row">' +
      '<a class="btn btn-gold" href="contact.html?stone=' + encodeURIComponent(stone.name) + '">Request a Quote</a>' +
      '<a class="btn btn-outline" href="products.html">Back to Products</a>' +
    '</div>';

  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

function openLightbox(src, alt) {
  ensureModal();
  lightbox.querySelector('img').src = src;
  lightbox.querySelector('img').alt = alt || 'Stone image';
  lightbox.classList.add('open');
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.remove('open');
}

/* ---------- Products page ---------- */
var FILTERS = {
  style: ['Ultra Veined', 'Veined', 'Patterned', 'Solid', 'Speckled'],
  colour: ['Black', 'Brown', 'Cream', 'Gold', 'Grey', 'Vibrant', 'White'],
  finish: ['Leathered', 'Polished'],
};

var filterState = { style: null, colour: null, finish: null, query: '' };

function matchesFilters(stone) {
  if (filterState.style && !(stone.style || []).includes(filterState.style)) return false;
  if (filterState.finish && !(stone.finish || []).includes(filterState.finish)) return false;
  if (filterState.colour && !(stone.colours || []).includes(filterState.colour)) return false;
  if (filterState.query) {
    var q = filterState.query.toLowerCase();
    var hay = (stone.name + ' ' + stone.slug + ' ' + (stone.style || []).join(' ') + ' ' + (stone.finish || []).join(' ') + ' ' + (stone.colours || []).join(' ')).toLowerCase();
    if (hay.indexOf(q) === -1) return false;
  }
  return true;
}

function filteredProducts() {
  return PRODUCTS.filter(matchesFilters);
}

function stoneCardHTML(stone) {
  var tags = (stone.style || []).slice(0, 2).map(function (s) { return '<span class="tag">' + escHtml(s) + '</span>'; }).join('');
  if (stone.finish && stone.finish.length) tags += '<span class="tag">' + escHtml(stone.finish[0]) + '</span>';
  return '' +
    '<article class="stone-card" data-slug="' + escHtml(stone.slug) + '" tabindex="0" role="button" aria-label="View ' + escHtml(stone.name) + '">' +
      '<div class="thumb">' +
        '<img src="' + imgSrc(stone, stone.main) + '" alt="' + escHtml(stone.name) + '" loading="lazy">' +
        (stone.isNew ? '<span class="new-tag">New</span>' : '') +
        '<span class="arrow">&rarr;</span>' +
      '</div>' +
      '<div class="body">' +
        '<h3>' + escHtml(stone.name) + '</h3>' +
        '<div class="tags">' + tags + '</div>' +
      '</div>' +
    '</article>';
}

/* ---------- Products grid rendering ---------- */
function buildFilterChips(type, containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;
  var values = FILTERS[type] || [];
  var html = '<button type="button" class="chip active" data-value="">Any</button>';
  values.forEach(function (v) {
    html += '<button type="button" class="chip" data-value="' + escHtml(v) + '">' + escHtml(v) + '</button>';
  });
  container.innerHTML = html;
  container.querySelectorAll('.chip').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = btn.getAttribute('data-value') || null;
      filterState[type] = (val && val === filterState[type]) ? null : val;
      syncChips(type);
      renderProductsGrid();
    });
  });
}

function syncChips(type) {
  var container = document.getElementById(type + '-chips');
  if (!container) return;
  var current = filterState[type] || '';
  container.querySelectorAll('.chip').forEach(function (btn) {
    btn.classList.toggle('active', (btn.getAttribute('data-value') || '') === current);
  });
}

function renderProductsGrid() {
  var grid = document.getElementById('products-grid');
  if (!grid) return;
  var list = filteredProducts();
  var countEl = document.getElementById('results-count');
  if (countEl) {
    countEl.innerHTML = 'Showing <strong>' + list.length + '</strong> of ' + PRODUCTS.length + ' stones';
  }
  if (!list.length) {
    grid.innerHTML = '<div class="empty-state"><h3>No stones match</h3><p>Try a different filter or search term.</p></div>';
    return;
  }
  grid.innerHTML = list.map(stoneCardHTML).join('');
  bindCardEvents(grid);
}

function bindCardEvents(container) {
  if (!container) return;
  container.querySelectorAll('.stone-card').forEach(function (card) {
    var open = function () { openModal(card.getAttribute('data-slug')); };
    card.addEventListener('click', open);
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
    });
  });
}

function syncAllChips() {
  syncChips('style'); syncChips('colour'); syncChips('finish');
}

function initProductsPage() {
  if (!document.getElementById('products-grid')) return;
  buildFilterChips('style', 'style-chips');
  buildFilterChips('colour', 'colour-chips');
  buildFilterChips('finish', 'finish-chips');

  var searchInput = document.getElementById('search-input');
  var clearBtn = document.getElementById('search-clear');
  if (searchInput) {
    searchInput.addEventListener('input', function () {
      filterState.query = searchInput.value.trim();
      if (clearBtn) clearBtn.classList.toggle('show', filterState.query.length > 0);
      renderProductsGrid();
    });
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        searchInput.value = '';
        filterState.query = '';
        clearBtn.classList.remove('show');
        renderProductsGrid();
        searchInput.focus();
      });
    }
  }

  var resetBtn = document.getElementById('reset-filters');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      filterState = { style: null, colour: null, finish: null, query: '' };
      if (searchInput) searchInput.value = '';
      if (clearBtn) clearBtn.classList.remove('show');
      syncAllChips();
      renderProductsGrid();
    });
  }

  renderProductsGrid();
}

/* ---------- Home page: featured stones ---------- */
var FEATURED = [
  'tce-5600-calacatta-seta',
  'tce-1221-pebble-white',
  'tce-1518-pure-black',
  'tce-4042-seraphina-oro',
  'tce-9001-pure-white',
  'tce-4052-natural-cream'
];

function initHomePage() {
  var grid = document.getElementById('featured-grid');
  if (!grid) return;
  var stones = FEATURED.map(stoneBySlug).filter(Boolean);
  grid.innerHTML = stones.map(stoneCardHTML).join('');
  bindCardEvents(grid);
}

/* ---------- Contact page ---------- */
function initContactPage() {
  var form = document.getElementById('quote-form');
  if (!form) return;
  var select = document.getElementById('stone-select');
  var projectSelect = document.getElementById('project-select');
  var success = document.getElementById('form-success');
  var nameInput = document.getElementById('f-name');
  var phoneInput = document.getElementById('f-phone');
  var emailInput = document.getElementById('f-email');
  var msgInput = document.getElementById('f-msg');
  var errName = document.getElementById('err-name');
  var errPhone = document.getElementById('err-phone');
  var errEmail = document.getElementById('err-email');
  var btnGmail = document.getElementById('btn-gmail');
  var btnOutlook = document.getElementById('btn-outlook');
  var btnCopy = document.getElementById('btn-copy');
  var btnSms = document.getElementById('btn-sms');
  var btnWhatsapp = document.getElementById('btn-whatsapp');
  var copyStatus = document.getElementById('copy-status');
  var copyBox = document.getElementById('copy-box');
  var longLinkNote = document.getElementById('long-link-note');

  /* Build the stone dropdown (exact names from the products page) */
  if (select) {
    var options = ['<option value="">Choose a stone (optional)</option>'];
    PRODUCTS.forEach(function (p) {
      options.push('<option value="' + escHtml(p.name) + '">' + escHtml(p.name) + '</option>');
    });
    options.push('<option value="Other / not sure">Other / not sure</option>');
    select.innerHTML = options.join('');
    var preselect = new URLSearchParams(location.search).get('stone');
    if (preselect) {
      for (var i = 0; i < select.options.length; i++) {
        if (select.options[i].value === preselect) { select.selectedIndex = i; break; }
      }
    }
  }

  /* Estimate pass-through: fill the message box */
  var msgParam = new URLSearchParams(location.search).get('msg');
  if (msgParam && msgInput) msgInput.value = msgParam;

  function encodeBody(text) {
    return encodeURIComponent(text).replace(/%0A/g, '%0D%0A');
  }

  function fullMessage() {
    var name = (nameInput.value || '').trim();
    var phone = (phoneInput.value || '').trim();
    var email = (emailInput.value || '').trim();
    var project = projectSelect ? projectSelect.value.trim() : '';
    var stone = select ? select.value.trim() : '';
    var message = (msgInput.value || '').trim();
    return [
      'Name: ' + name,
      'Phone: ' + phone,
      'Email: ' + email,
      'Project: ' + project,
      'Stone: ' + stone,
      'Message: ' + message
    ].join('\n');
  }

  function subjectLine() {
    var name = (nameInput.value || '').trim();
    return 'Quote request from ' + (name || 'Customer');
  }

  function showError(errEl, input, msg) {
    if (errEl) { errEl.textContent = msg; errEl.classList.add('show'); }
    if (input) { input.classList.add('invalid'); input.setAttribute('aria-invalid', 'true'); }
  }

  function clearError(errEl, input) {
    if (errEl) { errEl.textContent = ''; errEl.classList.remove('show'); }
    if (input) { input.classList.remove('invalid'); input.removeAttribute('aria-invalid'); }
  }

  function validate() {
    var ok = true;
    var name = (nameInput.value || '').trim();
    var phone = (phoneInput.value || '').trim();
    var email = (emailInput.value || '').trim();
    if (!name) {
      showError(errName, nameInput, 'Please enter your name.');
      ok = false;
    } else { clearError(errName, nameInput); }
    var digits = phone.replace(/[^\d]/g, '');
    if (!phone) {
      showError(errPhone, phoneInput, 'Please enter your phone number.');
      ok = false;
    } else if (digits.length < 7 || digits.length > 15) {
      showError(errPhone, phoneInput, 'That phone number looks short — check it and try again.');
      ok = false;
    } else { clearError(errPhone, phoneInput); }
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!email) {
      showError(errEmail, emailInput, 'Please enter your email address.');
      ok = false;
    } else if (!emailOk) {
      showError(errEmail, emailInput, 'That email address looks a bit off — check it and try again.');
      ok = false;
    } else { clearError(errEmail, emailInput); }
    return ok;
  }

  function updateLinks() {
    var full = fullMessage();
    var subject = subjectLine();
    var fullBody = encodeBody(full);
    var shortMsg = [
      'Name: ' + (nameInput.value || '').trim(),
      'Phone: ' + (phoneInput.value || '').trim(),
      'Email: ' + (emailInput.value || '').trim(),
      'Project: ' + (projectSelect ? projectSelect.value.trim() : ''),
      'Stone: ' + (select ? select.value.trim() : '')
    ].join(String.fromCharCode(10));
    var long = ('mailto:' + BUSINESS_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + fullBody).length > 1800;
    var body = long ? encodeBody(shortMsg) : fullBody;
    var mailto = 'mailto:' + BUSINESS_EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + body;

    if (btnGmail) {
      btnGmail.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(BUSINESS_EMAIL) +
        '&su=' + encodeURIComponent(subject) + '&body=' + body;
    }
    if (btnOutlook) {
      btnOutlook.href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + encodeURIComponent(BUSINESS_EMAIL) +
        '&subject=' + encodeURIComponent(subject) + '&body=' + body;
    }
    if (btnSms) {
      btnSms.href = 'sms:' + BUSINESS_PHONE + '?body=' + body;
    }
    if (btnWhatsapp) {
      if (WHATSAPP_NUMBER) {
        btnWhatsapp.hidden = false;
        btnWhatsapp.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + body;
      } else {
        btnWhatsapp.hidden = true;
      }
    }
    if (longLinkNote) longLinkNote.hidden = !long;

    return { full: full, subject: subject, mailto: mailto, long: long, body: body, message: long ? shortMsg : full };
  }

  function legacyCopy(text) {
    return new Promise(function (resolve, reject) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.top = '0';
      ta.style.left = '0';
      ta.style.opacity = '0';
      ta.setAttribute('readonly', 'readonly');
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok) { resolve(); } else { reject(new Error('copy failed')); }
    });
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).catch(function () { return legacyCopy(text); });
    }
    return legacyCopy(text);
  }

  form.addEventListener('input', updateLinks);
  form.addEventListener('change', updateLinks);
  if (select) select.addEventListener('change', updateLinks);
  if (projectSelect) projectSelect.addEventListener('change', updateLinks);

  if (nameInput) nameInput.addEventListener('input', function () { clearError(errName, nameInput); });
  if (phoneInput) phoneInput.addEventListener('input', function () { clearError(errPhone, phoneInput); });
  if (emailInput) emailInput.addEventListener('input', function () { clearError(errEmail, emailInput); });

  if (btnCopy) btnCopy.addEventListener('click', function () {
    var msg = fullMessage();
    copyText(msg).then(function () {
      if (copyStatus) copyStatus.textContent = 'Copied. Paste it into an email to ' + BUSINESS_EMAIL + '.';
      if (copyBox) copyBox.hidden = true;
    }, function () {
      if (copyBox) { copyBox.textContent = msg; copyBox.hidden = false; }
      if (copyStatus) copyStatus.textContent = 'Could not copy automatically — select the text below and copy it.';
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (!validate()) {
      if (success) {
        success.className = 'form-success show';
        success.style.background = 'rgba(200, 60, 60, .14)';
        success.style.borderColor = 'rgba(200, 60, 60, .4)';
        success.style.color = '#f0a0a0';
        success.innerHTML = '<strong>Please fix the highlighted fields.</strong>';
      }
      return;
    }
    var built = updateLinks();
    if (success) {
      success.className = 'form-success show';
      success.style.background = '';
      success.style.borderColor = '';
      success.style.color = '';
      success.innerHTML = '<strong>Your email app should open now.</strong><br>Press send to reach us — or use the buttons below if nothing opened.';
    }
    window.location.href = built.mailto;
  });

  updateLinks();
}

/* ---------- Boot ---------- */
document.addEventListener('DOMContentLoaded', function () {
  initChrome();
  initHomePage();
  initProductsPage();
  initContactPage();
});
