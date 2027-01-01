"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import {
  ImagePlus,
  Layers3,
  MapPin,
  Pencil,
  Plus,
  Power,
  Shirt,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { Skeleton } from "@/component/shared/LoadingSkeleton";

const TYPES = [
  {
    value: "venue",
    label: "Venue",
    icon: MapPin,
    hint: "Wedding halls, gardens and event spaces",
  },
  {
    value: "dress",
    label: "Dress",
    icon: Shirt,
    hint: "Bride and groom outfits",
  },
  {
    value: "service",
    label: "Service",
    icon: Sparkles,
    hint: "Planning and wedding services with packages",
  },
];
const SERVICE_CATEGORIES = [
  { value: "planning", label: "Wedding planning" },
  { value: "venue-booking", label: "Venue booking" },
  { value: "makeup", label: "Bridal makeup" },
  { value: "photography", label: "Photography & video" },
  { value: "catering", label: "Food & catering" },
  { value: "decoration", label: "Decoration & design" },
  { value: "entertainment", label: "Entertainment" },
  { value: "cakes", label: "Wedding cakes & sweets" },
  { value: "mehendi", label: "Mehendi artist" },
  { value: "invitations", label: "Digital invitations & RSVP" },
  { value: "transport", label: "Guest transport" },
  { value: "accommodation", label: "Guest stay & accommodation" },
  { value: "attire", label: "Attire & jewelry rental" },
  { value: "other", label: "Other wedding service" },
];
const ITEM_OPTIONS = [
  {
    type: "venue",
    value: "venue",
    label: "Venue",
    hint: "Halls, gardens and event spaces",
    icon: MapPin,
  },
  {
    type: "dress",
    value: "dress",
    label: "Dress",
    hint: "Bride and groom outfits",
    icon: Shirt,
  },
  ...SERVICE_CATEGORIES.map((category) => ({
    ...category,
    type: "service",
    hint: "Service details and packages",
    icon: Sparkles,
  })),
];
const SERVICE_FIELDS = {
  planning: [
    {
      name: "planningStyle",
      label: "Planning style",
      placeholder: "Full planning, day-of coordination",
      required: true,
    },
    {
      name: "planningMeetings",
      label: "Included meetings",
      placeholder: "2 planning meetings",
      required: true,
    },
  ],
  "venue-booking": [
    {
      name: "venueStyle",
      label: "Venue style",
      placeholder: "Garden, ballroom, rooftop",
      required: true,
    },
    {
      name: "guestCapacity",
      label: "Guest capacity",
      placeholder: "Up to 300 guests",
      required: true,
    },
  ],
  makeup: [
    {
      name: "makeupStyle",
      label: "Makeup styles",
      placeholder: "Traditional, soft glam, HD",
      required: true,
    },
    {
      name: "trialIncluded",
      label: "Trial session",
      placeholder: "1 trial session included",
      required: true,
    },
  ],
  photography: [
    {
      name: "coverageHours",
      label: "Coverage hours",
      placeholder: "8 hours",
      required: true,
    },
    {
      name: "deliverables",
      label: "Photo/video deliverables",
      placeholder: "Edited photos, highlight film",
      required: true,
    },
  ],
  catering: [
    {
      name: "cuisineStyle",
      label: "Cuisine / menu style",
      placeholder: "Bangladeshi, fusion, buffet",
      required: true,
    },
    {
      name: "pricePerGuest",
      label: "Price per guest",
      placeholder: "৳650 / guest",
      required: true,
    },
    {
      name: "foodService",
      label: "Service format",
      placeholder: "Buffet, plated, live stations",
      required: true,
    },
  ],
  decoration: [
    {
      name: "designStyle",
      label: "Design style",
      placeholder: "Floral, traditional, modern",
      required: true,
    },
    {
      name: "eventCoverage",
      label: "Event coverage",
      placeholder: "Stage, tables and entrance",
      required: true,
    },
    {
      name: "floralSetup",
      label: "Floral setup",
      placeholder: "Fresh flowers, artificial or mixed",
      required: true,
    },
  ],
  entertainment: [
    {
      name: "actType",
      label: "Entertainment type",
      placeholder: "DJ, live band, MC",
      required: true,
    },
    {
      name: "performanceDuration",
      label: "Performance duration",
      placeholder: "4 hours",
      required: true,
    },
  ],
  cakes: [
    {
      name: "cakeStyle",
      label: "Cake / sweet style",
      placeholder: "Custom cake, Bengali sweets",
      required: true,
    },
    {
      name: "servingCapacity",
      label: "Serving capacity",
      placeholder: "Serves 150 guests",
      required: true,
    },
  ],
  mehendi: [
    {
      name: "designStyle",
      label: "Design style",
      placeholder: "Traditional, Arabic, custom",
      required: true,
    },
    {
      name: "artistCount",
      label: "Artist count",
      placeholder: "2 artists",
      required: true,
    },
  ],
  invitations: [
    {
      name: "deliveryFormat",
      label: "Delivery format",
      placeholder: "Mobile invitation, printed card",
      required: true,
    },
    {
      name: "rsvpIncluded",
      label: "RSVP collection",
      placeholder: "Included / optional",
      required: true,
    },
  ],
  transport: [
    {
      name: "vehicleTypes",
      label: "Vehicle types",
      placeholder: "Shuttle, minibus, car",
      required: true,
    },
    {
      name: "pickupAreas",
      label: "Pickup areas",
      placeholder: "Dhaka city, airport",
      required: true,
    },
  ],
  accommodation: [
    {
      name: "roomOptions",
      label: "Stay options",
      placeholder: "Hotel, guest house, room block",
      required: true,
    },
    {
      name: "guestCapacity",
      label: "Room capacity",
      placeholder: "Up to 40 rooms",
      required: true,
    },
  ],
  attire: [
    {
      name: "collectionScope",
      label: "Outfit collection",
      placeholder: "Bride, groom, family",
      required: true,
    },
    {
      name: "rentalPeriod",
      label: "Rental period",
      placeholder: "Per event / per day",
      required: true,
    },
  ],
  other: [
    {
      name: "serviceScope",
      label: "Service scope",
      placeholder: "What this service covers",
      required: true,
    },
  ],
};
const emptyAttributes = (serviceType) =>
  Object.fromEntries(
    (SERVICE_FIELDS[serviceType] || []).map((field) => [field.name, ""]),
  );
