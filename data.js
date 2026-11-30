/* data.js — seed content and app state */

const CROPS = [
  { key: "tomato", name: "Tomato", emoji: "🍅", base: 26 },
  { key: "rice", name: "Rice", emoji: "🍚", base: 52 },
  { key: "onion", name: "Onion", emoji: "🧅", base: 30 },
  { key: "chilli", name: "Chilli", emoji: "🌶️", base: 42 },
  { key: "wheat", name: "Wheat", emoji: "🌾", base: 24 },
  { key: "maize", name: "Maize", emoji: "🌽", base: 21 },
  { key: "potato", name: "Potato", emoji: "🥔", base: 18 },
  { key: "cotton", name: "Cotton", emoji: "🌱", base: 68 }
];
function cropName(key) { const c = CROPS.find(c => c.key === key); return c ? c.name : key; }
function cropEmoji(key) { const c = CROPS.find(c => c.key === key); return c ? c.emoji : "🌿"; }

/* Symptom keys: yellowing, spots, powder, wilting, holes, curling, stunted */
const SYMPTOMS = [
  { key: "yellowing", label: "Yellowing leaves", icon: "🟡" },
  { key: "spots", label: "Brown / black spots", icon: "🟤" },
  { key: "powder", label: "White powder coating", icon: "⚪" },
  { key: "wilting", label: "Wilting / drooping", icon: "🥀" },
  { key: "holes", label: "Holes / chewed leaves", icon: "🕳️" },
  { key: "curling", label: "Curling / distorted leaves", icon: "🌀" },
  { key: "stunted", label: "Stunted growth", icon: "📉" }
];

