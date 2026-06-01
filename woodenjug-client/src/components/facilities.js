// facilities.js
import corporateIcon from "../assets/icons/corporate-building-office.svg";
import educationIcon from "../assets/icons/Education-School.svg";
import healthIcon from "../assets/icons/Healthcare-Hospital.svg";
import hospitalityIcon from "../assets/icons/Hospitality-Hotels.svg";
import industrialIcon from "../assets/icons/Industrial-warehousing.svg";

// Inline product data - no external import needed
const products = [
  {
    name: "Air Freshener Dispenser",
    slug: "air-freshener-dispenser",
    description: "Passive air freshener dispenser designed for continuous odor control in restrooms, corridors, and commercial spaces.",
    category: "Paper & Restroom Supplies",
    subCategory: "Restroom Care",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624530/WJ_Air_Freshener_Dispenser_1_qiowix.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624531/WJ_Air_Freshener_Dispenser_3_voc2mn.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624531/WJ_Air_Freshener_Dispenser_4_kcgoxo.jpg",
    ],
    price: 0.00,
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
    ],
    price: 0.00,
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
    ],
    price: 0.00,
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
    ],
    price: 0.00,
    isActive: true
  },
  {
    name: "Floor Squeegee (22 Foam)",
    slug: "floor-squeegee-22foam",
    description: "Comfortable grip handle with hanging hook, hand mini floor squeegee.",
    category: "Floor Care & Maintenance",
    subCategory: "Floor Cleaning",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624823/WJ_Floor_Squeegee_22_Foam_1_j2fqr8.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624782/WJ_Floor_Squeegee_22_Foam_2_zmcegj.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624824/WJ_Floor_Squeegee_22_Foam_3_byrlsz.jpg",
    ],
    price: 0.00,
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
    ],
    price: 0.00,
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
    ],
    price: 0.00,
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
    ],
    price: 0.00,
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
    ],
    price: 0.00,
    isActive: true
  },
  {
    name: "Nitrile Gloves (Black)",
    slug: "nitrile-gloves-black",
    description: "100% nitrile gloves, latex-free black nitrile gloves for barber, tattoo shop and general use.",
    category: "Personal Protective Equipment (PPE)",
    subCategory: "Gloves",
    image: "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153872/Nitrile_Gloves_aw6x8x.png",
    gallery: [
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153885/Nitrile_Gloves1_gsbfe5.png",
      "https://res.cloudinary.com/dmeg0vqb8/image/upload/v1769153874/Nitrile_Gloves3_udwoyx.png",
    ],
    price: 0.00,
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
    isActive: true
  },
  {
    name: "Waste Management Bin",
    slug: "waste-management-bin",
    description: "HDPE PP plastic customizable outdoor mobile pedal trash can, available in multiple sizes (30L-660L).",
    category: "Waste Management",
    subCategory: "Trash Cans",
    image: "https://res.cloudinary.com/dwojomsda/image/upload/v1769624682/WJ_Pedal_Trash_Can_1_gbtfyf.jpg",
    gallery: [
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624695/WJ_Pedal_Trash_Can_2_hfqxic.jpg",
      "https://res.cloudinary.com/dwojomsda/image/upload/v1769624675/WJ_Pedal_Trash_Can_3_vrlylu.jpg",
    ],
    price: 0.00,
    isActive: true
  },
];