const emptyDetails = (type) =>
  type === "venue"
    ? {
        location: "",
        capacity: "",
        price: "",
        venueType: "Indoor",
        amenities: "",
      }
    : type === "dress"
      ? {
          collection: "female",
          priceAmount: "",
          pricePeriod: "day",
          fabric: "",
          colors: "",
        }
      : {
          serviceType: "planning",
          longDescription: "",
          attributes: emptyAttributes("planning"),
          packages: [{ name: "", price: "", features: "" }],
        };
const newDraft = (type = "venue") => ({
  type,
  name: "",
  description: "",
  imageUrl: "",
  imagePublicId: "",
  active: true,
  details: emptyDetails(type),
});
const apiError = async (response, fallback) => {
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data?.error?.message || fallback);
  return data;
};
const splitList = (value) =>
  value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);
const itemSummary = (item) =>
  item.type === "venue"
    ? `${item.details?.location || "Location not set"} · ${item.details?.price || "Price not set"}`
    : item.type === "dress"
      ? `${item.details?.fabric || "Fabric not set"} · ${item.details?.priceAmount ? `৳${item.details.priceAmount} / ${item.details.pricePeriod}` : "Price not set"}`
      : (item.details?.packages || [])
          .map((pack) => `${pack.name}: ${pack.price}`)
          .join(" · ") || "No package details";
const itemTypeLabel = (item) =>
  item.type === "service"
    ? SERVICE_CATEGORIES.find(
        (category) => category.value === item.details?.serviceType,
      )?.label || "Other service"
    : TYPES.find((type) => type.value === item.type)?.label || "Catalog item";

