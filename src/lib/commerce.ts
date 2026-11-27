import rawProducts from "@/data/products.json";
import teluguMap from "@/data/telugu-map.json";

export type Product = {
  id: number;
  name: string;
  brand: string;
  qty: string;
  price: number;
  teluguName: string;
  unitWeightKg: number;
};

export type DeliveryMode = "HYD_PORTER" | "KMR_PICKUP" | "KMR_DOOR";
export type SortMode = "AZ" | "ZA" | "PRICE_LOW" | "PRICE_HIGH" | "SKU";

export type Category = {
  id: string;
  te: string;
  match: string;
  group: "quick" | "shelf";
};

const MUSHEERABAD = { lat: 17.4184, lng: 78.5015 };

const map = teluguMap as Record<string, string>;

export function getTeluguName(en: string): string {
  const k = en.trim().toLowerCase();
  if (map[k]) return map[k];
  if (k.includes("hand wash") || k.includes("handwash") || k.includes("liquid soap")) return "హెర్బల్ హ్యాండ్ వాష్";
  if (k.includes("soap")) return "సహజ స్నానపు సబ్బు";
  if (k.includes("agarbatti") || k.includes("agarbathi") || k.includes("batti")) return "సహజ అగరబత్తీలు";
  if (k.includes("dhoop cone") || k.includes("cone")) return "ధూప్ కోన్స్";
  if (k.includes("dhoop") || k.includes("sambrani")) return "సాంబ్రాణి / ధూప్";
  if (k.includes("camphor")) return "స్వచ్ఛమైన కర్పూరం";
  if (k.includes("idly rawa") || k.includes("idli rawa") || k.includes("rice rawa")) return "బియ్యం / ఇడ్లీ రవ్వ";
  if (k.includes("upma rawa") || k.includes("upma rava") || k.includes("upma rama") || k.includes("daliya") || k.includes("rawa") || k.includes("rava")) return "మిల్లెట్ / గోధుమ రవ్వ";
  if (k.includes("ragi")) return "రాగి ఉత్పత్తి";
  if (k.includes("jowar")) return "జొన్న ఉత్పత్తి";
  if (k.includes("millet")) return "సిరిధాన్యాల ఉత్పత్తి";
  if (k.includes("seed") || k.includes("makhana")) return "పోషక గింజలు / మఖానా";
  if (k.includes("honey")) return "స్వచ్ఛమైన తేనె";
  if (k.includes("ghee") || k.includes("ghrit")) return "దేశీ ఆవు నెయ్యి";
  if (k.includes("oil") || k.includes("tail")) return "గానుగ నూనె";
  if (k.includes("juice") || k.includes("ark") || k.includes("squash")) return "ఆయుర్వేద రసం / అర్కం";
  if (k.includes("tablet") || k.includes("vati") || k.includes("capsule")) return "ఆయుర్వేద మాత్రలు";
  return "స్వచ్ఛమైన సహజ ఉత్పత్తి";
}

export function parseWeightInKg(qtyStr: string): number {
  if (!qtyStr) return 0.25;
  const str = qtyStr.toLowerCase().trim();
  const numMatch = str.match(/(\d+(\.\d+)?)/);
  const val = numMatch ? parseFloat(numMatch[1]) : 1;
  if (str.includes("kg") || str.includes("ltr") || str.includes("litre") || str.includes("liter")) return val;
  if (str.includes("gm") || str.includes("ml") || /\d+\s*g\b/.test(str)) return val / 1000;
  if (
    str.includes("tablet") ||
    str.includes("nos") ||
    str.includes("pc") ||
    str.includes("stick") ||
    str.includes("cone") ||
    /\d+\s*n\b/.test(str)
  ) {
    return Math.max(0.1, val * 0.015);
  }
  return 0.25;
}

export const products: Product[] = (rawProducts as Array<{ id: number; name: string; brand: string; qty: string; price: number }>).map(
  (p) => ({
    ...p,
    teluguName: getTeluguName(p.name),
    unitWeightKg: parseWeightInKg(p.qty),
  }),
);

export const productById = new Map(products.map((p) => [p.id, p]));

export const brands: string[] = [...new Set(products.map((p) => p.brand))].sort((a, b) => a.localeCompare(b));

