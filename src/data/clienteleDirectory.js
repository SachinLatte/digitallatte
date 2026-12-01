import clienteleLogos from "./clienteleLogos.json";

export const defaultClienteleCategories = [
  { id: "top-brands", name: "Top Brands", order: 1 },
  { id: "beauty", name: "Beauty", order: 2 },
  { id: "bfsi", name: "BFSI", order: 3 },
  { id: "fashion-retail", name: "Fashion & Retail", order: 4 },
  { id: "materials-manufacturing", name: "Materials Manufacturing", order: 5 },
  { id: "education", name: "Education", order: 6 },
  { id: "fmcg", name: "FMCG", order: 7 },
  { id: "health", name: "Health & Pharma", order: 8 },
  { id: "restaurants", name: "Restaurants", order: 9 },
  { id: "real-estate", name: "Real Estate", order: 10 },
  { id: "sports", name: "Sports", order: 11 },
  { id: "sporting-equipments", name: "Sporting Equipments", order: 12 },
  { id: "B2B", name: "B2B", order: 13 },
  { id: "travel-hospitality", name: "Travel-Hospitality", order: 14 },
  { id: "web-mobile-IT", name: "Web-App-IT", order: 15 },
  { id: "events", name: "Events & Entertainment", order: 16 },
  { id: "non-profit-organization", name: "Non Profit Organization", order: 17 },
  { id: "others", name: "Others", order: 18 },
];

function formatBrandName(logoPath) {
  if (!logoPath) return "Client";
  const filename = logoPath.split("/").pop() || "";
  let raw = filename
    .replace("-logo", "")
    .replace("_logo", "")
    .replace("-big", "")
    .replace("_new", "")
    .replace("_new1", "")
    .replace(/\.webp|\.png|\.jpg|\.svg/i, "");

  // Custom human readable map
  const nameMap = {
    "hell-energy": "HELL Energy",
    "murugappa": "Murugappa Group",
    "tim_hortons": "Tim Hortons",
    "essel": "EPL Limited",
    "goldiee": "Goldiee Group",
    "goldee-masale": "Goldiee Masale",
    "puneripaltan": "Puneri Paltan",
    "hockey-india": "Hockey India",
    "times-fashion-week": "Bombay Times Fashion Week",
    "haldiram": "Haldiram's",
    "airtel_business": "Airtel Business",
    "cadini": "Cadini",
    "dcb": "DCB Bank",
    "revae": "Revae",
    "ku": "Kaziranga University",
    "cravana": "Cravana",
    "parrys": "Parry's",
    "paawak": "Paawak",
    "sambhv": "Sambhv Steel",
    "fibreel": "Fibreel",
    "tuffex": "Tuffex",
    "iims": "IIMS",
    "blue-dart": "Blue Dart",
    "chambal-grariyals": "Chambal Gariyals",
    "bundelkhand-bulls": "Bundelkhand Bulls",
    "CarerForCancer": "Carer For Cancer",
  };

  if (nameMap[raw]) return nameMap[raw];

  return raw
    .split(/[-_]/)
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Build the bundled directory used for first render and database seeding.
function buildInitialClients() {
  const list = [];
  let currentOrder = 1;

  // Process all categories; only items in "top-brands" should have showOnHome: true
  for (const catId of Object.keys(clienteleLogos)) {
    const logos = clienteleLogos[catId] || [];
    logos.forEach((logoPath, idx) => {
      const isTopBrand = catId === "top-brands";
      const name = formatBrandName(logoPath);
      const id = `${catId}-${idx}`;

      list.push({
        id,
        _id: id,
        name,
        logo: logoPath,
        category: catId,
        showOnHome: isTopBrand,
        order: currentOrder++,
      });
    });
  }

  return list;
}

export const defaultClienteleClients = buildInitialClients();
