export const planCategories = [
  { id: "venue", label: "Venues", share: 0.38 },
  { id: "food", label: "Food & catering", share: 0.27 },
  { id: "decor", label: "Decor & flowers", share: 0.12 },
  { id: "photo", label: "Photo & video", share: 0.08 },
  { id: "outfits", label: "Outfits & beauty", share: 0.06 },
  { id: "entertainment", label: "Entertainment", share: 0.04 },
  { id: "extras", label: "More essentials", share: 0.05 },
];

const fixedPlanItems = [
  { id: "venue-basic-package", category: "venue", choiceGroup: "venue", name: "Small venue package", description: "A half-day venue booking for an intimate celebration.", price: 50000, maxGuests: 100 },
  { id: "venue-standard-package", category: "venue", choiceGroup: "venue", name: "Medium venue package", description: "A full-day venue booking with parking for a mid-size guest list.", price: 120000, maxGuests: 300 },
  { id: "venue-premium-package", category: "venue", choiceGroup: "venue", name: "Grand venue package", description: "A full-day large venue booking with parking and generator backup.", price: 250000, maxGuests: 500 },
  { id: "food-classic", category: "food", name: "Classic Bengali buffet", description: "A crowd-pleasing menu with rice, mains, sides and dessert.", price: 650, perGuest: true },
  { id: "food-signature", category: "food", name: "Signature wedding feast", description: "A richer menu with extra mains, live station and desserts.", price: 1050, perGuest: true },
  { id: "food-basic-package", category: "food", choiceGroup: "food", name: "Standard buffet", description: "A classic buffet menu with mains, dessert and soft drinks.", price: 400, perGuest: true },
  { id: "food-standard-package", category: "food", choiceGroup: "food", name: "Deluxe buffet", description: "A larger buffet with a live cooking station.", price: 650, perGuest: true },
  { id: "food-premium-package", category: "food", choiceGroup: "food", name: "Royal feast", description: "A premium menu with extra dishes and live stations.", price: 950, perGuest: true },
  { id: "decor-garden", category: "decor", name: "Elegant floral setup", description: "Stage florals, table details and warm ambient lighting.", price: 45000 },
  { id: "decor-luxe", category: "decor", name: "Statement wedding design", description: "Custom stage, abundant florals and a coordinated venue look.", price: 95000 },
  { id: "decor-basic-package", category: "decor", choiceGroup: "decor", name: "Simple elegance", description: "A stage backdrop, table centerpieces and fairy lights.", price: 30000 },
  { id: "decor-standard-package", category: "decor", choiceGroup: "decor", name: "Themed decor", description: "A custom stage, floral arch and aisle decoration.", price: 70000 },
  { id: "decor-premium-package", category: "decor", choiceGroup: "decor", name: "Luxury design", description: "A full venue transformation with premium floral design.", price: 150000 },
  { id: "photo-essential", category: "photo", name: "Photo story", description: "One photographer with edited photos from your celebration.", price: 35000 },
  { id: "photo-cinema", category: "photo", name: "Photo + cinematic film", description: "A photo team, full-day coverage and a highlight film.", price: 65000 },
  { id: "photo-basic-package", category: "photo", choiceGroup: "photography", name: "Photo only", description: "One photographer with edited photos.", price: 25000 },
  { id: "photo-standard-package", category: "photo", choiceGroup: "photography", name: "Photo + video", description: "A photographer and videographer for full-day coverage.", price: 55000 },
  { id: "photo-premium-package", category: "photo", choiceGroup: "photography", name: "Cinematic package", description: "A larger photo and video team with a cinematic film.", price: 110000 },
  { id: "outfit-classic", category: "outfits", name: "Bridal outfit & beauty", description: "Bridal outfit allowance with makeup and hairstyling.", price: 45000 },
  { id: "outfit-signature", category: "outfits", name: "Signature couple styling", description: "A higher outfit allowance and a bridal trial session.", price: 85000 },
  { id: "beauty-basic-package", category: "outfits", choiceGroup: "beauty", name: "Bride only beauty", description: "Bridal makeup, hairstyling and a basic trial.", price: 8000 },
  { id: "beauty-standard-package", category: "outfits", choiceGroup: "beauty", name: "Bride + family beauty", description: "Bridal styling with makeup for three family members.", price: 20000 },
  { id: "beauty-premium-package", category: "outfits", choiceGroup: "beauty", name: "Full bridal party beauty", description: "Two bridal looks, family makeup and on-site touch-ups.", price: 40000 },
  { id: "entertainment-dj", category: "entertainment", name: "DJ & sound", description: "A DJ set, sound system and dance floor lighting.", price: 25000 },
  { id: "entertainment-live", category: "entertainment", name: "Live music + host", description: "A small live band, MC and event sound setup.", price: 55000 },
  { id: "entertainment-basic-package", category: "entertainment", choiceGroup: "entertainment", name: "DJ only", description: "A DJ set with sound system and basic lighting.", price: 15000 },
  { id: "entertainment-standard-package", category: "entertainment", choiceGroup: "entertainment", name: "DJ + MC", description: "A longer DJ set with a professional host.", price: 30000 },
  { id: "entertainment-premium-package", category: "entertainment", choiceGroup: "entertainment", name: "Full entertainment", description: "Live music, DJ, host and a full sound setup.", price: 65000 },
  { id: "planning-coordination", category: "extras", choiceGroup: "planning", name: "Day-of coordination", description: "A coordinator to keep the schedule and vendors on track.", price: 18000 },
  { id: "planning-basic", category: "extras", choiceGroup: "planning", name: "Wedding planning · Basic", description: "Day-of coordination and a starter event timeline.", price: 15000 },
  { id: "planning-standard", category: "extras", choiceGroup: "planning", name: "Wedding planning · Standard", description: "Vendor management, planning meetings and budget tracking.", price: 35000 },
  { id: "planning-premium", category: "extras", choiceGroup: "planning", name: "Wedding planning · Premium", description: "Full planning, event design and an on-site coordination team.", price: 75000 },
  { id: "invitations", category: "extras", choiceGroup: "invitations", name: "Digital invitations", description: "A custom digital invite and guest-friendly RSVP page.", price: 45, perGuest: true },
  { id: "invite-basic", category: "extras", choiceGroup: "invitations", name: "Digital invitation", description: "A custom invitation design with a shareable link.", price: 4000 },
  { id: "invite-rsvp", category: "extras", choiceGroup: "invitations", name: "Invitation + RSVP", description: "A digital invitation with guest response collection.", price: 9000 },
  { id: "transport", category: "extras", choiceGroup: "transport", name: "Guest transport allowance", description: "A starter allowance for shared guest transport.", price: 22000 },
  { id: "transport-coordinated", category: "extras", choiceGroup: "transport", name: "Coordinated guest transport", description: "Multiple pickup points and day-of transport coordination.", price: 45000 },
  { id: "guest-stay", category: "extras", choiceGroup: "guest-stay", name: "Guest stay allowance", description: "A starter contribution toward nearby guest rooms.", price: 2500, perGuest: true, perTwoGuests: true },
  { id: "stay-room-plan", category: "extras", choiceGroup: "guest-stay", name: "Guest room planning", description: "A guest room estimate and nearby stay shortlist.", price: 20000 },
  { id: "stay-coordination", category: "extras", choiceGroup: "guest-stay", name: "Guest stay coordination", description: "Room block coordination and guest arrival details.", price: 60000 },
  { id: "favors", category: "extras", choiceGroup: "favors", name: "Guest favors", description: "A small thank-you gift for each guest.", price: 250, perGuest: true },
  { id: "wedding-cake", category: "food", choiceGroup: "cake", recommendable: false, name: "Wedding cake & sweets", description: "A wedding cake with a small selection of traditional sweets.", price: 35000 },
  { id: "wedding-dessert-table", category: "food", choiceGroup: "cake", recommendable: false, name: "Signature dessert table", description: "A custom cake and a styled table of sweets and desserts.", price: 60000 },
  { id: "mehendi-bridal", category: "outfits", choiceGroup: "mehendi", name: "Bridal mehendi", description: "A bridal hands and feet design with an artist visit.", price: 15000 },
  { id: "mehendi-party", category: "outfits", choiceGroup: "mehendi", name: "Mehendi party", description: "Bridal mehendi plus designs for a small group of guests.", price: 30000 },
  { id: "attire-rental", category: "outfits", choiceGroup: "attire", name: "One event outfit & jewelry", description: "A starter allowance for one occasion look and accessories.", price: 40000 },
  { id: "attire-couple", category: "outfits", choiceGroup: "attire", name: "Couple outfit & jewelry", description: "Coordinated rental allowances for the couple.", price: 80000 },
];