const DISEASES = [
  {
    crop: "tomato", name: "Early Blight", pathogen: "Alternaria solani (fungal)",
    symptoms: ["spots", "yellowing", "curling"], severity: "High",
    cause: "Fungal spores spread by rain splash, overhead irrigation and infected plant debris.",
    organic: "Remove infected leaves. Spray neem oil 3 ml/L or Trichoderma viride 5 g/L every 7 days.",
    chemical: "Mancozeb 75% WP @ 2 g/L or Chlorothalonil 2 g/L, repeat after 10 days.",
    prevention: "Rotate with non-solanaceous crops, stake plants, drip irrigate, mulch soil."
  },
  {
    crop: "tomato", name: "Tomato Leaf Curl Virus", pathogen: "Begomovirus (whitefly vectored)",
    symptoms: ["curling", "stunted", "yellowing"], severity: "High",
    cause: "Transmitted by whiteflies; infected seedlings and nearby host weeds are the main source.",
    organic: "Install yellow sticky traps, remove infected plants, spray neem 5 ml/L to suppress whiteflies.",
    chemical: "Imidacloprid 0.3 ml/L for vector control (follow label), no direct virus cure.",
    prevention: "Use resistant hybrids, raise nursery under insect-proof net, control weeds."
  },
  {
    crop: "rice", name: "Bacterial Leaf Blight", pathogen: "Xanthomonas oryzae",
    symptoms: ["yellowing", "wilting", "curling"], severity: "High",
    cause: "Bacteria spread by flood water, wind-driven rain and infected stubble.",
    organic: "Drain the field, spray Pseudomonas fluorescens 10 g/L, avoid excess nitrogen.",
    chemical: "Streptocycline 0.3 g/L + Copper oxychloride 2.5 g/L at early symptoms.",
    prevention: "Use resistant varieties, balanced fertiliser, avoid clipping seedling tips."
  },
  {
    crop: "rice", name: "Rice Blast", pathogen: "Magnaporthe oryzae (fungal)",
    symptoms: ["spots", "wilting", "yellowing"], severity: "High",
    cause: "High humidity, cool nights and excess nitrogen favour diamond-shaped lesions.",
    organic: "Trichoderma soil application, silicon nutrition, avoid late evening irrigation.",
    chemical: "Tricyclazole 75% WP 0.6 g/L at boot leaf stage, repeat after 12 days.",
    prevention: "Resistant varieties, split nitrogen doses, keep field bunds clean."
  },
  {
    crop: "onion", name: "Purple Blotch", pathogen: "Alternaria porri (fungal)",
    symptoms: ["spots", "curling", "wilting"], severity: "Medium",
    cause: "Warm humid weather and dense planting help spores spread quickly.",
    organic: "Neem oil 3 ml/L + Bacillus subtilis, remove badly infected leaves.",
    chemical: "Mancozeb 2 g/L or Difenoconazole 0.5 ml/L, alternate actives.",
    prevention: "Wider spacing, drip irrigation, 3-year rotation, destroy crop residue."
  },
  {
    crop: "onion", name: "Downy Mildew", pathogen: "Peronospora destructor",
    symptoms: ["yellowing", "powder", "stunted"], severity: "Medium",
    cause: "Cool, moist nights with long leaf wetness; wind-borne spores.",
    organic: "Copper soap spray, improve airflow, irrigate in the morning.",
    chemical: "Metalaxyl + Mancozeb 2 g/L, repeat after 10 days if weather stays wet.",
    prevention: "Certified seed, avoid overhead irrigation, rotate with cereals."
  },
  {
    crop: "chilli", name: "Anthracnose / Fruit Rot", pathogen: "Colletotrichum spp.",
    symptoms: ["spots", "wilting", "stunted"], severity: "High",
    cause: "Splashing rain spreads spores to fruit; infected seed and debris carry it over.",
    organic: "Trichoderma drench, remove infected fruit, spray neem + garlic extract.",
    chemical: "Azoxystrobin 1 ml/L or Carbendazim 1 g/L at 15-day intervals.",
    prevention: "Stake plants, avoid overhead irrigation, certified seed treatment."
  },
  {
    crop: "chilli", name: "Thrips Leaf Curl", pathogen: "Thrips palmi (pest)",
    symptoms: ["curling", "stunted", "yellowing"], severity: "Medium",
    cause: "Thrips feed on young leaves and transmit tospoviruses.",
    organic: "Blue sticky traps, neem 5 ml/L, release predatory mites.",
    chemical: "Spinosad 0.3 ml/L or Fipronil 2 ml/L, rotate modes of action.",
    prevention: "Border crops, weekly scouting, avoid excess nitrogen."
  },
  {
    crop: "wheat", name: "Yellow Rust", pathogen: "Puccinia striiformis",
    symptoms: ["yellowing", "spots", "wilting"], severity: "High",
    cause: "Cool humid weather with wind-borne rust spores over long distances.",
    organic: "Early sowing, resistant varieties, remove volunteer wheat plants.",
    chemical: "Propiconazole 1 ml/L or Tebuconazole 1 ml/L at first stripe symptoms.",
    prevention: "Rust-resistant seed, balanced nitrogen, timely sowing."
  },
  {
    crop: "wheat", name: "Powdery Mildew", pathogen: "Blumeria graminis",
    symptoms: ["powder", "curling", "stunted"], severity: "Medium",
    cause: "Dense canopy, high humidity and low light favour white powdery growth.",
    organic: "Sulphur 80% WP 2 g/L, improve spacing and airflow.",
    chemical: "Hexaconazole 1 ml/L or Tebuconazole 1 ml/L at 15-day interval.",
    prevention: "Avoid over-fertilising, use clean seed, rotate crops."
  },
  {
    crop: "maize", name: "Fall Armyworm", pathogen: "Spodoptera frugiperda (pest)",
    symptoms: ["holes", "wilting", "yellowing"], severity: "High",
    cause: "Moths lay eggs on young whorls; larvae chew ragged holes and excrete frass.",
    organic: "Hand-pick larvae, apply neem 5 ml/L into whorls, sand + lime in whorls.",
    chemical: "Emamectin benzoate 0.4 g/L or Chlorantraniliprole 0.4 ml/L into whorls.",
    prevention: "Pheromone traps, timely sowing, intercropping with legumes."
  },
  {
    crop: "maize", name: "Turcicum Leaf Blight", pathogen: "Exserohilum turcicum",
    symptoms: ["spots", "yellowing", "wilting"], severity: "Medium",
    cause: "Long wet nights and crop residue carry fungal spores to new leaves.",
    organic: "Trichoderma residue treatment, crop rotation, remove lower infected leaves.",
    chemical: "Mancozeb 2.5 g/L or Zineb 2 g/L at 10-day intervals.",
    prevention: "Resistant hybrids, residue management, balanced nutrition."
  }
];

const TOOLS = [
  { view: "disease", icon: "🍃", title: "disease", desc: "diseaseDesc" },
  { view: "weather", icon: "🌦️", title: "weather", desc: "weatherDesc" },
  { view: "marketplace", icon: "🛒", title: "marketplace", desc: "marketDesc" },
  { view: "experts", icon: "👩‍🌾", title: "experts", desc: "expertsDesc" },
  { view: "analytics", icon: "📈", title: "analytics", desc: "analyticsDesc" },
  { view: "finance", icon: "💰", title: "finance", desc: "financeDesc" }
];

const EXPERTS = [
  { id: "X1", name: "Dr. Ananya Rao", specialty: "Agronomist · cereals & pulses", langs: "English, Kannada, Hindi", rating: 4.9, fee: 250, initials: "AR" },
  { id: "X2", name: "Suresh Kumar", specialty: "Soil scientist · soil health", langs: "English, Telugu", rating: 4.7, fee: 200, initials: "SK" },
  { id: "X3", name: "Fatima Sheikh", specialty: "Plant pathologist · disease", langs: "English, Hindi, Urdu", rating: 4.8, fee: 300, initials: "FS" },
  { id: "X4", name: "Mahesh Patil", specialty: "Market advisor · mandi prices", langs: "English, Marathi, Hindi", rating: 4.6, fee: 150, initials: "MP" },
  { id: "X5", name: "Dr. Latha Menon", specialty: "Horticulture · vegetables", langs: "English, Malayalam, Tamil", rating: 4.9, fee: 275, initials: "LM" },
  { id: "X6", name: "Vikram Singh", specialty: "Machinery & farm finance", langs: "English, Hindi, Punjabi", rating: 4.5, fee: 180, initials: "VS" }
];

const SCHEMES = [
  { id: "S1", name: "Kisan Credit Card (KCC)", benefit: "Crop loan up to ₹3,00,000 at 4% effective interest", elig: "All landholding farmers, tenant farmers and oral lessees", icon: "💳" },
  { id: "S2", name: "PM-KISAN", benefit: "₹6,000 per year in three instalments", elig: "Small and marginal landholding farmer families", icon: "🏛️" },
  { id: "S3", name: "PM Fasal Bima Yojana", benefit: "Crop insurance — 2% premium for kharif, 1.5% for rabi", elig: "All farmers growing notified crops in notified areas", icon: "🛡️" },
  { id: "S4", name: "Soil Health Card", benefit: "Free soil test with crop-wise nutrient recommendation", elig: "Every farmer, once in two years", icon: "🧪" },
  { id: "S5", name: "Agriculture Infrastructure Fund", benefit: "3% interest subvention on loans up to ₹2 crore", elig: "FPOs, agri-entrepreneurs, primary processing units", icon: "🏗️" },
  { id: "S6", name: "Micro-Irrigation Subsidy", benefit: "55–60% subsidy on drip and sprinkler systems", elig: "Farmers with assured water source and land records", icon: "💧" }
];

const CITIES = [
  { name: "Shivamogga", lat: 13.93, lon: 75.57 },
  { name: "Mysuru", lat: 12.30, lon: 76.65 },
  { name: "Bengaluru", lat: 12.97, lon: 77.59 },
  { name: "Hubballi", lat: 15.36, lon: 75.12 },
  { name: "Davanagere", lat: 14.46, lon: 75.92 },
  { name: "Mangaluru", lat: 12.91, lon: 74.86 },
  { name: "Belagavi", lat: 15.85, lon: 74.50 },
  { name: "Hyderabad", lat: 17.39, lon: 78.49 },
  { name: "Chennai", lat: 13.08, lon: 80.27 },
  { name: "Mumbai", lat: 19.08, lon: 72.88 },
  { name: "Pune", lat: 18.52, lon: 73.86 },
  { name: "Delhi", lat: 28.61, lon: 77.21 }
];

const MANDI = [
  { crop: "Tomato (Grade A)", market: "Bengaluru", prices: { Shivamogga: 26, Mysuru: 28, Bengaluru: 34, Hubballi: 29 }, reco: "Sell in Bengaluru (+21%)", cls: "badge-accepted" },
  { crop: "Sona Masoori Rice", market: "Bengaluru", prices: { Shivamogga: 52, Mysuru: 54, Bengaluru: 58, Hubballi: 53 }, reco: "Hold 4 days / high demand", cls: "badge-open" },
  { crop: "Red Onion", market: "Mysuru", prices: { Shivamogga: 30, Mysuru: 35, Bengaluru: 34, Hubballi: 32 }, reco: "Direct bid target ₹35+", cls: "badge-accepted" },
  { crop: "Green Chilli", market: "Hubballi", prices: { Shivamogga: 42, Mysuru: 44, Bengaluru: 46, Hubballi: 49 }, reco: "Strong Hubballi wholesale demand", cls: "badge-accepted" },
  { crop: "Wheat", market: "Hubballi", prices: { Shivamogga: 23, Mysuru: 24, Bengaluru: 25, Hubballi: 27 }, reco: "Sell in Hubballi (+17%)", cls: "badge-accepted" }
];

