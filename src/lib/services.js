import { serviceCategories } from "../data/serviceCategories";
import { connectToDatabase } from "./mongodb";
import ServiceCategory from "../models/ServiceCategory";

let isSeeding = false;

// Initialize in-memory fallback store
if (!global._fallbackServiceCategories) {
  global._fallbackServiceCategories = structuredClone(serviceCategories).map((cat, idx) => ({
    _id: "cat_" + cat.slug,
    ...cat,
    order: idx + 1,
    subServices: cat.subServices.map((sub, sIdx) => ({
      _id: "sub_" + sub.slug,
      ...sub,
      status: "published",
      order: sIdx + 1,
    })),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }));
}

export function getFallbackServiceCategories() {
  return global._fallbackServiceCategories;
}

export async function ensureServiceCategoriesSeeded() {
  if (isSeeding) return;
  try {
    await connectToDatabase();
    const count = await ServiceCategory.countDocuments();
    if (count === 0) {
      isSeeding = true;
      await ServiceCategory.insertMany(global._fallbackServiceCategories, { ordered: false });
    }
  } catch (err) {
    console.warn("[ensureServiceCategoriesSeeded] Seeding warning:", err.message);
  } finally {
    isSeeding = false;
  }
}

export async function getServiceCategories({ search = "" } = {}) {
  try {
    await connectToDatabase();
    await ensureServiceCategoriesSeeded();

    const query = {};
    if (search && search.trim()) {
      const q = search.trim();
      query.$or = [
        { name: { $regex: q, $options: "i" } },
        { slug: { $regex: q, $options: "i" } },
        { "subServices.title": { $regex: q, $options: "i" } },
      ];
    }

    const categories = await ServiceCategory.find(query)
      .sort({ order: 1, createdAt: 1 })
      .lean();

    return {
      success: true,
      data: categories.map((c) => ({
        ...c,
        _id: c._id.toString(),
        subServices: (c.subServices || []).map((s) => ({
          ...s,
          _id: s._id ? s._id.toString() : s.slug,
        })),
      })),
    };
  } catch (err) {
    console.warn("[getServiceCategories] MongoDB fallback:", err.message);

    let list = [...global._fallbackServiceCategories];
    if (search && search.trim()) {
      const q = search.toLowerCase().trim();
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.slug.toLowerCase().includes(q) ||
          c.subServices.some((s) => s.title.toLowerCase().includes(q))
      );
    }

    return {
      success: true,
      data: list,
    };
  }
}

export async function getServiceCategoryBySlug(slug) {
  if (!slug) return null;
  const normalizedSlug = slug.toLowerCase();
  try {
    await connectToDatabase();
    await ensureServiceCategoriesSeeded();

    const cat = await ServiceCategory.findOne({
      $or: [
        { slug: { $regex: new RegExp(`^${slug}$`, "i") } },
        { _id: slug.length === 24 ? slug : null },
      ],
    }).lean();

    if (cat) {
      return {
        ...cat,
        _id: cat._id.toString(),
        subServices: (cat.subServices || []).map((s) => ({
          ...s,
          _id: s._id ? s._id.toString() : s.slug,
        })),
      };
    }
  } catch (err) {
    console.warn("[getServiceCategoryBySlug] MongoDB fallback:", err.message);
  }

  return (
    global._fallbackServiceCategories.find(
      (c) =>
        c.slug.toLowerCase() === normalizedSlug ||
        c.slug === slug ||
        c._id === slug
    ) || null
  );
}

