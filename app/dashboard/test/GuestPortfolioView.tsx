import { useState } from "react";
import {
  ArrowLeft,
  Grid3X3,
  LayoutGrid,
  Camera,
  X,
  ChevronLeft,
  ChevronRight,
  Heart,
  Star,
} from "lucide-react";
import { useQuery } from "@tanstack/react-query";
// import { base44 } from "@/api/base44Client";

const CATEGORIES = [
  { id: "all", label: "All" },
  { id: "portraits", label: "Portraits" },
  { id: "events", label: "Events" },
  { id: "nature", label: "Nature" },
  { id: "travel", label: "Travel" },
  { id: "lifestyle", label: "Lifestyle" },
  { id: "sports", label: "Sports" },
];

// Static portfolio images for demo snappers (keyed by snapper name)
const DEMO_PHOTOS = {
  Raju: [
    {
      id: "r1",
      photo_url:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop",
      title: "Golden Hour Portrait",
      category: "portraits",
    },
    {
      id: "r2",
      photo_url:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=600&h=400&fit=crop",
      title: "Event Night",
      category: "events",
    },
    {
      id: "r3",
      photo_url:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
      title: "Mountain Sunrise",
      category: "nature",
    },
    {
      id: "r4",
      photo_url:
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=600&h=800&fit=crop",
      title: "City Explorer",
      category: "travel",
    },
    {
      id: "r5",
      photo_url:
        "https://images.unsplash.com/photo-1523824921871-d6f1a15151f1?w=600&h=600&fit=crop",
      title: "Street Fashion",
      category: "lifestyle",
    },
    {
      id: "r6",
      photo_url:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop",
      title: "Alpine View",
      category: "nature",
    },
  ],
  "Aisha Khan": [
    {
      id: "a1",
      photo_url:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop",
      title: "Studio Portrait",
      category: "portraits",
    },
    {
      id: "a2",
      photo_url:
        "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&h=400&fit=crop",
      title: "Wedding Ceremony",
      category: "events",
    },
    {
      id: "a3",
      photo_url:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=600&fit=crop",
      title: "Coastal Travel",
      category: "travel",
    },
    {
      id: "a4",
      photo_url:
        "https://images.unsplash.com/photo-1499336315816-097655dcfbda?w=600&h=800&fit=crop",
      title: "Yoga Life",
      category: "lifestyle",
    },
    {
      id: "a5",
      photo_url:
        "https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&h=400&fit=crop",
      title: "Forest Path",
      category: "nature",
    },
  ],
  "Din Sharma": [
    {
      id: "d1",
      photo_url:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop",
      title: "Classic Portrait",
      category: "portraits",
    },
    {
      id: "d2",
      photo_url:
        "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&h=400&fit=crop",
      title: "Sports Action",
      category: "sports",
    },
    {
      id: "d3",
      photo_url:
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&h=600&fit=crop",
      title: "Morning Fog",
      category: "nature",
    },
    {
      id: "d4",
      photo_url:
        "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=600&h=800&fit=crop",
      title: "Festival Crowd",
      category: "events",
    },
    {
      id: "d5",
      photo_url:
        "https://images.unsplash.com/photo-1517760444937-f6397edcbbcd?w=600&h=600&fit=crop",
      title: "Urban Lifestyle",
      category: "lifestyle",
    },
    {
      id: "d6",
      photo_url:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=400&fit=crop",
      title: "Wanderlust",
      category: "travel",
    },
  ],
  "Maya Lee": [
    {
      id: "m1",
      photo_url:
        "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=600&h=800&fit=crop",
      title: "Soft Light",
      category: "portraits",
    },
    {
      id: "m2",
      photo_url:
        "https://images.unsplash.com/photo-1508739773434-c26b3d09e071?w=600&h=400&fit=crop",
      title: "Summer Event",
      category: "events",
    },
    {
      id: "m3",
      photo_url:
        "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=600&h=600&fit=crop",
      title: "Park Walk",
      category: "lifestyle",
    },
    {
      id: "m4",
      photo_url:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=800&fit=crop",
      title: "Mountain Peak",
      category: "nature",
    },
  ],
  "Alex Chen": [
    {
      id: "ac1",
      photo_url:
        "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&h=800&fit=crop",
      title: "Urban Portrait",
      category: "portraits",
    },
    {
      id: "ac2",
      photo_url:
        "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?w=600&h=400&fit=crop",
      title: "Night Festival",
      category: "events",
    },
    {
      id: "ac3",
      photo_url:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600&h=600&fit=crop",
      title: "City Streets",
      category: "travel",
    },
    {
      id: "ac4",
      photo_url:
        "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=800&fit=crop",
      title: "Office Life",
      category: "lifestyle",
    },
  ],
  "Sarah Johnson": [
    {
      id: "sj1",
      photo_url:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=600&h=800&fit=crop",
      title: "Natural Beauty",
      category: "portraits",
    },
    {
      id: "sj2",
      photo_url:
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=600&fit=crop",
      title: "Wedding Bliss",
      category: "events",
    },
    {
      id: "sj3",
      photo_url:
        "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&h=800&fit=crop",
      title: "Fashion Day",
      category: "lifestyle",
    },
    {
      id: "sj4",
      photo_url:
        "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=600&h=400&fit=crop",
      title: "Forest Calm",
      category: "nature",
    },
    {
      id: "sj5",
      photo_url:
        "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=600&h=600&fit=crop",
      title: "Coastal Escape",
      category: "travel",
    },
  ],
  // Painters
  "Lena Vasquez": [
    {
      id: "lv1",
      photo_url:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=800&fit=crop",
      title: "Acrylic Portrait Commission",
      category: "portraits",
    },
    {
      id: "lv2",
      photo_url:
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop",
      title: "Abstract Cityscape",
      category: "travel",
    },
    {
      id: "lv3",
      photo_url:
        "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=800&fit=crop",
      title: "Watercolour Botanicals",
      category: "nature",
    },
    {
      id: "lv4",
      photo_url:
        "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=600&h=600&fit=crop",
      title: "Oil Portrait Study",
      category: "portraits",
    },
    {
      id: "lv5",
      photo_url:
        "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=400&fit=crop",
      title: "Live Event Painting",
      category: "events",
    },
  ],
  "Omar Farouk": [
    {
      id: "of1",
      photo_url:
        "https://images.unsplash.com/photo-1549490349-8643362247b5?w=600&h=800&fit=crop",
      title: "Street Mural",
      category: "travel",
    },
    {
      id: "of2",
      photo_url:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=600&fit=crop",
      title: "Charcoal Figure Study",
      category: "portraits",
    },
    {
      id: "of3",
      photo_url:
        "https://images.unsplash.com/photo-1571115764595-644a1f56a55c?w=600&h=800&fit=crop",
      title: "Impressionist Landscape",
      category: "nature",
    },
    {
      id: "of4",
      photo_url:
        "https://images.unsplash.com/photo-1596548438137-d51ea5c83ca5?w=600&h=400&fit=crop",
      title: "Wedding Live Sketch",
      category: "events",
    },
  ],
  "Priya Nair": [
    {
      id: "pn1",
      photo_url:
        "https://images.unsplash.com/photo-1582201942988-13e60e4556ee?w=600&h=800&fit=crop",
      title: "Mandala Portrait",
      category: "portraits",
    },
    {
      id: "pn2",
      photo_url:
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=600&fit=crop",
      title: "Vibrant Abstract",
      category: "lifestyle",
    },
    {
      id: "pn3",
      photo_url:
        "https://images.unsplash.com/photo-1555685812-4b943f1cb0eb?w=600&h=800&fit=crop",
      title: "Botanical Illustration",
      category: "nature",
    },
    {
      id: "pn4",
      photo_url:
        "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=400&fit=crop",
      title: "Celebration Canvas",
      category: "events",
    },
    {
      id: "pn5",
      photo_url:
        "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop",
      title: "Family Portrait Painting",
      category: "portraits",
    },
  ],
  "Jake Sullivan": [
    {
      id: "js1",
      photo_url:
        "https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?w=600&h=800&fit=crop",
      title: "Realist Oil Portrait",
      category: "portraits",
    },
    {
      id: "js2",
      photo_url:
        "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=400&fit=crop",
      title: "Urban Sketch Series",
      category: "travel",
    },
    {
      id: "js3",
      photo_url:
        "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=600&fit=crop",
      title: "Plein Air Landscape",
      category: "nature",
    },
    {
      id: "js4",
      photo_url:
        "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=800&fit=crop",
      title: "Venue Portrait Commission",
      category: "events",
    },
  ],
  // Character Artists
  "Yuki Tanaka": [
    {
      id: "yt1",
      photo_url:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&h=800&fit=crop",
      title: "Anime Style Character Sheet",
      category: "portraits",
    },
    {
      id: "yt2",
      photo_url:
        "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=600&h=600&fit=crop",
      title: "Fantasy Warrior Design",
      category: "lifestyle",
    },
    {
      id: "yt3",
      photo_url:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=800&fit=crop",
      title: "Chibi Couple Illustration",
      category: "portraits",
    },
    {
      id: "yt4",
      photo_url:
        "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&h=400&fit=crop",
      title: "Event Caricature Set",
      category: "events",
    },
    {
      id: "yt5",
      photo_url:
        "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=600&h=600&fit=crop",
      title: "OC Full Body Art",
      category: "lifestyle",
    },
  ],
  "Chris Moreau": [
    {
      id: "cm1",
      photo_url:
        "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=600&h=800&fit=crop",
      title: "Superhero Commission",
      category: "lifestyle",
    },
    {
      id: "cm2",
      photo_url:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&h=600&fit=crop",
      title: "Character Portrait Bust",
      category: "portraits",
    },
    {
      id: "cm3",
      photo_url:
        "https://images.unsplash.com/photo-1614680376408-16afefa3332b?w=600&h=800&fit=crop",
      title: "DnD Party Illustration",
      category: "events",
    },
    {
      id: "cm4",
      photo_url:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=400&fit=crop",
      title: "Couple Illustration",
      category: "portraits",
    },
  ],
  "Nia Osei": [
    {
      id: "no1",
      photo_url:
        "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=600&h=800&fit=crop",
      title: "Afrofuturist Character",
      category: "lifestyle",
    },
    {
      id: "no2",
      photo_url:
        "https://images.unsplash.com/photo-1555680202-c86f0e12f086?w=600&h=600&fit=crop",
      title: "Wedding Illustration",
      category: "events",
    },
    {
      id: "no3",
      photo_url:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&h=800&fit=crop",
      title: "Pet Portrait Illustration",
      category: "nature",
    },
    {
      id: "no4",
      photo_url:
        "https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?w=600&h=400&fit=crop",
      title: "Semi-Realistic Portrait",
      category: "portraits",
    },
    {
      id: "no5",
      photo_url:
        "https://images.unsplash.com/photo-1614680376739-414d95ff43df?w=600&h=600&fit=crop",
      title: "Sci-Fi Scene",
      category: "lifestyle",
    },
  ],
  "Tomás Rivera": [
    {
      id: "tr1",
      photo_url:
        "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=600&h=800&fit=crop",
      title: "Latin Fantasy Character",
      category: "lifestyle",
    },
    {
      id: "tr2",
      photo_url:
        "https://images.unsplash.com/photo-1614680376408-16afefa3332b?w=600&h=600&fit=crop",
      title: "Comic Book Style",
      category: "lifestyle",
    },
    {
      id: "tr3",
      photo_url:
        "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600&h=800&fit=crop",
      title: "Birthday Caricature",
      category: "events",
    },
    {
      id: "tr4",
      photo_url:
        "https://images.unsplash.com/photo-1596727147705-61a532a659bd?w=600&h=400&fit=crop",
      title: "Avatar Commission",
      category: "portraits",
    },
  ],
};