export const QUICK: Category[] = [
  { id: "N_ALL", te: "అన్ని నిత్యావసరాలు", match: "", group: "quick" },
  { id: "N_GHEE", te: "దేశీ ఆవు నెయ్యి", match: "ghee|ghrit", group: "quick" },
  { id: "N_OILS", te: "వంట నూనెలు", match: "safflower|groundnut oil|sesame oil|coconut oil|mustard oil", group: "quick" },
  { id: "N_RICE", te: "బియ్యం", match: "rice|basmati|basmathi", group: "quick" },
  { id: "N_MILLETS", te: "సిరిధాన్యాలు", match: "foxtail|kodo|little millet|barnyard|browntop|ragi|jowar|bajra|proso", group: "quick" },
  { id: "N_DALS", te: "పప్పులు & పల్లీలు", match: "dal|moong|mung|urad|chana|channa|groundnut|peanuts|gram", group: "quick" },
  { id: "N_SPICES", te: "పసుపు, కారం & పోపులు", match: "turmeric|chilli|chilly|chili|jeera|cumin|mustard|fenugreek|coriander|pepper", group: "quick" },
  { id: "N_SALT_SWEET", te: "ఉప్పు, బెల్లం & తేనె", match: "rock salt|jaggery|brown sugar|khandsari|palm sugar|coconut sugar|pur honey|forest honey|safe wild forest honey", group: "quick" },
  { id: "N_SOAPS_CLEAN", te: "సబ్బులు & క్లీనర్లు", match: "soap|shampoo|floor cleaner|dish wash|dishwash|hand wash|liquid soap|toilet cleaner", group: "quick" },
  { id: "N_POOJA", te: "పూజ సామాగ్రి", match: "agarbathi|agarbatti|batti|dhoop|sambrani|camphor|wick|deepam", group: "quick" },
];

export const SHELVES: Category[] = [
  { id: "ALL", te: "అన్ని విభాగాలు", match: "", group: "shelf" },
  { id: "BIYYAM", te: "బియ్యం", match: "rice|basmati|basmathi", group: "shelf" },
  { id: "BIYYAM_RAVVA", te: "బియ్యం రవ్వ", match: "idly rawa|idli rawa|rice rawa", group: "shelf" },
  { id: "MILLETS", te: "మిల్లెట్స్", match: "foxtail|kodo|little millet|barnyard|browntop|ragi|jowar|bajra|proso|millet", group: "shelf" },
  { id: "MILLETS_RAVVA", te: "మిల్లెట్స్ రవ్వ", match: "upma rawa|upma rava|upma rama|bajra rawa|jowar rawa|makkai rawa|daliya", group: "shelf" },
  { id: "FLOURS_POHA", te: "పిండి, రవ్వ & అటుకులు", match: "flour|poha|beaten rice|wheat rawa|flakes|noodles|murmura", group: "shelf" },
  { id: "GHEE", te: "దేశీ ఆవు నెయ్యి", match: "ghee|ghrit", group: "shelf" },
  { id: "OILS", te: "వంట & దీపం నూనెలు", match: "safflower|groundnut oil|sesame oil|coconut oil|mustard oil|castor|deepam|neem oil", group: "shelf" },
  { id: "DALS", te: "పప్పు & పల్లీలు", match: "dal|moong|mung|urad|chana|channa|groundnut|peanuts|rajma|kidney beans|lobiya|gram|peas", group: "shelf" },
  { id: "SPICES_PODIS", te: "పసుపు, కారం & పోపులు", match: "turmeric|chilli|chilly|chili|jeera|cumin|shajeera|mustard|fenugreek|coriander|pepper|cardamom|clove|cinnamon|dalchini|garam|masala|ajwain|fennel|poppy|sonti|ginger powder|spice powder|pickle", group: "shelf" },
  { id: "SWEET_SALT", te: "ఉప్పు, బెల్లం & తేనె", match: "rock salt|jaggery|brown sugar|khandsari|palm sugar|coconut sugar|mishri|kalakanda|pur honey|forest honey|safe wild forest honey|gulkand", group: "shelf" },
  { id: "AGARBATTILU", te: "అగరబత్తీలు", match: "agarbathi|agarbatti|batti", group: "shelf" },
  { id: "DHOOP_CONES", te: "ధూప్ & సాంబ్రాణి", match: "dhoop|sambrani|cone", group: "shelf" },
  { id: "POOJA_OTHER", te: "కర్పూరం & పూజ", match: "camphor|wick|vasthram|chandan|kumkum|kum kum|ashtagandha|hawan|havan|attar|cow dung", group: "shelf" },
  { id: "HAND_WASH", te: "హ్యాండ్ వాష్", match: "hand wash|liquid soap", group: "shelf" },
  { id: "CLEANERS", te: "ఫ్లోర్ & డిష్ క్లీనర్లు", match: "floor cleaner|dish wash|dishwash|toilet cleaner|washroom cleaner|phenyl|glass cleaner|laundry|kitchen cleaner|veg. wash|shining gel|oxyjal|fc 1ltr|wc 500ml", group: "shelf" },
  { id: "SOAPS_CARE", te: "సబ్బు, షాంపూ & సున్నిపిండి", match: "soap|shampoo|ubtan|bath powder|manjan|tooth|multani|aloe|alovera|rose water|hair oil|bhringraj|brahmi oil|balm|gel|face|henna|kajal|loofa", group: "shelf" },
  { id: "SEEDS_AYUR", te: "గింజలు & ఆయుర్వేదం", match: "seed|makhana|amla|moringa|spirulina|trifala|triphala|ashwagandha|aswaganda|shatavari|satawari|giloy|ark|juice|squash|tablet|vati|capsule|churn|chawanprash|kashaya|tea|chikki|laddu|cookies", group: "shelf" },
  { id: "BOOKS", te: "పుస్తకాలు", match: "book", group: "shelf" },
];

