import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js";

dotenv.config();

const products = [

  {
    name: "Air Freshener Dispenser",
    slug: "air-freshener-dispenser",
    description: "Passive air freshener dispenser designed for continuous odor control in restrooms, corridors, and commercial spaces. Compatible with gel or fan-based refills.",
    category: "Paper & Restroom Supplies",
    subCategory: "Restroom Care",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624530/WJ_Air_Freshener_Dispenser_1_qiowix.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624531/WJ_Air_Freshener_Dispenser_3_voc2mn.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624531/WJ_Air_Freshener_Dispenser_4_kcgoxo.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624531/WJ_Air_Freshener_Dispenser_2_y2uxh7.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Heavy Duty Step-on Dustpan",
    slug: "heavy-duty-step-on-dustpan",
    description: "Industrial grade jumbo dustpan with TPR lip for easy cleaning and home dusting.",
    category: "Broom & Brushes",
    subCategory: "Dustpans & Brushes",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624617/WJ_dustpan_1_xyztns.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624622/WJ_dustpan_2_dxzfc4.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624618/WJ_dustpan_3_oanpxn.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624625/WJ_dustpan_4_am3k1i.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Cleaning Brush Dustpan Set",
    slug: "cleaning-brush-dustpan-set",
    description: "Heavy duty commercial cleaning brush dustpan set, lightweight and portable with easy storage.",
    category: "Broom & Brushes",
    subCategory: "Dustpans & Brushes",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153778/Cleaning_Brush_Dustpan_Set_j8az66.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153776/Cleaning_Brush_Dustpan_Set1_akudxy.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153779/Cleaning_Brush_Dustpan_Set2_bzdffn.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Heavy Duty Shovel Pan Set",
    slug: "heavy-duty-shovel-pan-set",
    description: "Large dustpan and brush with medium to stiff bristle, perfect for outdoor yard cleaning.",
    category: "Broom & Brushes",
    subCategory: "Dustpans & Brushes",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153842/Heavy_Duty_Shovel_Pan_Set__swp4qu.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153838/Heavy_Duty_Shovel_Pan_Set1_e17l3f.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153852/Heavy_Duty_Shovel_Pan_Set3_tzaars.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153853/Heavy_Duty_Shovel_Pan_Set2_h8zaeh.png",

    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Broom and Shovel Set with Lid",
    slug: "broom-shovel-set-with-lid",
    description: "Long handle lightweight lobby broom combination with upright plastic soft hair for home, lobby, and office use.",
    category: "Broom & Brushes",
    subCategory: "Brooms & Dustpans",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153769/Broom_and_Shovel_Set_d3d9mu.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153779/Broom_and_Shovel_Set1_xm0zo6.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153762/Broom_and_Shovel_Set2_hl7rcc.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Heavy Duty Long Handled Dustpan Lobby Broom",
    slug: "long-handled-dustpan-lobby-broom",
    description: "Commercial sweep combo set with upright grips, ideal for household cleaning use.",
    category: "Broom & Brushes",
    subCategory: "Brooms & Dustpans",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153814/Dustpan_Lobby_Broom_m8bn1u.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153831/Dustpan_Lobby_Broom1_u90rw3.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153824/Dustpan_Lobby_Broom2_vwjo55.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Portable Broom and Dustpan Set",
    slug: "portable-broom-dustpan-set",
    description: "Detachable portable broom and dustpan set with long extendable handle.",
    category: "Broom & Brushes",
    subCategory: "Brooms & Dustpans",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153788/Portable_Broom_and_Dustpan_Set1_bvzozg.webp",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153810/Portable_Broom_and_Dustpan_Set4_zdgk3h.webp",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153809/Portable_Broom_and_Dustpan_Set3_cpeamu.webp",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153808/Portable_Broom_and_Dustpan_Set2_y4wqnx.webp",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Outdoor Broom Sweeper",
    slug: "outdoor-broom-sweeper",
    description: "Soft sweeping brush with stiff bristles, heavy duty garden yard patio broom for floors and surfaces.",
    category: "Broom & Brushes",
    subCategory: "Brooms",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624598/WJ_Broom_Sweeper_3_sjkzut.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624600/WJ_Broom_Sweeper_1_a6jbgg.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624599/WJ_Broom_Sweeper_2_g8lwvc.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Stainless Steel Wool",
    slug: "stainless-steel-wool",
    description: "Wholesale cleaning kitchen ball scourer made of stainless steel.",
    category: "Cleaning Consumables",
    subCategory: "Scrubbers & Pads",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153887/Stainless_Steel_Wool_ruzqwe.avif",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153887/Stainless_Steel_Wool2_m8yqrg.avif",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153887/Stainless_Steel_Wool1_te5rlv.avif",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153888/Stainless_Steel_Wool3_ud4nba.avif",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Green Scrub Pad (6x9)",
    slug: "green-scrub-pad-6x9",
    description: "Heavy duty scour pads for kitchen cleaning, household green scouring pad.",
    category: "Cleaning Consumables",
    subCategory: "Scrubbers & Pads",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153815/Green_Scrub_Pad_6x9_2_imcoev.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153804/Green_Scrub_Pad_6x9_1_niddos.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153811/Green_Scrub_Pad_6x9_3_erwqfu.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153818/Green_Scrub_Pad_6x9_jbe683.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Melamine Sponge (Magic Eraser)",
    slug: "melamine-sponge-magic-eraser",
    description: "High density pink magic sponge melamine cleaning eraser, durable wholesale option.",
    category: "Cleaning Consumables",
    subCategory: "Sponges & Erasers",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153867/Melamine_Sponge_Magic_Eraser_3_q9ektp.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153853/Melamine_Sponge_Magic_Eraser_2_b9uqkt.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153867/Melamine_Sponge_Magic_Eraser_1_ijyzlu.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153866/Melamine_Sponge_Magic_Eraser_nrymyg.png"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Floor Squeegee (22 Foam)",
    slug: "floor-squeegee-22foam",
    description: "Comfortable grip handle with hanging hook, hand mini floor squeegee.",
    category: "Floor Care & Maintenance",
    subCategory: "floor Cleaning",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624823/WJ_Floor_Squeegee_22_Foam_1_j2fqr8.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624782/WJ_Floor_Squeegee_22_Foam_2_zmcegj.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624824/WJ_Floor_Squeegee_22_Foam_3_byrlsz.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Window Squeegee (12\")",
    slug: "window-squeegee-12",
    description: "Comfortable grip handle with hanging hook, hand mini window squeegee.",
    category: "Window & High-Reach Cleaning",
    subCategory: "Window Cleaning",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624654/WJ_Window_Squeegee_3_jzcs57.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624682/WJ_Window_Squeegee_2_d8icrv.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624674/WJ_Window_Squeegee_1_qd4frz.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Window Squeegee (18\")",
    slug: "window-squeegee-18",
    description: "All-purpose window squeegee with rubber replacement for shower, glass door, and car windshield.",
    category: "Window & High-Reach Cleaning",
    subCategory: "Window Cleaning",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624669/WJ_Window_Squeegee_1_qjp921.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624686/WJ_Window_Squeegee_2_yt5dmm.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624672/WJ_Window_Squeegee_3_rl93ji.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624692/WJ_Window_Squeegee_4_dptntu.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Putty Knife / Scraper (3\")",
    slug: "putty-knife-scraper-3",
    description: "Multi-function construction hand tool putty knife scraper with TPR handle.",
    category: "Window & High-Reach Cleaning",
    subCategory: "Scrapers",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153834/Putty_Knife___Scraper2_j3egxi.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153829/Putty_Knife___Scraper3_ey5b96.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153822/Putty_Knife___Scraper_ti7osz.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153828/Putty_Knife___Scraper1_f5rtpy.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Mop Bucket & Wringer (35qt)",
    slug: "mop-bucket-wringer-35qt",
    description: "36L commercial cleaning bucket with side press, yellow plastic floor cleaning squeeze mop bucket and wringer.",
    category: "Mopping Systems",
    subCategory: "Mopping Equipment",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153874/Mop_Bucket_Wringer4_xjwog6.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153866/Mop_Bucket_Wringer2_jdb0we.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153868/Mop_Bucket_Wringer3_uqwsru.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153862/Mop_Bucket_Wringer_jucwxi.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153873/Mop_Bucket_Wringer1_sbo4xp.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Aluminum Mop Handle",
    slug: "aluminum-mop-handle",
    description: "Different size brooms wholesale stick, mop stick, broom handle.",
    category: "Mopping Systems",
    subCategory: "Mopping Equipment",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624584/WJ_Aluminum_Mop_Handle_2_cieswq.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624583/WJ_Aluminum_Mop_Handle_1_b6v4ay.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Floor Flat Mop with Stainless Steel Telescopic Handle",
    slug: "floor-flat-mop-telescopic-handle",
    description: "Professional dry floor flat mop with stainless steel telescopic handle and washable microfiber chenille refill pad.",
    category: "Mopping Systems",
    subCategory: "Mopping Equipment",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153797/Floor_Flat_Mop_with_Stainless_Steel_Telescopic_Handle4_nfpgx6.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153788/Floor_Flat_Mop_with_Stainless_Steel_Telescopic_Handle3_xjv4us.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153794/Floor_Flat_Mop_with_Stainless_Steel_Telescopic_Handle1_tncx6i.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153786/Floor_Flat_Mop_with_Stainless_Steel_Telescopic_Handle_fvznne.png"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Counter Brush",
    slug: "counter-brush",
    description: "Home use plastic counter carpet bed dust cleaning brush.",
    category: "Cleaning Consumables",
    subCategory: "Brushes",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153782/Counter_Brush1_ychgbb.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153783/Counter_Brush_ntfvjh.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153776/Cleaning_Brush_Dustpan_Set1_akudxy.png"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Grout Brush (V-Shape)",
    slug: "grout-brush-v-shape",
    description: "4-in-1 V-shape kitchen tile floor gap scrubber brush.",
    category: "Cleaning Consumables",
    subCategory: "Brushes",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153804/Grout_Brush_V-Shape_pfjf7n.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153833/Grout_Brush_V-Shape_2_kip0wu.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153807/Grout_Brush_V-Shape_1_e9amls.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153856/Grout_Brush_V-Shape_3_gc2cxn.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Flexible High Duster Wand",
    slug: "flexible-high-duster-wand",
    description: "Long extension wand microfiber feather retractable flexible duster.",
    category: "Window & High-Reach Cleaning",
    subCategory: "Dusters",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153795/Flexible_High_Duster_Wand2_p8s2eu.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153787/Flexible_High_Duster_Wand3_nno56c.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153789/Flexible_High_Duster_Wand_y3nuzi.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153797/Flexible_High_Duster_Wand1_q32qzx.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Lambswool Duster",
    slug: "lambswool-duster",
    description: "Durable flexible telescoping handle soft scalable microfiber cleaning feather static lambswool duster.",
    category: "Window & High-Reach Cleaning",
    subCategory: "Dusters",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153841/Lambswool_Duster_ozgfdg.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153857/Lambswool_Duster3_uxryec.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153847/Lambswool_Duster1_lxp6is.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153853/Lambswool_Duster2_uiogjv.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Door Stop (Large Wedge)",
    slug: "door-stop-large-wedge",
    description: "Large wedge door stopper for commercial and residential use.",
    category: "Safety, Signage & Accessories",
    subCategory: "Door Accessories",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153809/Door_Stop1_g8izrj.avif",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153807/Door_Stop_nh6m5w.avif",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153811/Door_Stop3_vvmyis.avif",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153809/Door_Stop2_ruy48r.avif",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Razor Scraper (4\")",
    slug: "razor-scraper-4",
    description: "Hand clean resin razor scraper with metal blades.",
    category: "Cleaning Consumables",
    subCategory: "Scrapers",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153835/Razor_Scraper_i7bxln.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153878/Razor_Scraper1_evwq4t.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153883/Razor_Scraper2_eolv2r.png",

    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Nitrile Gloves (Black)",
    slug: "nitrile-gloves-black",
    description: "100% nitrile gloves, latex-free black nitrile gloves for barber, tattoo shop and general use.",
    category: "Personal Protective Equipment",
    subCategory: "Gloves",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153872/Nitrile_Gloves_aw6x8x.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153885/Nitrile_Gloves1_gsbfe5.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153874/Nitrile_Gloves3_udwoyx.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153875/Nitrile_Gloves2_ly42ye.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Shoe Covers (Blue)",
    slug: "shoe-covers-blue",
    description: "OEM disposable plastic blue shoe cover overshoes, LDPE rain visitor overshoe.",
    category: "Personal Protective Equipment",
    subCategory: "Protective Wear",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153886/Shoe_Covers2_j3rng7.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153885/Shoe_Covers1_eqja9u.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153888/Shoe_Covers3_g1gvab.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153886/Shoe_Covers_mhyy91.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Beard Nets / Hair Nets",
    slug: "beard-nets-hair-nets",
    description: "Disposable hygiene beard net for cleaning room and food service.",
    category: "Personal Protective Equipment",
    subCategory: "Protective Wear",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624611/WJ_Beard_Nets_Hair_Nets_2_ps10gx.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624621/WJ_Beard_Nets_Hair_Nets_1_cvwrn4.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Janitor Cart (Standard)",
    slug: "janitor-cart-standard",
    description: "Eco-friendly customized high quality outdoor durable guestroom hotel cleaning service rolling janitor trolley cart.",
    category: "Carts & Material Handling",
    subCategory: "Carts & Trolleys",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769155893/Janitor_Cart_Standard_tmdcrb.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769155911/Janitor_Cart_Standard_1_qfsesk.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769155926/Janitor_Cart_Standard_2_tnlpgq.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Replacement Vinyl Bag",
    slug: "replacement-vinyl-bag",
    description: "Replacement commercial cleaning janitorial cart zippered yellow vinyl bag, thickened reusable garbage can bag.",
    category: "Carts & Material Handling",
    subCategory: "Cart Accessories",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624688/WJ_Replacement_Vinyl_Bag_1_hci9ny.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624679/WJ_Replacement_Vinyl_Bag_2_a3hnsj.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624648/WJ_Replacement_Vinyl_Bag_3_lxwje5.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624660/WJ_Replacement_Vinyl_Bag_4_vdfhzq.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624694/WJ_Replacement_Vinyl_Bag_5_rmskdm.jpg"


    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "X-Cart Frame (Collapsible)",
    slug: "x-cart-frame-collapsible",
    description: "Collapsible X-cart frame for janitorial and cleaning purposes.",
    category: "Carts & Material Handling",
    subCategory: "Carts & Trolleys",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156495/X-Cart_Frame_Collapsible_1_q3xume.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156503/X-Cart_Frame_Collapsible_2_iuarlo.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156523/X-Cart_Frame_Collapsible_3_s5jdcn.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156486/X-Cart_Frame_Collapsible_d0rmf5.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Linen Laundry Trolley",
    slug: "linen-laundry-trolley",
    description: "Hotel dirty linen laundry trolley for maid housekeeping.",
    category: "Carts & Material Handling",
    subCategory: "Carts & Trolleys",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156672/Linen_Laundry_Trolley_iephfb.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156907/Linen_Laundry_Trolley2_x8kptm.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156901/Linen_Laundry_Trolley1_tqex30.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769156910/Linen_Laundry_Trolley3_jscz8d.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Maid Caddy (Hand Carry)",
    slug: "maid-caddy-hand-carry",
    description: "PP plastic portable handle organize versatile multiuse caddy suitable for spray bottles and cleaning items.",
    category: "Carts & Material Handling",
    subCategory: "Caddies & Organizers",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157062/Maid_Caddy_Hand_Carry_2_jbqyrq.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157053/Maid_Caddy_Hand_Carry_y55akz.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157072/Maid_Caddy_Hand_Carry_3_htjhh8.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Bucketless Mop System",
    slug: "bucketless-mop-system",
    description: "Flat floor mop and bucket set, hands-free home floor cleaning system with microfiber mop.",
    category: "Mopping Systems",
    subCategory: "Mopping Equipment",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624605/WJ_Bucketless_Mop_System_1_eotwqa.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624625/WJ_Bucketless_Mop_System_2_lu5yzs.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624612/WJ_Bucketless_Mop_System_3_adxwfb.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624607/WJ_Bucketless_Mop_System_4_pjocip.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Soap Dispenser (Manual)",
    slug: "soap-dispenser-manual",
    description: "1000ml public toilet commercial plastic touch gel lotion foam hand sanitizer dispenser, refillable manual container.",
    category: "Dispensing & Containers",
    subCategory: "Soap Dispensers",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157760/Soap_Dispenser_Manual_1_xs5l9o.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157790/Soap_Dispenser_Manual_2_tota4g.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157729/Soap_Dispenser_Manual_wep1sb.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Automatic Touchless Paper Towel Dispenser",
    slug: "automatic-paper-towel-dispenser",
    description: "Washroom automatic touchless paper towel dispenser with big capacity.",
    category: "Dispensing & Containers",
    subCategory: "Paper Towel Dispensers",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157935/Automatic_Touchless_Paper_Towel_Dispenser_iegu0b.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157947/Automatic_Touchless_Paper_Towel_Dispenser2_btv6vg.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769157942/Automatic_Touchless_Paper_Towel_Dispenser1_zd9n9q.png",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Jumbo Roll Tissue Dispenser",
    slug: "jumbo-roll-tissue-dispenser",
    description: "Commercial wall mount jumbo roll toilet paper dispenser holder with lock and key.",
    category: "Paper & Restroom Supplies",
    subCategory: "Tissue Dispensers",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624774/WJ_Jumbo_Roll_Tissue_Dispenser_2_o39ae0.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624808/WJ_Jumbo_Roll_Tissue_Dispenser_4_h1gpnq.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624840/WJ_Jumbo_Roll_Tissue_Dispenser_1_uyrzj3.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624782/WJ_Jumbo_Roll_Tissue_Dispenser_3_jbvers.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Sanitary Napkin Bin",
    slug: "sanitary-napkin-bin",
    description: "22L sanitary bin dustbin with sensor for light industry daily use.",
    category: "Waste Management",
    subCategory: "Specialty Bins",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624662/WJ_Sanitary_Napkin_Bin_1_u2bm7y.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624651/WJ_Sanitary_Napkin_Bin_2_w9sfom.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624656/WJ_Sanitary_Napkin_Bin_4_twlktp.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624658/WJ_Sanitary_Napkin_Bin_3_n8hmqn.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Toilet Seat Cover Dispenser",
    slug: "toilet-seat-cover-dispenser",
    description: "Elegant stainless steel toilet seat cover dispenser, touch-free modern design.",
    category: "Paper & Restroom Supplies",
    subCategory: "Restroom Accessories",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624689/WJ_Toilet_Seat_Cover_Dispenser_Gold_1_n6osfq.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624679/WJ_Toilet_Seat_Cover_Dispenser_Gold_3_addrja.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624680/WJ_Toilet_Seat_Cover_Dispenser_black_3_ceu50a.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624676/WJ_Toilet_Seat_Cover_Dispenser_Gold_4_ucez9a.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Pedal Trash Can",
    slug: "pedal-trash-can",
    description: "HDPE PP plastic customizable outdoor mobile pedal trash can, available in multiple sizes (30L-660L).",
    category: "Waste Management",
    subCategory: "Trash Cans",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624682/WJ_Pedal_Trash_Can_1_gbtfyf.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624695/WJ_Pedal_Trash_Can_2_hfqxic.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624675/WJ_Pedal_Trash_Can_3_vrlylu.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Slim Jim Style Bin (23G) and Swing Top Lid",
    slug: "slim-jim-style-bin-23g",
    description: "90 liter office garbage bin, indoor public dustbin, commercial slim plastic trash can with swing top lid.",
    category: "Waste Management",
    subCategory: "Trash Cans",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624667/WJ_Slim_Jim_Style_Bin_23G_and_Swing_Top_Lid_1_xf9sih.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624647/WJ_Slim_Jim_Style_Bin_23G_and_Swing_Top_Lid_2_a9ux2l.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624686/WJ_Slim_Jim_Style_Bin_23G_and_Swing_Top_Lid_4_egfl8l.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624664/WJ_Slim_Jim_Style_Bin_23G_and_Swing_Top_Lid_3_tiugk6.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Round Brute Style Bin (32G)",
    slug: "round-brute-style-bin-32g",
    description: "120L indoor outdoor round large plastic garbage cans, kitchen recycle bin.",
    category: "Waste Management",
    subCategory: "Trash Cans",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624638/WJ_Round_Brute_Style_Bin_32G_3_cl66f9.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624647/WJ_Round_Brute_Style_Bin_32G_1_xue8j9.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624684/WJ_Round_Brute_Style_Bin_32G_4_gu5lu9.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624668/WJ_Round_Brute_Style_Bin_32G_2_fbufoc.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Dusting Mitt",
    slug: "dusting-mitt",
    description: "Microfiber car wash mitt, double-sided cleaning gloves, super absorbent for car and household cleaning.",
    category: "Cleaning Consumables",
    subCategory: "Microfiber Products",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624608/WJ_Dusting_Mitt_1_axteas.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624614/WJ_Dusting_Mitt_2_vfoy4u.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624615/WJ_Dusting_Mitt_3_fdrmwq.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624622/WJ_Dusting_Mitt_4_menb2i.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Carpet Bonnet (17\")",
    slug: "carpet-bonnet-17",
    description: "Microfiber cleaning bonnet pads for carpet cleaning machines.",
    category: "Floor Care & Maintenance",
    subCategory: "Carpet Care",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153763/Carpet_Bonnet_ldd3vs.webp",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153763/Carpet_Bonnet_ldd3vs.webp"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Floor Stripping Pad (Black,Gold,White)",
    slug: "floor-stripping-pad-black",
    description: "Non-woven black floor polishing pad for polishing machine, heavy-duty stripping.",
    category: "Floor Care & Maintenance",
    subCategory: "Floor Pads",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624815/wj_Floor_Stripping_Pad_Black_gold_white_1_voclwl.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624828/wj_Floor_Stripping_Pad_Black_gold_white_5_kqnf9x.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624819/wj_Floor_Stripping_Pad_Black_gold_white_2_ffzb4a.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624805/wj_Floor_Stripping_Pad_Black_gold_white_3_hzh0ci.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624780/wj_Floor_Stripping_Pad_Black_gold_white_4_x4gjjq.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Corn Broom",
    slug: "corn-broom",
    description: "Telescopic stiff patio broom outdoor yard sweeping brush with hard PP bristles, lawn corn broom.",
    category: "Broom & Brushes",
    subCategory: "Brooms",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624626/WJ_Corn_Broom_1_jhfyfn.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624621/WJ_Corn_Broom_2_gvkzvq.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624612/WJ_Corn_Broom_3_hfkudg.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624627/WJ_Corn_Broom_4_s83t0a.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Push Broom Head ",
    slug: "push-broom-head-18",
    description: "Top sale multi-surface 18 inch push broom head.",
    category: "Broom & Brushes",
    subCategory: "Broom Heads",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624648/WJ_Plastic_Broom_Head_1_oyqu4n.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624666/WJ_Plastic_Broom_Head_2_yhj8ob.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624649/WJ_Plastic_Broom_Head_3_s3sor3.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624678/WJ_Plastic_Broom_Head_4_ryhq8q.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Face Mask (Earloop)",
    slug: "face-mask-earloop",
    description: "Comfortable and soft elastic cord 3mm-5mm nylon polyester earloop, colorful options available.",
    category: "Personal Protective Equipment",
    subCategory: "Protective Wear",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624610/WJ_Face_Mask_Earloop_1_v5vx7j.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624606/WJ_Face_Mask_Earloop_2_pybloz.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624617/WJ_Face_Mask_Earloop_3_cbbsiw.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624611/WJ_Face_Mask_Earloop_4_r17axb.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Pop-Up Safety Cone",
    slug: "pop-up-safety-cone",
    description: "450mm expandable orange PP base folding traffic work safety warning cone.",
    category: "Safety, Signage & Accessories",
    subCategory: "Safety Equipment",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624645/WJ_Pop-Up_Safety_Cone_1_ylz3zm.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624659/WJ_Pop-Up_Safety_Cone_2_ddudwl.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624683/WJ_Pop-Up_Safety_Cone_3_e7jxkf.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624658/WJ_Pop-Up_Safety_Cone_4_q50qw0.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Grabber Tool (32\")",
    slug: "grabber-tool-32",
    description: "32 inch foldable reacher grabber pickup extender gripper tool.",
    category: "Cleaning Consumables",
    subCategory: "Specialty Tools",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624769/WJ_Grabber_Tool_32_rg5jfc.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624821/WJ_Grabber_Tool_33_hny3va.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624831/WJ_Grabber_Tool_34_l1vocz.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Dish Cloth (Waffle Weave)",
    slug: "dish-cloth-waffle-weave",
    description: "100% cotton waffle weave kitchen dish cloths, ultra soft absorbent quick drying, 12x12 inches.",
    category: "Cleaning Consumables",
    subCategory: "Cloths & Towels",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624627/WJ_Dish_Cloth_Waffle_Weave_1_wxxzah.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624620/WJ_Dish_Cloth_Waffle_Weave_3_s6cygy.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624614/WJ_Dish_Cloth_Waffle_Weave_2_wrfjky.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624613/WJ_Dish_Cloth_Waffle_Weave_4_awfpg2.jpg"
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Toilet Plunger (Heavy Duty)",
    slug: "toilet-plunger-heavy-duty",
    description: "Hassle-free cleaning experience with ergonomic handle toilet plunger.",
    category: "Cleaning Consumables",
    subCategory: "Plumbing Tools",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624618/wj_Dolly_for_Round_Bin_1_f0ybd6.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624616/wj_Dolly_for_Round_Bin_2_po1j23.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624619/wj_Dolly_for_Round_Bin_3_mnbsdk.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624625/wj_Dolly_for_Round_Bin_4_aguqdt.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Bucket Scoop",
    slug: "bucket-scoop",
    description: "Bar kitchen accessories ice bucket shovel, ice cube dry ingredients scoop for flour or coffee beans.",
    category: "Cleaning Consumables",
    subCategory: "Accessories",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624624/WJ_Bucket_Scoop_1_wxioze.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624623/WJ_Bucket_Scoop_2_n3sg5f.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624623/WJ_Bucket_Scoop_3_koy2xj.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624626/WJ_Bucket_Scoop_4_wpobus.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Detail Brush (Toothbrush Style)",
    slug: "detail-brush-toothbrush-style",
    description: "OEM multi-action handle complete clean detail brush with customized colors and bristles.",
    category: "Cleaning Consumables",
    subCategory: "Brushes",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624604/WJ_Detail_Brush_Toothbrush_style_1_jdg3pg.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624609/WJ_Detail_Brush_Toothbrush_style_2_edm5g8.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624604/WJ_Detail_Brush_Toothbrush_style_3_cg273d.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Automatic Touchless Paper Towel Dispenser",
    slug: "automatic-touchless-paper-towel-dispenser",
    description: "Touchless sensor-operated paper towel dispenser designed for hygienic, hands-free dispensing in commercial restrooms. Reduces cross-contamination and controls paper usage.",
    category: "Paper & Restroom Supplies",
    subCategory: "Restroom Care",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624615/WJ_Automatic_Touchless_Paper_Towel_Dispenser_1_c6rmhc.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624619/WJ_Automatic_Touchless_Paper_Towel_Dispenser_2_ts28nb.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624609/WJ_Automatic_Touchless_Paper_Towel_Dispenser_3_eaplt3.jpg",
    ],
    price: 0.00,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
    name: "Luggage Cart (Bellman)",
    slug: "luggage-cart-bellman",
    description: "Heavy-duty bellman luggage cart designed for hotels and resorts. Sturdy construction with smooth-rolling wheels for easy transport of guest luggage.",
    category: "Carts & Material Handling",
    subCategory: "Luggage Carts",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624814/WJ_Luggage_Cart_Bellman_1_gadlj2.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624837/WJ_Luggage_Cart_Bellman_2_owircx.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624813/WJ_Luggage_Cart_Bellman_3_bk4tmy.jpg"
    ],
    price: 0,
    formats: [],
    quantities: [],
    isActive: true
  },
  {
  name: "Trigger Sprayer (9.5)",
  slug: "trigger-sprayer-9-5",
  description: "Durable trigger sprayer suitable for cleaning and spraying applications. Designed for smooth operation with a comfortable grip and leak-resistant nozzle.",
  category: "Cleaning Consumables",
  subCategory: "Sprayers",
  image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624690/WJ_Trigger_Sprayer_4_p9fuov.jpg",
  gallery: [
    "https://res.cloudinary.com/dwojomsda/image/upload/v1769624643/WJ_Trigger_Sprayer_1_tqlbot.jpg",
    "https://res.cloudinary.com/dwojomsda/image/upload/v1769624660/WJ_Trigger_Sprayer_5_aucmew.jpg",
    "https://res.cloudinary.com/dwojomsda/image/upload/v1769624689/WJ_Trigger_Sprayer_3_h36jfb.jpg"
  ],
  price: 0,
  formats: [],
  quantities: [],
  isActive: true
}


];

const seedProducts = async () => {
  try {
    await mongoose.connect(process.env.DB_URI);
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("Products seeded successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedProducts();