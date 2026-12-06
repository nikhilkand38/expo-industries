import type { CollectionConfig, Field } from "payload";
import { adminField, anyone, isAdmin, isEditor, isLoggedIn, isSales, publishedOrEditor } from "./access";

const shapes = ["courier", "pouch", "ziplock", "bopp", "poly", "dcut", "garbage", "pvc", "roll", "bubble"];

const slugField: Field = {
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  index: true,
  admin: { position: "sidebar", description: "URL part, e.g. tamper-proof-courier-bag" },
};

const textList = (name: string, label: string, localized = false): Field => ({
  name,
  label,
  type: "array",
  fields: [{ name: "value", type: "text", required: true, localized }],
});

export const Users: CollectionConfig = {
  slug: "users",
  auth: { tokenExpiration: 60 * 60 * 8, maxLoginAttempts: 5, lockTime: 15 * 60 * 1000 },
  admin: { useAsTitle: "email", group: "Admin" },
  access: { read: isLoggedIn, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: "name", type: "text" },
    {
      name: "role",
      type: "select",
      required: true,
      defaultValue: "editor",
      saveToJWT: true,
      access: { update: adminField },
      options: [
        { label: "Super Admin", value: "admin" },
        { label: "Content Editor", value: "editor" },
        { label: "Sales (leads only)", value: "sales" },
      ],
    },
  ],
};

export const Media: CollectionConfig = {
  slug: "media",
  admin: { group: "Content" },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  upload: {
    mimeTypes: ["image/png", "image/jpeg", "image/webp", "image/avif", "application/pdf"],
    imageSizes: [
      { name: "thumb", width: 400 },
      { name: "card", width: 900 },
      { name: "hero", width: 1800 },
    ],
  },
  hooks: {
    // Suggest alt text from the file name when the editor leaves it empty.
    beforeValidate: [
      ({ data, req }) => {
        if (data && !data.alt && req.file?.name) {
          data.alt = req.file.name.replace(/\.[a-z0-9]+$/i, "").replace(/[-_]+/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
        }
        return data;
      },
    ],
  },
  fields: [{ name: "alt", type: "text", required: true, localized: true }],
};

export const Categories: CollectionConfig = {
  slug: "categories",
  admin: { useAsTitle: "name", defaultColumns: ["name", "slug", "order"], group: "Catalog" },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  defaultSort: "order",
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    slugField,
    { name: "blurb", type: "textarea", localized: true },
    { name: "shape", type: "select", required: true, options: shapes, defaultValue: "poly" },
    { name: "color", type: "text", defaultValue: "#13b38b", admin: { description: "Hex colour for the illustration" } },
    { name: "transparent", type: "checkbox" },
    { name: "image", type: "upload", relationTo: "media" },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
  ],
};

export const Products: CollectionConfig = {
  slug: "products",
  admin: { useAsTitle: "name", defaultColumns: ["name", "category", "materialTag", "_status"], group: "Catalog" },
  versions: { drafts: { schedulePublish: true }, maxPerDoc: 25 },
  access: { read: publishedOrEditor, create: isEditor, update: isEditor, delete: isEditor },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    slugField,
    { name: "sku", type: "text", admin: { position: "sidebar" } },
    { name: "category", type: "relationship", relationTo: "categories", required: true, admin: { position: "sidebar" } },
    { name: "order", type: "number", defaultValue: 0, admin: { position: "sidebar" } },
    {
      type: "tabs",
      tabs: [
        {
          label: "Content",
          fields: [
            { name: "short", type: "textarea", required: true, localized: true },
            { name: "description", type: "textarea", required: true, localized: true },
            { name: "images", type: "upload", relationTo: "media", hasMany: true },
            { name: "video", type: "text", admin: { description: "YouTube video ID (optional)" } },
            {
              name: "badges",
              type: "select",
              hasMany: true,
              options: ["Bestseller", "New", "Eco"],
            },
          ],
        },
        {
          label: "Illustration",
          fields: [
            { name: "shape", type: "select", required: true, options: shapes },
            textList("colors", "Colours (hex)"),
            { name: "transparent", type: "checkbox" },
            { name: "printed", type: "checkbox" },
            { name: "pod", type: "checkbox", label: "Has POD jacket" },
            { name: "window", type: "checkbox", label: "Has window" },
          ],
        },
        {
          label: "Specifications",
          fields: [
            { name: "material", type: "text", required: true, localized: true },
            { name: "materialTag", type: "text", required: true, admin: { description: "Filter value e.g. LDPE, HDPE, BOPP" } },
            { name: "closure", type: "text", required: true, localized: true },
            { name: "closureTag", type: "text", required: true, admin: { description: "Filter value e.g. Zipper, Peel & Seal" } },
            { name: "printing", type: "text", localized: true },
            textList("sizes", "Sizes"),
            { name: "thickness", type: "text" },
            { name: "moq", type: "text", label: "Minimum order" },
            { name: "leadTime", type: "text" },
            textList("applications", "Applications", true),
            { name: "specSheet", type: "upload", relationTo: "media", admin: { description: "Optional PDF spec sheet" } },
          ],
        },
        {
          label: "Pricing",
          fields: [
            {
              name: "priceMode",
              type: "select",
              defaultValue: "on-request",
              options: [
                { label: "Price on request", value: "on-request" },
                { label: "Indicative range", value: "range" },
                { label: "Quantity slabs", value: "slabs" },
              ],
            },
            { name: "priceUnit", type: "text", defaultValue: "per piece" },
            { name: "priceMin", type: "number", admin: { condition: (_, s) => s?.priceMode === "range" } },
            { name: "priceMax", type: "number", admin: { condition: (_, s) => s?.priceMode === "range" } },
            {
              name: "priceSlabs",
              type: "array",
              admin: { condition: (_, s) => s?.priceMode === "slabs" },
              fields: [
                { name: "minQty", type: "number", required: true },
                { name: "price", type: "number", required: true },
              ],
            },
          ],
        },
        {
          label: "FAQs",
          fields: [
            {
              name: "faqs",
              type: "array",
              fields: [
                { name: "q", type: "text", required: true, localized: true },
                { name: "a", type: "textarea", required: true, localized: true },
              ],
            },
          ],
        },
      ],
    },
  ],
};