export const ALL_CATEGORIES = [...QUICK, ...SHELVES];

export function matchesRule(productName: string, matchStr: string, catId: string): boolean {
  if (!matchStr) return true;
  const n = productName.toLowerCase();
  if ((catId === "BIYYAM" || catId === "N_RICE") && (n.includes("rawa") || n.includes("ravva") || n.includes("noodles") || n.includes("puffed") || n.includes("beaten"))) return false;
  if ((catId === "MILLETS" || catId === "N_MILLETS") && (n.includes("rawa") || n.includes("rava") || n.includes("rama") || n.includes("noodles") || n.includes("cookies") || n.includes("flakes") || n.includes("chikki") || n.includes("laddu") || n.includes("papad") || n.includes("murmura") || n.includes("dosa") || n.includes("upma") || n.includes("khichdi") || n.includes("book"))) return false;
  if ((catId === "SWEET_SALT" || catId === "N_SALT_SWEET") && (n.includes("murabba") || n.includes("amla honey"))) return false;
  if (catId === "HAND_WASH" && !n.includes("hand wash") && !n.includes("liquid soap")) return false;
  return matchStr.split("|").some((k) => n.includes(k));
}

export const categoryCounts: Record<string, number> = Object.fromEntries(
  ALL_CATEGORIES.map((c) => [
    c.id,
    c.match ? products.filter((p) => matchesRule(p.name, c.match, c.id)).length : products.length,
  ]),
);

export function findCategory(id: string): Category {
  return ALL_CATEGORIES.find((c) => c.id === id) ?? SHELVES[0];
}

const variantCache = new Map<string, Product[]>();

export function variantsFor(match: string, catId: string): Product[] {
  const key = `${catId}|${match}`;
  const hit = variantCache.get(key);
  if (hit) return hit;
  const list = products
    .filter((p) => matchesRule(p.name, match, catId))
    .sort((a, b) => a.name.localeCompare(b.name) || a.price - b.price);
  variantCache.set(key, list);
  return list;
}

export function filterCatalog(opts: {
  catId: string;
  match: string;
  brand: string;
  query: string;
  sort: SortMode;
}): Product[] {
  const q = opts.query.trim().toLowerCase();
  const list = products.filter((p) => {
    if (opts.brand !== "ALL" && p.brand !== opts.brand) return false;
    if (!matchesRule(p.name, opts.match, opts.catId)) return false;
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.teluguName.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.qty.toLowerCase().includes(q) ||
      String(p.id) === q
    );
  });
  const sorted = [...list];
  if (opts.sort === "AZ") sorted.sort((a, b) => a.name.localeCompare(b.name) || a.price - b.price);
  else if (opts.sort === "ZA") sorted.sort((a, b) => b.name.localeCompare(a.name) || a.price - b.price);
  else if (opts.sort === "PRICE_LOW") sorted.sort((a, b) => a.price - b.price || a.name.localeCompare(b.name));
  else if (opts.sort === "PRICE_HIGH") sorted.sort((a, b) => b.price - a.price || a.name.localeCompare(b.name));
  else sorted.sort((a, b) => a.id - b.id);
  return sorted;
}