export async function createServiceCategory(data) {
  const slug = (data.slug || data.name)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const newCategoryData = {
    name: data.name.trim(),
    slug,
    description: data.description?.trim() || "",
    heroHeading: data.heroHeading?.trim() || "",
    heroImage: data.heroImage?.trim() || "/img/services/brain-bg.webp",
    bioTitle: data.bioTitle?.trim() || "",
    bioParagraphs: Array.isArray(data.bioParagraphs) ? data.bioParagraphs.filter(Boolean) : [],
    subServices: Array.isArray(data.subServices) ? data.subServices : [],
    beyondTitle: data.beyondTitle?.trim() || `BEYOND ${data.name.toUpperCase()}`,
    beyondCards: Array.isArray(data.beyondCards) ? data.beyondCards : [],
    clientsTitle: data.clientsTitle?.trim() || "OUR CLIENTS",
    showClients: data.showClients !== undefined ? data.showClients : true,
    metaTitle: data.metaTitle?.trim() || `${data.name} | Digital Latte`,
    metaDescription: data.metaDescription?.trim() || data.description || "",
    icon: data.icon || "wrench",
    order: data.order || global._fallbackServiceCategories.length + 1,
    status: data.status || "published",
  };

  try {
    await connectToDatabase();
    await ensureServiceCategoriesSeeded();

    const created = await ServiceCategory.create(newCategoryData);
    const obj = created.toObject();

    global._fallbackServiceCategories.push({
      ...obj,
      _id: obj._id.toString(),
    });

    return { success: true, data: { ...obj, _id: obj._id.toString() } };
  } catch (err) {
    console.warn("[createServiceCategory] MongoDB fallback creation:", err.message);

    const fallbackCat = {
      _id: "cat_" + Date.now(),
      ...newCategoryData,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    global._fallbackServiceCategories.push(fallbackCat);

    return { success: true, data: fallbackCat };
  }
}

export async function updateServiceCategory(idOrSlug, data) {
  try {
    await connectToDatabase();
    await ensureServiceCategoriesSeeded();

    const query =
      idOrSlug.length === 24
        ? { _id: idOrSlug }
        : { $or: [{ slug: idOrSlug }, { _id: idOrSlug }] };

    const updated = await ServiceCategory.findOneAndUpdate(
      query,
      { $set: data },
      { new: true, runValidators: true }
    ).lean();

    if (updated) {
      const idx = global._fallbackServiceCategories.findIndex(
        (c) => c.slug === idOrSlug || c._id === idOrSlug || c._id === updated._id.toString()
      );
      if (idx !== -1) {
        global._fallbackServiceCategories[idx] = {
          ...global._fallbackServiceCategories[idx],
          ...updated,
          _id: updated._id.toString(),
        };
      }
      return { success: true, data: { ...updated, _id: updated._id.toString() } };
    }
  } catch (err) {
    console.warn("[updateServiceCategory] MongoDB fallback:", err.message);
  }

  const idx = global._fallbackServiceCategories.findIndex(
    (c) => c.slug === idOrSlug || c._id === idOrSlug
  );
  if (idx !== -1) {
    global._fallbackServiceCategories[idx] = {
      ...global._fallbackServiceCategories[idx],
      ...data,
      updatedAt: new Date().toISOString(),
    };
    return { success: true, data: global._fallbackServiceCategories[idx] };
  }

  return { success: false, message: "Service category not found" };
}

export async function deleteServiceCategory(idOrSlug) {
  try {
    await connectToDatabase();
    const query =
      idOrSlug.length === 24
        ? { _id: idOrSlug }
        : { $or: [{ slug: idOrSlug }, { _id: idOrSlug }] };

    await ServiceCategory.deleteOne(query);

    global._fallbackServiceCategories = global._fallbackServiceCategories.filter(
      (c) => c.slug !== idOrSlug && c._id !== idOrSlug
    );

    return { success: true, message: "Category deleted successfully" };
  } catch (err) {
    console.warn("[deleteServiceCategory] MongoDB fallback:", err.message);
    global._fallbackServiceCategories = global._fallbackServiceCategories.filter(
      (c) => c.slug !== idOrSlug && c._id !== idOrSlug
    );
    return { success: true, message: "Category deleted from memory" };
  }
}

// Sub-Service Operations
export async function addSubService(categorySlug, subData) {
  const subSlug = (subData.slug || subData.title)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

  const newSub = {
    title: subData.title.trim(),
    slug: subSlug,
    description: subData.description?.trim() || "",
    metaTitle: subData.metaTitle?.trim() || `${subData.title} | Digital Latte`,
    metaDescription: subData.metaDescription?.trim() || subData.description || "",
    status: subData.status || "published",
    order: subData.order || 0,
  };

  try {
    await connectToDatabase();
    await ensureServiceCategoriesSeeded();

    const category = await ServiceCategory.findOne({
      $or: [{ slug: categorySlug }, { _id: categorySlug.length === 24 ? categorySlug : null }],
    });

    if (category) {
      category.subServices.push(newSub);
      await category.save();
      const updatedObj = category.toObject();

      const idx = global._fallbackServiceCategories.findIndex(
        (c) => c.slug === categorySlug || c._id === categorySlug
      );
      if (idx !== -1) {
        global._fallbackServiceCategories[idx] = {
          ...global._fallbackServiceCategories[idx],
          subServices: updatedObj.subServices,
        };
      }

      return { success: true, data: updatedObj };
    }
  } catch (err) {
    console.warn("[addSubService] MongoDB fallback:", err.message);
  }

  const idx = global._fallbackServiceCategories.findIndex(
    (c) => c.slug === categorySlug || c._id === categorySlug
  );
  if (idx !== -1) {
    const memorySub = {
      _id: "sub_" + Date.now(),
      ...newSub,
    };
    global._fallbackServiceCategories[idx].subServices.push(memorySub);
    return { success: true, data: global._fallbackServiceCategories[idx] };
  }

  return { success: false, message: "Category not found" };
}

export async function deleteSubService(categorySlug, subSlugOrId) {
  try {
    await connectToDatabase();
    await ensureServiceCategoriesSeeded();

    const category = await ServiceCategory.findOne({
      $or: [{ slug: categorySlug }, { _id: categorySlug.length === 24 ? categorySlug : null }],
    });

    if (category) {
      category.subServices = category.subServices.filter(
        (s) => s.slug !== subSlugOrId && s._id.toString() !== subSlugOrId
      );
      await category.save();
      const updatedObj = category.toObject();

      const idx = global._fallbackServiceCategories.findIndex(
        (c) => c.slug === categorySlug || c._id === categorySlug
      );
      if (idx !== -1) {
        global._fallbackServiceCategories[idx] = {
          ...global._fallbackServiceCategories[idx],
          subServices: updatedObj.subServices,
        };
      }

      return { success: true, message: "Sub-service deleted successfully", data: updatedObj };
    }
  } catch (err) {
    console.warn("[deleteSubService] MongoDB fallback:", err.message);
  }

  const idx = global._fallbackServiceCategories.findIndex(
    (c) => c.slug === categorySlug || c._id === categorySlug
  );
  if (idx !== -1) {
    global._fallbackServiceCategories[idx].subServices = global._fallbackServiceCategories[
      idx
    ].subServices.filter((s) => s.slug !== subSlugOrId && s._id !== subSlugOrId);
    return { success: true, message: "Sub-service deleted from memory", data: global._fallbackServiceCategories[idx] };
  }

  return { success: false, message: "Category not found" };
}