const amountFromPrice = (value) => Number(String(value ?? "").replace(/[^\d.]/g, "")) || 0;

export function buildPlanItems(catalogItems = []) {
  const venues = catalogItems.filter((item) => item.type === "venue");
  const dresses = catalogItems.filter((item) => item.type === "dress");
  const venueItems = venues.map((venue) => {
    const capacity = String(venue.details?.capacity || "").match(/\d+/g)?.map(Number) || [];
    return {
      id: `venue-${venue.slug}`,
      category: "venue",
      name: venue.name,
      description: `${venue.details?.venueType || "Venue"} · ${venue.details?.location || ""} · ${(venue.details?.amenities || []).slice(0, 3).join(", ")}`,
      price: amountFromPrice(venue.details?.price),
      image: venue.imageUrl,
      maxGuests: capacity.at(-1) || 500,
      minGuests: capacity[0] || 20,
    };
  });
  const dressItems = dresses.map((dress) => ({
    id: `dress-${dress.slug}`,
    category: "outfits",
    choiceGroup: `dress-${dress.slug}`,
    recommendable: false,
    name: dress.name,
    description: `${dress.details?.collection === "female" ? "Bride" : "Groom"} · one-day rental estimate · ${dress.details?.fabric || ""}`,
    price: Number(dress.details?.priceAmount) || 0,
    perDay: dress.details?.pricePeriod === "day",
    image: dress.imageUrl,
  }));
  return [...venueItems, ...dressItems, ...fixedPlanItems];
}

export const planItems = buildPlanItems();

export function getItemPrice(item, guests) {
  if (item.perTwoGuests) return Math.ceil(guests / 2) * item.price;
  return item.perGuest ? item.price * guests : item.price;
}

export function getRecommendations(budget, guests, items = planItems) {
  return planCategories.flatMap((category) => {
    const candidates = items
      .filter((item) => item.category === category.id)
      .filter((item) => item.recommendable !== false)
      .filter((item) => item.category !== "venue" || item.maxGuests >= guests)
      .map((item) => ({ item, cost: getItemPrice(item, guests) }))
      .sort((a, b) => a.cost - b.cost);
    const target = budget * category.share;
    const pick = candidates.find(({ cost }) => cost <= target) ?? candidates[0];
    return pick ? [{ ...pick.item, estimatedCost: pick.cost, categoryLabel: category.label, fitsBudget: pick.cost <= target }] : [];
  });
}