export function discountRate(sub: number): number {
  if (sub > 10000) return 10;
  if (sub > 9000) return 8;
  if (sub > 8000) return 6.5;
  if (sub > 7000) return 5;
  if (sub > 6000) return 3.5;
  if (sub > 5000) return 2;
  return 0;
}

export function nextSlab(sub: number): { need: number; pct: string } | null {
  const steps = [
    { limit: 5000, target: 5001, pct: "2%" },
    { limit: 6000, target: 6001, pct: "3.5%" },
    { limit: 7000, target: 7001, pct: "5%" },
    { limit: 8000, target: 8001, pct: "6.5%" },
    { limit: 9000, target: 9001, pct: "8%" },
    { limit: 10000, target: 10001, pct: "10%" },
  ];
  const step = steps.find((s) => sub <= s.limit);
  if (!step) return null;
  return { need: Math.max(0, step.target - sub), pct: step.pct };
}

export const SLABS = [
  { label: "₹5,000 పైన", pct: "2% OFF" },
  { label: "₹6,000 పైన", pct: "3.5% OFF" },
  { label: "₹7,000 పైన", pct: "5% OFF" },
  { label: "₹8,000 పైన", pct: "6.5% OFF" },
  { label: "₹9,000 పైన", pct: "8% OFF" },
  { label: "₹10,000 పైన", pct: "10% OFF" },
];

export type CartMap = Record<number, number>;

export type CartLine = { product: Product; qty: number; line: number };

export function cartTotals(cart: CartMap) {
  let sub = 0;
  let items = 0;
  let wt = 0;
  const lines: CartLine[] = [];
  for (const [id, qty] of Object.entries(cart)) {
    const product = productById.get(Number(id));
    if (!product || !qty || qty <= 0) continue;
    const line = product.price * qty;
    sub += line;
    items += qty;
    wt += product.unitWeightKg * qty;
    lines.push({ product, qty, line });
  }
  lines.sort((a, b) => a.product.name.localeCompare(b.product.name));
  const weight = items > 0 ? +((wt * 1.05).toFixed(2)) : 0;
  const rate = discountRate(sub);
  const discount = (sub * rate) / 100;
  return { sub, items, weight, lines, rate, discount };
}

export function porterQuote(mode: DeliveryMode, km: number, weightKg: number) {
  if (mode === "KMR_PICKUP") return { charge: 0, vehicle: "Kamareddy Shop Pickup", base: 0, perKm: 0, label: "Kamareddy Pickup" };
  if (mode === "KMR_DOOR") return { charge: 30, vehicle: "Kamareddy Local Delivery", base: 30, perKm: 0, label: "Kamareddy Delivery" };
  let vehicle = "Two-Wheeler (≤20kg)";
  let base = 45;
  let perKm = 11;
  if (weightKg > 500) {
    vehicle = "Tata Ace (>500kg)";
    base = 280;
    perKm = 24;
  } else if (weightKg > 20) {
    vehicle = "Three-Wheeler (20–500kg)";
    base = 200;
    perKm = 20;
  }
  const dist = Number.isFinite(km) ? km : 0;
  const charge = dist > 0 ? (dist <= 2 ? base : Math.round(base + (dist - 2) * perKm)) : 0;
  return { charge, vehicle, base, perKm, label: "Porter Delivery" };
}

export function payable(cart: CartMap, mode: DeliveryMode, km: number) {
  const totals = cartTotals(cart);
  const porter = porterQuote(mode, km, totals.weight);
  const delivery = totals.sub > 0 ? porter.charge : 0;
  const total = totals.sub - totals.discount + delivery;
  return { ...totals, porter, delivery, total };
}

