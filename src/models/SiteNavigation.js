import mongoose from "mongoose";

const NavLinkSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    name: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    visible: { type: Boolean, default: true },
    hasDropdown: { type: Boolean, default: false },
    newTab: { type: Boolean, default: false },
    dropdownGroups: { type: [mongoose.Schema.Types.Mixed], default: [] },
  },
  { _id: false }
);

const MegaMenuItemSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    visible: { type: Boolean, default: true },
  },
  { _id: false }
);

const MegaMenuGroupSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    category: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    visible: { type: Boolean, default: true },
    items: { type: [MegaMenuItemSchema], default: [] },
  },
  { _id: false }
);

const SiteNavigationSchema = new mongoose.Schema(
  {
    key: { type: String, unique: true, default: "primary" },
    headerLinks: { type: [NavLinkSchema], default: [] },
    megaMenuGroups: { type: [MegaMenuGroupSchema], default: [] },
    footerLinks: { type: [NavLinkSchema], default: [] },
    copyrightAgencyText: { type: String, default: "Best Digital Agency Mumbai, India", trim: true },
    copyrightAgencyUrl: { type: String, default: "/", trim: true },
    legalLinks: { type: [NavLinkSchema], default: [] },
    updatedBy: { type: String, default: "" },
  },
  { timestamps: true }
);

export default mongoose.models.SiteNavigation || mongoose.model("SiteNavigation", SiteNavigationSchema);