export default function AdminCatalog() {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const [draft, setDraft] = useState(newDraft());
  const [editingId, setEditingId] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [dialogOpen, setDialogOpen] = useState(false);

  async function loadItems() {
    setError("");
    try {
      const data = await apiError(
        await fetch("/api/admin/catalog", { cache: "no-store" }),
        "Could not load catalog items.",
      );
      setItems(data.items || []);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void Promise.resolve().then(loadItems);
  }, []);

  const visibleItems = useMemo(() => {
    if (filter === "all") return items;
    if (filter.startsWith("service:"))
      return items.filter(
        (item) =>
          item.type === "service" &&
          item.details?.serviceType === filter.slice("service:".length),
      );
    return items.filter((item) => item.type === filter.slice("type:".length));
  }, [items, filter]);
  const totalByType = (type) =>
    items.filter((item) => item.type === type).length;

  function closeDialog() {
    setDialogOpen(false);
    setEditingId("");
    setDraft(newDraft());
    setFile(null);
    setPreview("");
  }

  function startCreate() {
    setEditingId("");
    setDraft(newDraft());
    setFile(null);
    setPreview("");
    setError("");
    setDialogOpen(true);
  }

  function startEdit(item) {
    const details = item.details || {};
    const detailDraft =
      item.type === "venue"
        ? {
            location: details.location || "",
            capacity: details.capacity || "",
            price: details.price || "",
            venueType: details.venueType || "Indoor",
            amenities: (details.amenities || []).join(", "),
          }
        : item.type === "dress"
          ? {
              collection: details.collection || "female",
              priceAmount: String(details.priceAmount ?? ""),
              pricePeriod: details.pricePeriod || "day",
              fabric: details.fabric || "",
              colors: (details.colors || []).join(", "),
            }
          : {
              serviceType: details.serviceType || "other",
              longDescription: details.longDescription || "",
              attributes: {
                ...emptyAttributes(details.serviceType || "other"),
                ...(details.attributes || {}),
              },
              packages: (details.packages || []).map((pack) => ({
                name: pack.name || "",
                price: pack.price || "",
                features: (pack.features || []).join(", "),
              })),
            };
    setEditingId(item._id);
    setDraft({
      type: item.type,
      name: item.name || "",
      description: item.description || "",
      imageUrl: item.imageUrl || "",
      imagePublicId: item.imagePublicId || "",
      active: item.active !== false,
      details: detailDraft,
    });
    setFile(null);
    setPreview("");
    setError("");
    setDialogOpen(true);
  }

  function changeType(option) {
    setDraft((current) => ({
      ...current,
      type: option.type,
      details: {
        ...emptyDetails(option.type),
        ...(option.type === "service"
          ? {
              serviceType: option.value,
              attributes: emptyAttributes(option.value),
            }
          : {}),
      },
    }));
    setFile(null);
    setPreview("");
  }

  function changeDetail(name, value) {
    setDraft((current) => ({
      ...current,
      details: { ...current.details, [name]: value },
    }));
  }

  async function uploadImage() {
    if (!file) return { imageUrl: draft.imageUrl, imagePublicId: draft.imagePublicId };
    const formData = new FormData();
    formData.append("image", file);
    const data = await apiError(
      await fetch("/api/admin/catalog/upload", {
        method: "POST",
        body: formData,
      }),
      "Image upload failed.",
    );
    return { imageUrl: data.imageUrl, imagePublicId: data.imagePublicId };
  }

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setNotice("");
    try {
      const image = await uploadImage();
      if (!image.imageUrl) throw new Error("Add an item image before saving.");
      const details =
        draft.type === "venue"
          ? {
              location: draft.details.location.trim(),
              capacity: draft.details.capacity.trim(),
              price: draft.details.price.trim(),
              venueType: draft.details.venueType,
              amenities: splitList(draft.details.amenities),
            }
          : draft.type === "dress"
            ? {
                collection: draft.details.collection,
                priceAmount: Number(draft.details.priceAmount),
                pricePeriod: draft.details.pricePeriod,
                fabric: draft.details.fabric.trim(),
                colors: splitList(draft.details.colors),
              }
            : {
                serviceType: draft.details.serviceType,
                longDescription: draft.details.longDescription.trim(),
                attributes: draft.details.attributes,
                packages: draft.details.packages.map((pack) => ({
                  name: pack.name.trim(),
                  price: pack.price.trim(),
                  features: splitList(pack.features),
                })),
              };
      const payload = {
        type: draft.type,
        name: draft.name.trim(),
        description: draft.description.trim(),
        imageUrl: image.imageUrl,
        imagePublicId: image.imagePublicId,
        active: draft.active,
        details,
      };
      const response = await fetch(
        editingId ? `/api/admin/catalog/${editingId}` : "/api/admin/catalog",
        {
          method: editingId ? "PATCH" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        },
      );
      const data = await apiError(
        response,
        "Could not save this catalog item.",
      );
      setItems((current) =>
        editingId
          ? current.map((item) => (item._id === editingId ? data.item : item))
          : [data.item, ...current],
      );
      setNotice(editingId ? "Catalog item updated." : "Catalog item added.");
      closeDialog();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleActive(item) {
    setError("");
    try {
      const data = await apiError(
        await fetch(`/api/admin/catalog/${item._id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ active: !item.active }),
        }),
        "Could not update item visibility.",
      );
      setItems((current) =>
        current.map((entry) => (entry._id === item._id ? data.item : entry)),
      );
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  async function removeItem(item) {
    if (!window.confirm(`Delete “${item.name}” from your catalog?`)) return;
    setError("");
    try {
      await apiError(
        await fetch(`/api/admin/catalog/${item._id}`, { method: "DELETE" }),
        "Could not delete this catalog item.",
      );
      setItems((current) => current.filter((entry) => entry._id !== item._id));
      setNotice("Catalog item deleted.");
    } catch (requestError) {
      setError(requestError.message);
    }
  }

  const title =
    ITEM_OPTIONS.find(
      (option) =>
        option.type === draft.type &&
        (option.type !== "service" ||
          option.value === draft.details.serviceType),
    )?.label || "Catalog item";
  const imageSource = preview || draft.imageUrl;

  return (
    <div className="animate-enter">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[.17em] text-[#a95f65]">
            Content management
          </p>
          <h1 className="mt-2 font-serif text-3xl font-semibold tracking-tight sm:text-[38px]">
            CMS catalog
          </h1>
          <p className="mt-2 max-w-2xl text-sm text-[#898078]">
            Add and manage venues, dresses and wedding services from one
            workspace.
          </p>
        </div>
        <button
          type="button"
          onClick={startCreate}
          className="inline-flex items-center gap-2 rounded-full bg-[#a95f65] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#914e55]"
        >
          <Plus size={15} /> Add catalog item
        </button>
      </div>
      {error && (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-4 py-3 text-sm text-[#963d3d]"
        >
          {error}
        </div>
      )}
      {notice && (
        <div
          role="status"
          className="mt-5 rounded-xl border border-[#d7e5d1] bg-[#f2f7ef] px-4 py-3 text-sm text-[#496744]"
        >
          {notice}
        </div>
      )}
      <section className="mt-6 grid gap-3 sm:grid-cols-3">
        {TYPES.map(({ value, label, hint, icon: Icon }) => (
          <article
            key={value}
            className="flex items-center gap-3 rounded-2xl border border-[#eae7e1] bg-white p-4"
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
              <Icon size={17} />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-medium text-[#898078]">{label}</p>
              <div className="mt-1 text-xl font-semibold">
                {loading ? (
                  <Skeleton className="h-6 w-8" />
                ) : (
                  totalByType(value)
                )}
              </div>
              <p className="mt-1 truncate text-[10px] text-[#a09890]">{hint}</p>
            </div>
          </article>
        ))}
      </section>
      <section className="mt-5 overflow-hidden rounded-2xl border border-[#eae7e1] bg-white">
        <div className="flex flex-col gap-3 border-b border-[#efede8] p-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
          <div>
            <h2 className="font-serif text-xl font-semibold">Your catalog</h2>
            <p className="mt-1 text-xs text-[#918880]">
              View and update the content your team has added.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {[
              { value: "all", label: "All items" },
              ...TYPES.map((type) => ({
                ...type,
                value: `type:${type.value}`,
              })),
            ].map((type) => (
              <button
                key={type.value}
                type="button"
                onClick={() => setFilter(type.value)}
                className={`rounded-full px-3 py-2 text-[10px] font-semibold transition ${filter === type.value ? "bg-[#302725] text-white" : "bg-[#f5f3ef] text-[#766b66] hover:bg-[#ede9e4]"}`}
              >
                {type.label}
              </button>
            ))}
            <select
              aria-label="Filter by service category"
              value={filter.startsWith("service:") ? filter : ""}
              onChange={(event) => setFilter(event.target.value || "all")}
              className="rounded-full border border-[#eee9e4] bg-white px-3 py-2 text-[10px] font-semibold text-[#766b66] outline-none focus:border-[#bd8a85]"
            >
              <option value="">Service category</option>
              {SERVICE_CATEGORIES.map((category) => (
                <option
                  key={category.value}
                  value={`service:${category.value}`}
                >
                  {category.label}
                </option>
              ))}
            </select>
          </div>
        </div>
        {loading ? (
          <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {[0, 1, 2].map((n) => (
              <div
                key={n}
                className="rounded-xl border border-[#eae7e1] bg-white p-3"
              >
                <Skeleton className="h-36 w-full rounded-xl" />
                <Skeleton className="mt-4 h-4 w-2/3" />
                <Skeleton className="mt-2 h-3 w-full" />
                <Skeleton className="mt-2 h-3 w-4/5" />
                <Skeleton className="mt-4 h-8 w-full" />
              </div>
            ))}
          </div>
        ) : visibleItems.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <Layers3 className="mx-auto text-[#bd8a85]" size={25} />
            <p className="mt-3 text-sm font-semibold">
              {items.length
                ? "No items in this category"
                : "Your catalog is empty"}
            </p>
            <p className="mt-1 text-xs text-[#918880]">
              Add a venue, dress or service to start building your catalog.
            </p>
            <button
              type="button"
              onClick={startCreate}
              className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#e8dcd5] px-3.5 py-2 text-xs font-semibold text-[#a95f65]"
            >
              <Plus size={13} /> Add first item
            </button>
          </div>
        ) : (
          <div className="grid gap-3 p-4 sm:grid-cols-2 xl:grid-cols-3">
            {visibleItems.map((item) => (
              <article
                key={item._id}
                className="overflow-hidden rounded-xl border border-[#eeeae5] bg-white"
              >
                <div className="relative h-40 bg-[#f5f3ef]">
                  {item.imageUrl ? (
                    <Image
                      unoptimized
                      fill
                      sizes="(max-width: 640px) 100vw, 33vw"
                      src={item.imageUrl}
                      alt={item.name}
                      className="object-cover"
                    />
                  ) : (
                    <div className="grid h-full place-items-center text-[#b4aaa2]">
                      <ImagePlus size={24} />
                    </div>
                  )}
                  <span
                    className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide ${item.active ? "bg-white/95 text-[#577550]" : "bg-white/95 text-[#8b8179]"}`}
                  >
                    {item.active ? "Active" : "Hidden"}
                  </span>
                  <span className="absolute right-3 top-3 rounded-full bg-[#302725]/75 px-2.5 py-1 text-[9px] font-semibold text-white">
                    {itemTypeLabel(item)}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="truncate text-sm font-semibold">
                    {item.name}
                  </h3>
                  <p className="mt-1 line-clamp-2 min-h-8 text-[11px] leading-4 text-[#898078]">
                    {item.description}
                  </p>
                  <p className="mt-3 truncate text-[10px] text-[#a0958e]">
                    {itemSummary(item)}
                  </p>
                  <div className="mt-4 flex items-center justify-between border-t border-[#f0eeea] pt-3">
                    <button
                      type="button"
                      onClick={() => toggleActive(item)}
                      className="inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#766b66] hover:text-[#a95f65]"
                    >
                      <Power size={13} />
                      {item.active ? "Hide" : "Publish"}
                    </button>
                    <div className="flex gap-1">
                      <button
                        aria-label={`Edit ${item.name}`}
                        type="button"
                        onClick={() => startEdit(item)}
                        className="grid h-8 w-8 place-items-center rounded-lg text-[#766b66] transition hover:bg-[#f6f2ef] hover:text-[#a95f65]"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        aria-label={`Delete ${item.name}`}
                        type="button"
                        onClick={() => removeItem(item)}
                        className="grid h-8 w-8 place-items-center rounded-lg text-[#918880] transition hover:bg-[#fff1ef] hover:text-[#a94640]"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
      {dialogOpen && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-[#211c1b]/50 p-3 sm:grid sm:place-items-center sm:p-5"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget && !saving) closeDialog();
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalog-dialog-title"
            className="mx-auto my-3 w-full max-w-3xl rounded-2xl border border-[#eee8e3] bg-white shadow-2xl sm:my-0"
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#efede8] px-5 py-4 sm:px-7">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#a95f65]">
                  {editingId ? "Edit catalog" : "New catalog entry"}
                </p>
                <h2
                  id="catalog-dialog-title"
                  className="mt-1 font-serif text-2xl font-semibold"
                >
                  {editingId ? `Edit ${title.toLowerCase()}` : "Add an item"}
                </h2>
                <p className="mt-1 text-xs text-[#918880]">
                  Choose a type to show the fields needed for that item.
                </p>
              </div>
              <button
                type="button"
                disabled={saving}
                onClick={closeDialog}
                aria-label="Close dialog"
                className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#eee8e3] text-[#766b66] disabled:opacity-50"
              >
                <X size={16} />
              </button>
            </div>
            <form
              onSubmit={submit}
              className="max-h-[calc(100dvh-110px)] overflow-y-auto px-5 py-5 sm:px-7"
            >
              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {ITEM_OPTIONS.map((option) => {
                  const selected =
                    draft.type === option.type &&
                    (option.type !== "service" ||
                      draft.details.serviceType === option.value);
                  const Icon = option.icon;
                  return (
                    <button
                      key={`${option.type}-${option.value}`}
                      type="button"
                      onClick={() => changeType(option)}
                      aria-pressed={selected}
                      className={`rounded-xl border p-3 text-left transition ${selected ? "border-[#bd8a85] bg-[#fff9f6] ring-2 ring-[#bd8a85]/10" : "border-[#eee9e4] hover:border-[#d6c4bc]"}`}
                    >
                      <span className="flex items-center gap-2 text-xs font-semibold">
                        <Icon size={15} className="shrink-0 text-[#a95f65]" />
                        {option.label}
                      </span>
                      <span className="mt-1.5 block text-[9px] leading-4 text-[#918880]">
                        {option.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Item name" required>
                  <input
                    required
                    maxLength={120}
                    value={draft.name}
                    onChange={(event) =>
                      setDraft({ ...draft, name: event.target.value })
                    }
                    placeholder={
                      draft.type === "venue"
                        ? "Garden Paradise"
                        : draft.type === "dress"
                          ? "Royal Lehenga"
                          : "Wedding Planning"
                    }
                    className={inputClass}
                  />
                </Field>
                <Field label="Short description" required>
                  <input
                    required
                    maxLength={240}
                    value={draft.description}
                    onChange={(event) =>
                      setDraft({ ...draft, description: event.target.value })
                    }
                    placeholder="A concise description for the catalog"
                    className={inputClass}
                  />
                </Field>
              </div>
              {draft.type === "venue" && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Location" required>
                    <input
                      required
                      value={draft.details.location}
                      onChange={(event) =>
                        changeDetail("location", event.target.value)
                      }
                      placeholder="Gulshan, Dhaka"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Guest capacity" required>
                    <input
                      required
                      value={draft.details.capacity}
                      onChange={(event) =>
                        changeDetail("capacity", event.target.value)
                      }
                      placeholder="150–300 guests"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Price" required>
                    <input
                      required
                      value={draft.details.price}
                      onChange={(event) =>
                        changeDetail("price", event.target.value)
                      }
                      placeholder="৳90,000 / event"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Venue style" required>
                    <select
                      required
                      value={draft.details.venueType}
                      onChange={(event) =>
                        changeDetail("venueType", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option>Indoor</option>
                      <option>Outdoor</option>
                      <option>Indoor & outdoor</option>
                    </select>
                  </Field>
                  <Field
                    label="Amenities"
                    hint="Separate each item with a comma"
                    className="sm:col-span-2"
                  >
                    <input
                      value={draft.details.amenities}
                      onChange={(event) =>
                        changeDetail("amenities", event.target.value)
                      }
                      placeholder="Parking, AC, Stage, Sound system"
                      className={inputClass}
                    />
                  </Field>
                </div>
              )}
              {draft.type === "dress" && (
                <div className="mt-5 grid gap-4 sm:grid-cols-2">
                  <Field label="Collection" required>
                    <select
                      value={draft.details.collection}
                      onChange={(event) =>
                        changeDetail("collection", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="female">Bride collection</option>
                      <option value="male">Groom collection</option>
                    </select>
                  </Field>
                  <Field label="Fabric" required>
                    <input
                      required
                      value={draft.details.fabric}
                      onChange={(event) =>
                        changeDetail("fabric", event.target.value)
                      }
                      placeholder="Silk with Zari work"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Price (BDT)" required>
                    <input
                      required
                      min="0"
                      type="number"
                      value={draft.details.priceAmount}
                      onChange={(event) =>
                        changeDetail("priceAmount", event.target.value)
                      }
                      placeholder="12000"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Price period" required>
                    <select
                      value={draft.details.pricePeriod}
                      onChange={(event) =>
                        changeDetail("pricePeriod", event.target.value)
                      }
                      className={inputClass}
                    >
                      <option value="day">Per day</option>
                      <option value="event">Per event</option>
                      <option value="item">Per item</option>
                    </select>
                  </Field>
                  <Field
                    label="Available colors"
                    hint="Separate each color with a comma"
                    className="sm:col-span-2"
                  >
                    <input
                      value={draft.details.colors}
                      onChange={(event) =>
                        changeDetail("colors", event.target.value)
                      }
                      placeholder="Red, Maroon, Gold"
                      className={inputClass}
                    />
                  </Field>
                </div>
              )}
              {draft.type === "service" && (
                <div className="mt-5 space-y-4">
                  <Field label="Full service description" required>
                    <textarea
                      required
                      rows={3}
                      value={draft.details.longDescription}
                      onChange={(event) =>
                        changeDetail("longDescription", event.target.value)
                      }
                      placeholder="Explain what this service includes."
                      className={`${inputClass} h-auto py-3`}
                    />
                  </Field>
                  <div className="rounded-xl border border-[#eee9e4] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-xs font-semibold">
                          Service packages
                        </p>
                        <p className="mt-1 text-[10px] text-[#918880]">
                          Add one or more packages with price and included
                          features.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          changeDetail("packages", [
                            ...draft.details.packages,
                            { name: "", price: "", features: "" },
                          ])
                        }
                        className="inline-flex items-center gap-1 rounded-full border border-[#e8dcd5] px-3 py-2 text-[10px] font-semibold text-[#a95f65]"
                      >
                        <Plus size={12} /> Add package
                      </button>
                    </div>
                    <div className="mt-4 space-y-3">
                      {draft.details.packages.map((pack, index) => (
                        <div
                          key={index}
                          className="grid gap-3 rounded-xl bg-[#faf9f7] p-3 sm:grid-cols-[1fr_.7fr_1.5fr_auto] sm:items-end"
                        >
                          <Field label={`Package ${index + 1}`} required>
                            <input
                              required
                              value={pack.name}
                              onChange={(event) =>
                                changeDetail(
                                  "packages",
                                  draft.details.packages.map((entry, i) =>
                                    i === index
                                      ? { ...entry, name: event.target.value }
                                      : entry,
                                  ),
                                )
                              }
                              placeholder="Standard"
                              className={inputClass}
                            />
                          </Field>
                          <Field label="Price" required>
                            <input
                              required
                              value={pack.price}
                              onChange={(event) =>
                                changeDetail(
                                  "packages",
                                  draft.details.packages.map((entry, i) =>
                                    i === index
                                      ? { ...entry, price: event.target.value }
                                      : entry,
                                  ),
                                )
                              }
                              placeholder="৳35,000"
                              className={inputClass}
                            />
                          </Field>
                          <Field
                            label="Features"
                            required
                            hint="Comma separated"
                          >
                            <input
                              required
                              value={pack.features}
                              onChange={(event) =>
                                changeDetail(
                                  "packages",
                                  draft.details.packages.map((entry, i) =>
                                    i === index
                                      ? {
                                          ...entry,
                                          features: event.target.value,
                                        }
                                      : entry,
                                  ),
                                )
                              }
                              placeholder="Vendor management, Timeline planning"
                              className={inputClass}
                            />
                          </Field>
                          <button
                            type="button"
                            disabled={draft.details.packages.length === 1}
                            onClick={() =>
                              changeDetail(
                                "packages",
                                draft.details.packages.filter(
                                  (_, i) => i !== index,
                                ),
                              )
                            }
                            aria-label={`Remove package ${index + 1}`}
                            className="mb-0.5 grid h-9 w-9 place-items-center rounded-lg text-[#9a8d86] hover:bg-[#f3e9e5] hover:text-[#a95f65] disabled:opacity-30"
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
              {draft.type === "service" && (
                <div className="grid gap-4 rounded-xl border border-[#eee9e4] bg-[#fcfbf9] p-4 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <p className="text-xs font-semibold">{title} details</p>
                    <p className="mt-1 text-[10px] text-[#918880]">
                      These fields are tailored to the service category you
                      selected.
                    </p>
                  </div>
                  {(SERVICE_FIELDS[draft.details.serviceType] || []).map(
                    (field) => (
                      <Field
                        key={field.name}
                        label={field.label}
                        required={field.required}
                      >
                        <input
                          required={field.required}
                          value={draft.details.attributes[field.name] || ""}
                          onChange={(event) =>
                            changeDetail("attributes", {
                              ...draft.details.attributes,
                              [field.name]: event.target.value,
                            })
                          }
                          placeholder={field.placeholder}
                          className={inputClass}
                        />
                      </Field>
                    ),
                  )}
                </div>
              )}
              <div className="mt-5 grid gap-4 sm:grid-cols-[1fr_220px]">
                <Field
                  label="Item image"
                  required={!editingId}
                  hint="JPG, PNG or WebP · up to 5 MB"
                >
                  <label className="flex min-h-28 cursor-pointer items-center gap-3 rounded-xl border border-dashed border-[#d9c9c1] bg-[#fcfbf9] p-3 transition hover:border-[#bd8a85]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#f8ece9] text-[#a95f65]">
                      <ImagePlus size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block truncate text-xs font-semibold text-[#554c47]">
                        {file?.name ||
                          (editingId && draft.imageUrl
                            ? "Replace image (optional)"
                            : "Choose an image")}
                      </span>
                      <span className="mt-1 block text-[10px] text-[#9a9088]">
                        A clear image is required for every catalog item.
                      </span>
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      required={!editingId && !draft.imageUrl}
                      className="sr-only"
                      onChange={(event) => {
                        const selected = event.target.files?.[0] || null;
                        setFile(selected);
                        setPreview(
                          selected ? URL.createObjectURL(selected) : "",
                        );
                      }}
                    />
                  </label>
                </Field>
                <div className="relative h-28 w-full">
                  {imageSource ? (
                    <Image
                      unoptimized
                      fill
                      sizes="220px"
                      src={imageSource}
                      alt="Catalog image preview"
                      className="rounded-xl border border-[#eee9e4] object-cover"
                    />
                  ) : (
                    <div className="grid h-full w-full place-items-center rounded-xl border border-[#eee9e4] bg-[#f7f5f2] text-[#aaa099]">
                      <ImagePlus size={20} />
                    </div>
                  )}
                </div>
              </div>
              <label className="mt-4 flex items-center gap-2.5 text-xs font-medium text-[#655953]">
                <input
                  type="checkbox"
                  checked={draft.active}
                  onChange={(event) =>
                    setDraft({ ...draft, active: event.target.checked })
                  }
                  className="h-4 w-4 accent-[#a95f65]"
                />
                Show this item as active in the catalog
              </label>
              {error && (
                <p
                  role="alert"
                  className="mt-4 rounded-xl border border-[#f1c8c5] bg-[#fff4f2] px-3 py-2.5 text-xs text-[#963d3d]"
                >
                  {error}
                </p>
              )}
              <div className="mt-6 flex justify-end gap-2 border-t border-[#f0eeea] pt-4">
                <button
                  type="button"
                  disabled={saving}
                  onClick={closeDialog}
                  className="rounded-full px-4 py-2.5 text-xs font-semibold text-[#766b66] hover:bg-[#f5f3ef]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="rounded-full bg-[#a95f65] px-5 py-2.5 text-xs font-semibold text-white transition hover:bg-[#914e55] disabled:opacity-60"
                >
                  {saving
                    ? "Saving…"
                    : editingId
                      ? "Save changes"
                      : "Add to catalog"}
                </button>
              </div>
            </form>
          </section>
        </div>
      )}
    </div>
  );
}

const inputClass =
  "mt-1.5 h-10 w-full rounded-lg border border-[#e8dcd5] bg-white px-3 text-xs text-[#413a36] outline-none transition placeholder:text-[#b0a69e] focus:border-[#a95f65] focus:ring-2 focus:ring-[#a95f65]/10";
function Field({ label, required, hint, className = "", children }) {
  return (
    <label
      className={`block text-[11px] font-semibold text-[#514541] ${className}`}
    >
      {label}
      {required && <span className="ml-1 text-[#a95f65]">*</span>}
      {children}
      {hint && (
        <span className="mt-1 block text-[9px] font-normal text-[#9a9088]">
          {hint}
        </span>
      )}
    </label>
  );
}