export function roadKmFromMusheerabad(lat: number, lng: number): number {
  const R = 6371;
  const dLat = ((lat - MUSHEERABAD.lat) * Math.PI) / 180;
  const dLon = ((lng - MUSHEERABAD.lng) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((MUSHEERABAD.lat * Math.PI) / 180) * Math.cos((lat * Math.PI) / 180) * Math.sin(dLon / 2) ** 2;
  return Math.max(1, +(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.25).toFixed(1));
}

export const AREAS: { label: string; km: string }[] = [
  { label: "Musheerabad (~2 km)", km: "2" },
  { label: "Secunderabad (~4 km)", km: "4" },
  { label: "Himayatnagar (~5.5 km)", km: "5.5" },
  { label: "Ameerpet (~8.5 km)", km: "8.5" },
  { label: "Banjara Hills (~11 km)", km: "11" },
  { label: "Kukatpally (~16 km)", km: "16" },
  { label: "Hitech City (~19 km)", km: "19" },
  { label: "Gachibowli (~22 km)", km: "22" },
];

export function inr(n: number, digits = 2): string {
  return n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export type FamilyCounts = {
  mChild: number;
  mTeen: number;
  mAdult: number;
  mSenior: number;
  fChild: number;
  fTeen: number;
  fAdult: number;
  fSenior: number;
};

export const EMPTY_FAMILY: FamilyCounts = {
  mChild: 0,
  mTeen: 0,
  mAdult: 1,
  mSenior: 0,
  fChild: 0,
  fTeen: 0,
  fAdult: 1,
  fSenior: 0,
};

export type FamilySlot = {
  slotKey: string;
  label: string;
  qtyText: string;
  count: number;
  variants: Product[];
  defaultProductId: number;
};

export function familyHeadcount(c: FamilyCounts) {
  const males = c.mChild + c.mTeen + c.mAdult + c.mSenior;
  const females = c.fChild + c.fTeen + c.fAdult + c.fSenior;
  return { males, females, total: males + females };
}

export function autoFamilySlots(c: FamilyCounts): FamilySlot[] {
  const { total } = familyHeadcount(c);
  if (total <= 0) return [];
  const food =
    (c.mChild + c.fChild) * 0.45 +
    c.mTeen * 0.95 +
    c.fTeen * 0.85 +
    c.mAdult * 1.1 +
    c.fAdult * 0.9 +
    (c.mSenior + c.fSenior) * 0.75;
  const spice =
    (c.mChild + c.fChild) * 0.25 +
    (c.mTeen + c.fTeen) * 0.85 +
    (c.mAdult + c.fAdult) * 1 +
    (c.mSenior + c.fSenior) * 0.65;

  const kg = (n: number) => Math.max(1, Math.round(n));
  const packs = (n: number) => Math.max(1, Math.ceil(n));

  const blueprints: { slotKey: string; label: string; qtyText: string; count: number; defaultProductId: number; match: string; catId: string }[] = [
    { slotKey: "fam_rice", label: "బియ్యం (Rice)", qtyText: `${kg(food * 4.5)} kg అంచనా`, count: kg(food * 4.5), defaultProductId: 484, match: "rice|basmati|basmathi", catId: "BIYYAM" },
    { slotKey: "fam_millets", label: "సిరిధాన్యాలు", qtyText: `${kg(food * 1.5)} kg అంచనా`, count: kg(food * 1.5), defaultProductId: 205, match: "foxtail|kodo|little millet|barnyard|browntop|finger millet|jowar millet|pearl millet|proso", catId: "MILLETS" },
    { slotKey: "fam_oil", label: "వంట నూనె", qtyText: `${kg(food * 0.9)} Ltr అంచనా`, count: kg(food * 0.9), defaultProductId: 17, match: "safflower|groundnut oil|sesame oil|coconut oil|mustard oil", catId: "OILS" },
    { slotKey: "fam_ghee", label: "దేశీ ఆవు నెయ్యి", qtyText: `${packs(food * 0.6)} ప్యాక్ అంచనా`, count: packs(food * 0.6), defaultProductId: 16, match: "ghee|ghrit", catId: "GHEE" },
    { slotKey: "fam_turdal", label: "కందిపప్పు", qtyText: `${kg(food * 0.75)} kg అంచనా`, count: kg(food * 0.75), defaultProductId: 508, match: "tur dal|toor dal", catId: "DALS" },
    { slotKey: "fam_moongdal", label: "పెసరపప్పు", qtyText: `${kg(food * 0.45)} kg అంచనా`, count: kg(food * 0.45), defaultProductId: 499, match: "moong|mung", catId: "DALS" },
    { slotKey: "fam_uraddal", label: "మినప్పప్పు", qtyText: `${kg(food * 0.45)} kg అంచనా`, count: kg(food * 0.45), defaultProductId: 512, match: "urad", catId: "DALS" },
    { slotKey: "fam_chanadal", label: "శనగపప్పు & పల్లీలు", qtyText: `${kg(food * 0.45)} kg అంచనా`, count: kg(food * 0.45), defaultProductId: 488, match: "chana|channa|groundnut|peanuts", catId: "DALS" },
    { slotKey: "fam_turmeric", label: "పసుపు పొడి", qtyText: `${packs(food * 0.6) * 100} gms అంచనా`, count: packs(food * 0.6), defaultProductId: 725, match: "turmeric", catId: "SPICES_PODIS" },
    { slotKey: "fam_chilli", label: "మిరప పొడి", qtyText: `${packs(spice * 1.6) * 100} gms అంచనా`, count: packs(spice * 1.6), defaultProductId: 679, match: "chilly|chilli|chili", catId: "SPICES_PODIS" },
    { slotKey: "fam_jeera", label: "జీలకర్ర", qtyText: `${packs(food * 0.65) * 100} gms అంచనా`, count: packs(food * 0.65), defaultProductId: 525, match: "jeera|cumin", catId: "SPICES_PODIS" },
    { slotKey: "fam_mustard", label: "ఆవాలు", qtyText: `${packs(food * 0.55) * 100} gms అంచనా`, count: packs(food * 0.55), defaultProductId: 527, match: "mustard (big)|mustard (small)|mustard big|mustard small|ter mustard", catId: "SPICES_PODIS" },
    { slotKey: "fam_fenugreek", label: "మెంతులు", qtyText: `${packs(food * 0.35) * 100} gms అంచనా`, count: packs(food * 0.35), defaultProductId: 631, match: "fenugreek|methi", catId: "SPICES_PODIS" },
    { slotKey: "fam_coriander", label: "ధనియాలు", qtyText: `${packs(food * 0.8) * 100} gms అంచనా`, count: packs(food * 0.8), defaultProductId: 687, match: "coriander", catId: "SPICES_PODIS" },
    { slotKey: "fam_pepper", label: "మిరియాలు", qtyText: `${packs(food * 0.25) * 100} gms అంచనా`, count: packs(food * 0.25), defaultProductId: 520, match: "pepper", catId: "SPICES_PODIS" },
    { slotKey: "fam_salt", label: "సైంధవ లవణం", qtyText: `${packs(total * 0.25)} kg అంచనా`, count: packs(total * 0.25), defaultProductId: 1, match: "rock salt", catId: "SWEET_SALT" },
    { slotKey: "fam_jaggery", label: "బెల్లం & తేనె", qtyText: `${packs(food * 0.8) * 500} gms అంచనా`, count: packs(food * 0.8), defaultProductId: 480, match: "jaggery|brown sugar|khandsari|pur honey|forest honey|safe wild forest honey", catId: "SWEET_SALT" },
  ];

  return blueprints
    .map((b) => ({
      slotKey: b.slotKey,
      label: b.label,
      qtyText: b.qtyText,
      count: b.count,
      defaultProductId: b.defaultProductId,
      variants: variantsFor(b.match, b.catId),
    }))
    .filter((s) => s.variants.length > 0);
}

export type NityaItem = {
  id: string;
  cat: "OILS" | "RICE_MILLETS" | "PULSES" | "SPICES_SWEET" | "HOME_POOJA";
  te: string;
  variants: Product[];
  defaultId: number;
};

const NITYA_MASTER: { id: string; cat: NityaItem["cat"]; te: string; match: string }[] = [
  { id: "desi_ghee", cat: "OILS", te: "దేశీ ఆవు నెయ్యి & పంచగవ్య ఘృతం", match: "ghee|ghrit" },
  { id: "safflower_oil", cat: "OILS", te: "కుసుమ నూనె", match: "safflower oil" },
  { id: "groundnut_oil", cat: "OILS", te: "పల్లీ నూనె", match: "groundnut oil" },
  { id: "sesame_oil", cat: "OILS", te: "నువ్వుల నూనె", match: "sesame oil" },
  { id: "coconut_oil", cat: "OILS", te: "కొబ్బరి నూనె", match: "coconut oil" },
  { id: "mustard_deepam_oil", cat: "OILS", te: "ఆవాల, ఆముదం & దీపం నూనెలు", match: "mustard oil|castor oil|deepam oil" },
  { id: "brown_rice", cat: "RICE_MILLETS", te: "బియ్యం (ముడి, పాత & బాస్మతి)", match: "rice|basmati|basmathi" },
  { id: "biyyam_ravva", cat: "RICE_MILLETS", te: "బియ్యం & ఇడ్లీ రవ్వ", match: "idly rawa|idli rawa" },
  { id: "millets_all", cat: "RICE_MILLETS", te: "సిరిధాన్యాలు", match: "foxtail|kodo|little millet|barnyard|browntop|finger millet|jowar millet|pearl millet|proso millet" },
  { id: "millets_ravva", cat: "RICE_MILLETS", te: "మిల్లెట్స్ & గోధుమ రవ్వ", match: "upma rawa|upma rava|upma rama|bajra rawa|jowar rawa|makkai rawa|wheat rawa|daliya" },
  { id: "flours_poha", cat: "RICE_MILLETS", te: "పిండి, అటుకులు & ఫ్లేక్స్", match: "flour|poha|beaten rice|flakes" },
  { id: "tur_dal", cat: "PULSES", te: "కందిపప్పు", match: "tur dal|toor dal" },
  { id: "moong_dal", cat: "PULSES", te: "పెసరపప్పు & పెసలు", match: "moong|mung" },
  { id: "urad_dal", cat: "PULSES", te: "మినప్పప్పు & మినుములు", match: "urad" },
  { id: "chana_groundnut", cat: "PULSES", te: "శనగలు, పల్లీలు & రాజ్మా", match: "chana|channa|groundnut|peanuts|rajma|kidney beans|bengal gram" },
  { id: "turmeric_chilli", cat: "SPICES_SWEET", te: "పసుపు & మిరప పొడి", match: "turmeric|chilly|chilli|chili" },
  { id: "jeera_mustard", cat: "SPICES_SWEET", te: "జీలకర్ర, ఆవాలు, మెంతులు & ధనియాలు", match: "jeera|cumin|mustard|fenugreek|coriander" },
  { id: "garam_masala_podis", cat: "SPICES_SWEET", te: "మిరియాలు & గరం మసాలా", match: "pepper|cardamom|clove|cinnamon|garam|spice powder" },
  { id: "salt_jaggery_honey", cat: "SPICES_SWEET", te: "సైంధవ లవణం, బెల్లం & తేనె", match: "rock salt|jaggery|brown sugar|khandsari|pur honey|forest honey|safe wild forest honey" },
  { id: "agarbatti_dhoop", cat: "HOME_POOJA", te: "అగరబత్తీలు, ధూప్ & కర్పూరం", match: "agarbathi|agarbatti|batti|dhoop|sambrani|camphor|wicks" },
  { id: "handwash_soaps", cat: "HOME_POOJA", te: "హ్యాండ్ వాష్, సబ్బులు & క్లీనర్లు", match: "hand wash|liquid soap|soap|floor cleaner|dish wash|dishwash|toilet cleaner" },
];

export const nityaItems: NityaItem[] = NITYA_MASTER.map((c) => {
  const variants = variantsFor(c.match, c.id);
  return { id: c.id, cat: c.cat, te: c.te, variants, defaultId: variants[0]?.id ?? 0 };
}).filter((i) => i.variants.length > 0);

export const NITYA_TABS: { id: "ALL" | NityaItem["cat"]; te: string }[] = [
  { id: "ALL", te: "అన్నీ" },
  { id: "OILS", te: "నెయ్యి & నూనెలు" },
  { id: "RICE_MILLETS", te: "బియ్యం & సిరిధాన్యాలు" },
  { id: "PULSES", te: "పప్పులు & పల్లీలు" },
  { id: "SPICES_SWEET", te: "పసుపు, కారం & తీపి" },
  { id: "HOME_POOJA", te: "సబ్బులు & పూజ" },
];

export const PAGE_SIZE = 24;

export const WHATSAPP_PHONE = "918885445486";

export function modeLabel(mode: DeliveryMode): string {
  if (mode === "KMR_PICKUP") return "Kamareddy Shop Pickup";
  if (mode === "KMR_DOOR") return "Kamareddy Door Delivery";
  return "Hyderabad Porter";
}