export const FACILITY_TYPES = {
  "corporate-building-office": {
    title: "Corporate Building & Office",
    icon: corporateIcon,
    description:
      "Professional cleaning and facility solutions designed for modern corporate environments. Create a pristine, hygienic workspace that reflects professionalism.",
    longDescription:
      "From executive suites to open-plan offices, our comprehensive range of cleaning solutions maintains the highest standards of cleanliness and hygiene. Perfect for businesses that demand excellence.",
    color: "#3B82F6",
    keywords: [
      "cleaning consumables",
      "personal protective equipment",
      "paper & restroom supplies",
      "waste management",
      "floor care & maintenance",
      "dispensing & containers",
      "broom & brushes",
    ],
    benefits: [
      "Professional appearance maintained",
      "Hygienic workspaces",
      "Employee wellness",
      "Visitor confidence",
      "Cost-effective solutions",
    ],
  },

  "education-school": {
    title: "Education & School",
    icon: educationIcon,
    description:
      "Safe, hygienic, and compliant solutions for schools, colleges, and educational institutions. Create healthy learning environments.",
    longDescription:
      "Educational facilities require specialized care to ensure student and staff safety. Our products meet all institutional standards while providing effective, reliable cleaning solutions.",
    color: "#10B981",
    keywords: [
      "cleaning consumables",
      "broom & brushes",
      "waste management",
      "safety, signage & accessories",
      "personal protective equipment",
      "paper & restroom supplies",
    ],
    benefits: [
      "Student health & safety",
      "Institutional compliance",
      "Allergen control",
      "Budget-friendly bulk options",
      "Easy staff training",
    ],
  },

  "healthcare-hospital": {
    title: "Healthcare & Hospital",
    icon: healthIcon,
    description:
      "High-grade hygiene, infection control, and safety products for healthcare facilities. Medical-grade solutions for critical care environments.",
    longDescription:
      "Healthcare facilities demand the highest standards of cleanliness and infection control. Our hospital-grade products ensure patient safety and regulatory compliance.",
    color: "#EF4444",
    keywords: [
      "personal protective equipment",
      "cleaning consumables",
      "dispensing & containers",
      "waste management",
      "paper & restroom supplies",
      "safety, signage & accessories",
    ],
    benefits: [
      "Hospital-grade sterilization",
      "Infection control compliance",
      "FDA approved products",
      "HIPAA compliant disposal",
      "Medical staff protection",
    ],
  },

  "hospitality-hotels": {
    title: "Hospitality & Hotels",
    icon: hospitalityIcon,
    description:
      "Premium cleaning and maintenance solutions for hotels and hospitality spaces. Luxury standards for guest satisfaction.",
    longDescription:
      "Hotels and resorts require immaculate conditions that exceed guest expectations. Our premium solutions ensure every guest experiences luxury and cleanliness.",
    color: "#F59E0B",
    keywords: [
      "paper & restroom supplies",
      "floor care & maintenance",
      "mopping systems",
      "carts & material handling",
      "cleaning consumables",
      "window & high-reach cleaning",
      "dispensing & containers",
    ],
    benefits: [
      "Luxury guest experience",
      "Room cleanliness standards",
      "Professional appearance",
      "Eco-friendly options",
      "Efficient housekeeping",
    ],
  },

  "industrial-warehousing": {
    title: "Industrial & Warehousing",
    icon: industrialIcon,
    description:
      "Heavy-duty cleaning, safety, and material handling solutions for industrial sites. Robust systems for demanding environments.",
    longDescription:
      "Industrial facilities face unique cleaning challenges. Our heavy-duty equipment and safety products are built for high-impact, continuous-use environments.",
    color: "#8B5CF6",
    keywords: [
      "safety, signage & accessories",
      "carts & material handling",
      "cleaning consumables",
      "mopping systems",
      "waste management",
      "floor care & maintenance",
    ],
    benefits: [
      "Heavy-duty durability",
      "Worker safety compliance",
      "Material handling efficiency",
      "OSHA compliant products",
      "Industrial-grade performance",
    ],
  },
};

/**
 * Get relevant products for a facility based on keywords
 * @param {String} facilitySlug - Facility slug key
 * @returns {Array} - Filtered products for the facility
 */
export const getFacilityProducts = (facilitySlug) => {
  const facility = FACILITY_TYPES[facilitySlug];

  if (!facility) return [];

  // Filter products that match facility keywords
  const matchedProducts = products.filter(product => {
    const normalizedCategory = (product.category || "").toLowerCase().trim();
    return facility.keywords.some(keyword =>
      normalizedCategory.includes(keyword.toLowerCase()) ||
      keyword.toLowerCase().includes(normalizedCategory)
    );
  });

  return matchedProducts.length > 0 ? matchedProducts : [];
};

/**
 * Get unique categories for a facility
 * @param {String} facilitySlug - Facility slug key
 * @returns {Array} - Unique categories for the facility
 */
export const getFacilityCategories = (facilitySlug) => {
  const facility = FACILITY_TYPES[facilitySlug];

  if (!facility) return [];

  const facilityProducts = getFacilityProducts(facilitySlug);
  const uniqueCategories = [...new Set(facilityProducts.map(p => p.category))].filter(Boolean);

  return uniqueCategories;
};

/**
 * Get category product count
 * @param {String} facilitySlug - Facility slug key
 * @param {String} category - Category name
 * @returns {Number} - Count of products in category
 */
export const getCategoryProductCount = (facilitySlug, category) => {
  const facilityProducts = getFacilityProducts(facilitySlug);
  return facilityProducts.filter(
    p => p.category && p.category.toLowerCase().trim() === category.toLowerCase().trim()
  ).length;
};