const ANALYTICS = {
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
  revenue: [18400, 21200, 26800, 24100, 31500, 34200],
  yields: [{ crop: "Tomato", q: 92 }, { crop: "Rice", q: 68 }, { crop: "Onion", q: 110 }, { crop: "Chilli", q: 44 }, { crop: "Maize", q: 76 }],
  plots: [
    { plot: "Plot A", crop: "Tomato", area: "2.4 acre", yield: "92 qtl", soil: 78 },
    { plot: "Plot B", crop: "Rice", area: "3.1 acre", yield: "68 qtl", soil: 64 },
    { plot: "Plot C", crop: "Onion", area: "1.6 acre", yield: "110 qtl", soil: 71 },
    { plot: "Plot D", crop: "Chilli", area: "1.2 acre", yield: "44 qtl", soil: 52 }
  ]
};

const DEFAULT_STATE = {
  farmerName: "Ramesh Gowda",
  farmerLoc: "Shivamogga",
  buyerName: "FreshMart Wholesalers",
  farmerPoints: 250,
  walletBalance: 25000,
  weatherPlace: "Shivamogga",
  products: [
    { id: "P101", product_name: "Organic Tomato", crop: "tomato", farmer_name: "Ramesh Gowda", quantity: 250, price: 26, quality: "Grade A", location: "Shivamogga", status: "open", emoji: "🍅", img: "" },
    { id: "P102", product_name: "Sona Masoori Rice", crop: "rice", farmer_name: "Basavaraj Patil", quantity: 500, price: 52, quality: "Grade A", location: "Mysuru", status: "open", emoji: "🍚", img: "" },
    { id: "P103", product_name: "Red Onion", crop: "onion", farmer_name: "Lakshmi Devi", quantity: 300, price: 30, quality: "Organic Certified", location: "Hubballi", status: "open", emoji: "🧅", img: "" },
    { id: "P104", product_name: "Green Chilli", crop: "chilli", farmer_name: "Ramesh Gowda", quantity: 120, price: 42, quality: "Grade A", location: "Shivamogga", status: "open", emoji: "🌶️", img: "" }
  ],
  bids: [
    { id: "B201", product_id: "P101", buyer_name: "FreshMart Wholesalers", bid_amount: 7200, status: "pending" },
    { id: "B202", product_id: "P101", buyer_name: "Metro Agro Retail", bid_amount: 7600, status: "pending" },
    { id: "B203", product_id: "P102", buyer_name: "FreshMart Wholesalers", bid_amount: 27000, status: "pending" }
  ],
  walletTx: [{ type: "Credit", details: "Initial sandbox deposit", amount: "+₹25,000" }],
  equipment: [
    { id: "E1", name: "Solar Sprayer Pump (16L)", sponsor: "KisanTech Partner", price: 3200, maxPts: 150, emoji: "🔋", img: "" },
    { id: "E2", name: "Hybrid Tomato Seed Pack (1kg)", sponsor: "GreenSeed Co.", price: 950, maxPts: 100, emoji: "🌱", img: "" },
    { id: "E3", name: "Organic Bio-Fertilizer (25kg)", sponsor: "BioGrow India", price: 1400, maxPts: 120, emoji: "🪴", img: "" }
  ],
  consults: [],
  applications: [],
  scans: []
};

let state = JSON.parse(JSON.stringify(DEFAULT_STATE));

function loadState() {
  try {
    const raw = localStorage.getItem("agri.state.v1");
    if (!raw) return;
    const saved = JSON.parse(raw);
    state = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), saved);
    ["products", "bids", "walletTx", "equipment", "consults", "applications", "scans"].forEach(k => {
      if (!Array.isArray(state[k])) state[k] = JSON.parse(JSON.stringify(DEFAULT_STATE[k]));
    });
  } catch (e) { /* ignore corrupt storage */ }
}
function saveState() {
  try { localStorage.setItem("agri.state.v1", JSON.stringify(state)); } catch (e) { /* quota */ }
}
