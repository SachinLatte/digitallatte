import { createHash } from "node:crypto";
import { connectToDatabase } from "./mongodb";
import { ClienteleCategory, ClienteleItem } from "../models/Clientele";
import { defaultClienteleCategories, defaultClienteleClients } from "../data/clienteleDirectory";

global._fallbackClientCategories ??= defaultClienteleCategories.map((category) => ({ ...category }));
global._fallbackClients ??= defaultClienteleClients.map((client) => ({ ...client }));

export function getFallbackClientCategories() {
  return global._fallbackClientCategories;
}

export function getFallbackClients() {
  return global._fallbackClients;
}

let seedPromise;

async function seedClientele() {
  await connectToDatabase();
  const catCount = await ClienteleCategory.countDocuments();
  if (catCount === 0 && global._fallbackClientCategories.length > 0) {
    await ClienteleCategory.bulkWrite(global._fallbackClientCategories.map((category) => ({
      updateOne: {
        filter: { id: category.id },
        update: { $setOnInsert: category },
        upsert: true,
      },
    })));
  }

  const clientCount = await ClienteleItem.countDocuments();
  if (clientCount === 0 && global._fallbackClients.length > 0) {
    await ClienteleItem.bulkWrite(global._fallbackClients.map((client) => ({
      updateOne: {
        // A stable ObjectId lets concurrent workers seed the same record once.
        filter: { _id: createHash("sha256").update(client.id).digest("hex").slice(0, 24) },
        update: {
          $setOnInsert: {
            name: client.name,
            logo: client.logo,
            category: client.category,
            showOnHome: Boolean(client.showOnHome),
            order: client.order || 0,
          },
        },
        upsert: true,
      },
    })));
  }
}

export function ensureClienteleSeeded() {
  seedPromise ??= seedClientele().catch((err) => {
    seedPromise = undefined;
    console.warn("[ensureClienteleSeeded] Seeding note:", err.message);
  });
  return seedPromise;
}

export async function getAllCategories() {
  try {
    await connectToDatabase();
    const categories = await ClienteleCategory.find({}).sort({ order: 1 }).lean();
    return categories.map((c) => ({
      id: c.id,
      name: c.name,
      order: c.order || 0,
      description: c.description || "",
    }));
  } catch (err) {
    console.warn("[getAllCategories] Using fallback store:", err.message);
  }
  return [...global._fallbackClientCategories].sort((a, b) => (a.order || 0) - (b.order || 0));
}

const LEGACY_BRAND_RENAMES = {
  "Hell Energy Drinks": "HELL Energy",
  "EPL Global": "EPL Limited",
  "Haldiram": "Haldiram's",
  "Parrys": "Parry's",
  "Times Fashion Week": "Bombay Times Fashion Week",
};

function normalizeClientName(name) {
  return LEGACY_BRAND_RENAMES[name] || name;
}

export async function getAllClients(filter = {}) {
  try {
    await connectToDatabase();
    const query = {};
    if (filter.category && filter.category !== "all") {
      query.category = filter.category;
    }
    if (filter.showOnHome !== undefined) {
      query.showOnHome = filter.showOnHome;
    }

    const docs = await ClienteleItem.find(query).sort({ order: 1, createdAt: 1, _id: 1 }).lean();
    return docs.map((doc) => ({
      id: doc._id.toString(),
      _id: doc._id.toString(),
      name: normalizeClientName(doc.name),
      logo: doc.logo,
      category: doc.category,
      showOnHome: Boolean(doc.showOnHome),
      order: doc.order || 0,
    }));
  } catch (err) {
    console.warn("[getAllClients] Using fallback store:", err.message);
  }

  let result = [...global._fallbackClients];
  if (filter.category && filter.category !== "all") {
    result = result.filter((c) => c.category === filter.category);
  }
  if (filter.showOnHome !== undefined) {
    result = result.filter((c) => Boolean(c.showOnHome) === Boolean(filter.showOnHome));
  }
  return result.sort((a, b) => (a.order || 0) - (b.order || 0));
}

export async function getClienteleStats() {
  const categories = await getAllCategories();
  const clients = await getAllClients();
  const homeCount = clients.filter((c) => c.showOnHome).length;

  return {
    totalClients: clients.length,
    totalCategories: categories.length,
    homepageClientsCount: homeCount,
  };
}