export default function GuestPortfolioView({ snapper, onBack, onSignUp }) {
  const [activeCategory, setActiveCategory] = useState("all");
  const [layout, setLayout] = useState("masonry");
  const [lightbox, setLightbox] = useState(null);
  const [liked, setLiked] = useState({});

  // Try to load real portfolio items; fall back to demo data
//   const { data: realPhotos = [] } = useQuery({
//     queryKey: ["portfolio-guest", snapper?.name],
//     queryFn: () =>
//       base44.entities.PortfolioItem.filter(
//         { snapper_name: snapper?.name },
//         "-created_date",
//         50,
//       ),
//     enabled: !!snapper?.name,
//   });

//   const photos =
//     realPhotos.length > 0 ? realPhotos : DEMO_PHOTOS[snapper?.name] || [];

  const filtered = photos?.filter(
    (p) => activeCategory === "all" || p.category === activeCategory,
  );

  const openLightbox = (idx) => setLightbox(idx);
  const closeLightbox = () => setLightbox(null);
  const prevPhoto = () =>
    setLightbox((i) => (i - 1 + filtered.length) % filtered.length);
  const nextPhoto = () => setLightbox((i) => (i + 1) % filtered.length);

  return (
    <div className="min-h-screen bg-background pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 bg-primary text-primary-foreground">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <button className="p-1" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="text-base font-bold">{snapper?.name}'s Portfolio</h1>
          <div className="w-7" />
        </div>
      </div>

      <div className="max-w-2xl mx-auto">
        {/* Snapper Profile Strip */}
        <div className="px-4 py-4 flex items-center gap-3 border-b border-border/60">
          <div className="w-14 h-14 rounded-full overflow-hidden ring-2 ring-primary/20 shrink-0">
            <img
              src={snapper?.image}
              alt={snapper?.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-1.5">
              <p className="text-sm font-bold text-foreground">
                {snapper?.name}
              </p>
              {snapper?.verified && (
                <div className="w-4 h-4 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-[8px] text-white font-bold">✓</span>
                </div>
              )}
            </div>
            <p className="text-xs text-muted-foreground">{snapper?.location}</p>
            {snapper?.creator_type &&
              snapper.creator_type !== "photographer" && (
                <span className="inline-block mt-0.5 text-[10px] font-bold px-2 py-0.5 rounded-full bg-primary/10 text-primary">
                  {snapper.creator_type === "painter"
                    ? "🎨 Painter"
                    : "✏️ Character Artist"}
                </span>
              )}
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs font-semibold text-foreground">
                  {snapper?.rating}
                </span>
                <span className="text-[10px] text-muted-foreground">
                  ({snapper?.reviews} reviews)
                </span>
              </div>
              <span className="text-[10px] text-muted-foreground">·</span>
              <span className="text-xs font-semibold text-primary">
                From ${snapper?.price}
              </span>
            </div>
          </div>
          <button
            onClick={onSignUp}
            className="shrink-0 px-4 py-2 bg-primary text-white text-xs font-bold rounded-full shadow"
          >
            Book Now
          </button>
        </div>

        {/* Category Filters + Layout Toggle */}
        <div className="px-4 pt-3 pb-2 flex items-center gap-2">
          <div className="flex gap-2 overflow-x-auto pb-1 flex-1">
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                  activeCategory === cat.id
                    ? "bg-primary text-white border-primary"
                    : "border-border text-muted-foreground bg-card hover:border-primary/50"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 shrink-0 border border-border rounded-xl overflow-hidden">
            <button
              onClick={() => setLayout("masonry")}
              className={`p-2 transition-colors ${layout === "masonry" ? "bg-primary text-white" : "text-muted-foreground"}`}
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setLayout("grid")}
              className={`p-2 transition-colors ${layout === "grid" ? "bg-primary text-white" : "text-muted-foreground"}`}
            >
              <Grid3X3 className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="px-4 pb-2">
          <p className="text-xs text-muted-foreground">
            {filtered.length} photos
          </p>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 px-4">
            <Camera className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
            <p className="text-sm font-semibold text-foreground">
              No photos in this category
            </p>
          </div>
        ) : layout === "grid" ? (
          <div className="px-4 grid grid-cols-3 gap-1.5">
            {filtered.map((photo, idx) => (
              <div
                key={photo.id}
                className="relative aspect-square rounded-xl overflow-hidden cursor-pointer group"
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={photo.photo_url}
                  alt={photo.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-200" />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setLiked((p) => ({ ...p, [photo.id]: !p[photo.id] }));
                  }}
                  className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Heart
                    className={`w-3 h-3 ${liked[photo.id] ? "fill-red-400 text-red-400" : "text-white"}`}
                  />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-4 flex gap-2">
            {[0, 1].map((col) => (
              <div key={col} className="flex-1 flex flex-col gap-2">
                {filtered
                  .filter((_, i) => i % 2 === col)
                  .map((photo, idx) => {
                    const globalIdx = filtered.indexOf(photo);
                    const tall = idx % 3 === 0;
                    return (
                      <div
                        key={photo.id}
                        className={`relative rounded-2xl overflow-hidden cursor-pointer group ${tall ? "aspect-[3/4]" : "aspect-square"}`}
                        onClick={() => openLightbox(globalIdx)}
                      >
                        <img
                          src={photo.photo_url}
                          alt={photo.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <div className="absolute bottom-0 left-0 right-0 p-2 translate-y-full group-hover:translate-y-0 transition-transform duration-200">
                          <p className="text-white text-[11px] font-bold truncate">
                            {photo.title}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setLiked((p) => ({
                              ...p,
                              [photo.id]: !p[photo.id],
                            }));
                          }}
                          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${liked[photo.id] ? "fill-red-400 text-red-400" : "text-white"}`}
                          />
                        </button>
                      </div>
                    );
                  })}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-[200] bg-black flex flex-col"
          onClick={closeLightbox}
        >
          <div
            className="flex items-center justify-between px-4 py-3 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
            >
              <X className="w-5 h-5 text-white" />
            </button>
            <p className="text-white text-sm font-semibold">
              {lightbox + 1} / {filtered.length}
            </p>
            <button
              onClick={onSignUp}
              className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-full"
            >
              Book {snapper?.name}
            </button>
          </div>

          <div
            className="flex-1 flex items-center justify-center relative px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={prevPhoto}
              className="absolute left-2 z-10 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
            >
              <ChevronLeft className="w-5 h-5 text-white" />
            </button>
            <img
              src={filtered[lightbox].photo_url}
              alt={filtered[lightbox].title}
              className="max-h-full max-w-full object-contain rounded-xl"
            />
            <button
              onClick={nextPhoto}
              className="absolute right-2 z-10 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </button>
          </div>

          <div
            className="px-5 py-4 shrink-0"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="text-white font-bold text-sm">
              {filtered[lightbox].title || "Untitled"}
            </p>
            <p className="text-white/60 text-xs capitalize mt-0.5">
              {filtered[lightbox].category}
            </p>
          </div>
        </div>
      )}

      {/* Sticky Book CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border/60 px-4 py-3 flex items-center justify-between shadow-lg z-40">
        <div>
          <p className="text-xs font-black text-foreground">
            Love what you see?
          </p>
          <p className="text-[10px] text-muted-foreground">
            Sign up to book {snapper?.name}
          </p>
        </div>
        <button
          onClick={onSignUp}
          className="px-5 py-2.5 rounded-full bg-primary text-white text-xs font-bold shadow"
        >
          Book Now
        </button>
      </div>
    </div>
  );
}