export const Industries: CollectionConfig = {
  slug: "industries",
  admin: { useAsTitle: "name", group: "Content" },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  fields: [
    { name: "name", type: "text", required: true, localized: true },
    slugField,
    { name: "icon", type: "text", defaultValue: "ShoppingBag" },
    { name: "summary", type: "text", localized: true },
    { name: "intro", type: "textarea", localized: true },
    textList("challenges", "Challenges we solve", true),
    { name: "products", type: "relationship", relationTo: "products", hasMany: true },
    { name: "caseStudy", type: "textarea", localized: true },
  ],
};

export const Testimonials: CollectionConfig = {
  slug: "testimonials",
  admin: { useAsTitle: "name", defaultColumns: ["name", "rating", "approved"], group: "Content" },
  access: {
    read: ({ req }) => (req.user ? true : { approved: { equals: true } }),
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  fields: [
    { name: "name", type: "text", required: true },
    { name: "role", type: "text" },
    { name: "text", type: "textarea", required: true },
    { name: "rating", type: "number", min: 1, max: 5, defaultValue: 5 },
    { name: "approved", type: "checkbox", defaultValue: false, admin: { position: "sidebar", description: "Only approved reviews appear on the website" } },
  ],
};

export const Posts: CollectionConfig = {
  slug: "posts",
  admin: { useAsTitle: "title", defaultColumns: ["title", "category", "publishedAt", "_status"], group: "Content" },
  versions: { drafts: { schedulePublish: true } },
  access: { read: publishedOrEditor, create: isEditor, update: isEditor, delete: isEditor },
  fields: [
    { name: "title", type: "text", required: true, localized: true },
    slugField,
    { name: "excerpt", type: "textarea", localized: true },
    { name: "cover", type: "upload", relationTo: "media" },
    { name: "category", type: "text", defaultValue: "Guides" },
    { name: "author", type: "text", defaultValue: "Expo Packaging Team" },
    { name: "publishedAt", type: "date", admin: { position: "sidebar" } },
    { name: "content", type: "richText", localized: true },
  ],
};

export const Faqs: CollectionConfig = {
  slug: "faqs",
  admin: { useAsTitle: "q", group: "Content" },
  access: { read: anyone, create: isEditor, update: isEditor, delete: isEditor },
  defaultSort: "order",
  fields: [
    { name: "q", label: "Question", type: "text", required: true, localized: true },
    { name: "a", label: "Answer", type: "textarea", required: true, localized: true },
    { name: "topic", type: "select", defaultValue: "General", options: ["General", "Orders & MOQ", "Printing", "Delivery", "Compliance"] },
    { name: "order", type: "number", defaultValue: 0 },
  ],
};

export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  labels: { singular: "Lead", plural: "Leads" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "phone", "type", "status", "assignedTo", "createdAt"],
    group: "Sales",
    listSearchableFields: ["name", "phone", "email", "company"],
  },
  // Leads are created server-side by /api/enquiry with overrideAccess.
  access: { read: isSales, create: () => false, update: isSales, delete: isAdmin },
  fields: [
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      admin: { position: "sidebar" },
      options: [
        { label: "New", value: "new" },
        { label: "Contacted", value: "contacted" },
        { label: "Quoted", value: "quoted" },
        { label: "Won", value: "won" },
        { label: "Lost", value: "lost" },
      ],
    },
    { name: "assignedTo", type: "relationship", relationTo: "users", admin: { position: "sidebar" } },
    {
      name: "type",
      type: "select",
      defaultValue: "quote",
      options: ["quote", "quick", "sample", "catalog", "callback", "review", "assistant"],
    },
    { name: "name", type: "text", required: true },
    { name: "phone", type: "text", required: true },
    { name: "email", type: "email" },
    { name: "company", type: "text" },
    { name: "city", type: "text" },
    { name: "message", type: "textarea" },
    {
      name: "items",
      type: "array",
      fields: [
        { name: "name", type: "text" },
        { name: "qty", type: "number" },
        { name: "size", type: "text" },
        { name: "note", type: "text" },
      ],
    },
    { name: "source", type: "text", admin: { description: "Page the lead came from" } },
    { name: "artwork", type: "upload", relationTo: "media", admin: { description: "Artwork uploaded by the customer" } },
    { name: "utm", type: "json" },
    { name: "notes", type: "textarea", admin: { description: "Internal follow-up notes" } },
  ],
};

export const Subscribers: CollectionConfig = {
  slug: "subscribers",
  admin: { useAsTitle: "email", group: "Sales" },
  access: { read: isSales, create: () => false, update: isSales, delete: isAdmin },
  fields: [{ name: "email", type: "email", required: true, unique: true }],
};
