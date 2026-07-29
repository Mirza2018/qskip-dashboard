"use client"
import { useState } from "react";
import {
  Search,
  MapPin,
  Heart,
  Star,
  ChevronRight,
  Camera,
  Calendar,
  Play,
  X,
  ImageDown,
  CheckCircle,
  MessageCircle,
  Crown,
  Zap,
} from "lucide-react";
// import GuestPortfolioView from "@/components/portfolio/GuestPortfolioView";
// import ProStatusBadge, {
//   getProStatus,
// } from "@/components/badges/ProStatusBadge";
import GuestPortfolioView from "./GuestPortfolioView";
import ProStatusBadge from "./ProStatusBadge";

const VIDEO_URL =
  "https://media.base44.com/videos/public/6a2cde2f553a823d38bc6f20/22a5d9862_generated_video.mp4";

const allCreators = [
  // Photographers
  {
    name: "Raju",
    verified: true,
    location: "Toronto, ON",
    rating: 4.9,
    reviews: 128,
    price: 75,
    creator_type: "photographer",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Aisha Khan",
    verified: true,
    location: "Vancouver, BC",
    rating: 4.8,
    reviews: 96,
    price: 90,
    creator_type: "photographer",
    image:
      "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Din Sharma",
    verified: true,
    location: "Montreal, QC",
    rating: 4.9,
    reviews: 210,
    price: 60,
    creator_type: "photographer",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Maya Lee",
    verified: true,
    location: "Calgary, AB",
    rating: 4.7,
    reviews: 78,
    price: 80,
    creator_type: "photographer",
    image:
      "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Alex Chen",
    verified: true,
    location: "Ottawa, ON",
    rating: 4.8,
    reviews: 64,
    price: 85,
    creator_type: "photographer",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Sarah Johnson",
    verified: true,
    location: "Winnipeg, MB",
    rating: 4.9,
    reviews: 142,
    price: 95,
    creator_type: "photographer",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=240&fit=crop&crop=face",
  },
  // Painters
  {
    name: "Lena Vasquez",
    verified: true,
    location: "Toronto, ON",
    rating: 4.9,
    reviews: 87,
    price: 120,
    creator_type: "painter",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Omar Farouk",
    verified: true,
    location: "Montreal, QC",
    rating: 4.8,
    reviews: 54,
    price: 95,
    creator_type: "painter",
    image:
      "https://images.unsplash.com/photo-1531384441138-2736e62e0919?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Priya Nair",
    verified: true,
    location: "Vancouver, BC",
    rating: 4.7,
    reviews: 43,
    price: 110,
    creator_type: "painter",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Jake Sullivan",
    verified: true,
    location: "Ottawa, ON",
    rating: 4.9,
    reviews: 102,
    price: 130,
    creator_type: "painter",
    image:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?w=200&h=240&fit=crop&crop=face",
  },
  // Character Artists
  {
    name: "Yuki Tanaka",
    verified: true,
    location: "Toronto, ON",
    rating: 5.0,
    reviews: 68,
    price: 80,
    creator_type: "character_artist",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Chris Moreau",
    verified: true,
    location: "Calgary, AB",
    rating: 4.8,
    reviews: 91,
    price: 70,
    creator_type: "character_artist",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Nia Osei",
    verified: true,
    location: "Halifax, NS",
    rating: 4.9,
    reviews: 55,
    price: 90,
    creator_type: "character_artist",
    image:
      "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453?w=200&h=240&fit=crop&crop=face",
  },
  {
    name: "Tomás Rivera",
    verified: true,
    location: "Edmonton, AB",
    rating: 4.7,
    reviews: 39,
    price: 75,
    creator_type: "character_artist",
    image:
      "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=240&fit=crop&crop=face",
  },
];

const categories = [
  { id: "all", label: "All", icon: "⊞" },
  {
    id: "events",
    label: "Events",
    img: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=80&h=80&fit=crop",
  },
  {
    id: "portraits",
    label: "Portraits",
    img: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=80&h=80&fit=crop",
  },
  {
    id: "nature",
    label: "Nature",
    img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=80&h=80&fit=crop",
  },
  {
    id: "travel",
    label: "Travel",
    img: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=80&h=80&fit=crop",
  },
  {
    id: "sports",
    label: "Sports",
    img: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=80&h=80&fit=crop",
  },
];

const steps = [
  {
    num: 1,
    icon: Search,
    label: "Find a Snapper",
    sub: "Explore talented creators near you.",
  },
  {
    num: 2,
    icon: Calendar,
    label: "Book a Session",
    sub: "Choose a package and pick a time.",
  },
  {
    num: 3,
    icon: Camera,
    label: "Capture Moments",
    sub: "Meet your Snapper and enjoy your session.",
  },
  {
    num: 4,
    icon: Heart,
    label: "Get Your Photos",
    sub: "Receive beautiful photos you'll cherish forever.",
  },
];

const HOW_IT_WORKS_STEPS = [
  {
    step: 1,
    title: "Browse & Find Your Snapper",
    desc: "Search photographers near you by style, location, or occasion. Filter by ratings, price, and availability.",
    image:
      "https://images.unsplash.com/photo-1512499617640-c74ae3a79d37?w=600&h=400&fit=crop",
    icon: Search,
    color: "from-blue-600 to-blue-400",
    tag: "Discover",
    detail: "10,000+ photos captured · 500+ verified Snappers",
  },
  {
    step: 2,
    title: "Pick a Package & Book",
    desc: "Choose from Quick Shoot, Standard, or Premium sessions. Select your date, time, and any add-ons you need.",
    image:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop",
    icon: Calendar,
    color: "from-primary to-rose-400",
    tag: "Book",
    detail: "Instant confirmation · Secure payment · Free cancellation",
  },
  {
    step: 3,
    title: "Meet & Shoot",
    desc: "Meet your Snapper at the location. They handle everything — lighting, angles, and making you look amazing.",
    image:
      "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=600&h=400&fit=crop",
    icon: Camera,
    color: "from-violet-600 to-violet-400",
    tag: "Shoot",
    detail: "Professional gear · Creative direction · Fun experience",
  },
  {
    step: 4,
    title: "Review & Select Your Shots",
    desc: "Your Snapper uploads proofs to your in-app gallery. Star your favourites, leave comments, and request edits.",
    image:
      "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=400&fit=crop",
    icon: CheckCircle,
    color: "from-emerald-600 to-emerald-400",
    tag: "Review",
    detail: "Proof gallery · Select favourites · Request edits",
  },
  {
    step: 5,
    title: "Receive Your Beautiful Photos",
    desc: "Download your edited photos directly from the app, or get them via cloud link, USB, or printed and mailed.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
    icon: ImageDown,
    color: "from-amber-600 to-amber-400",
    tag: "Delivered",
    detail: "In-app · Cloud link · USB · Printed & mailed",
  },
];

export default function GuestHome({ onJoin, onLogin }) {
  const onSignUp = onJoin;
  const handleSignIn = () => {
    window.location.href = "/login";
  };
  const [liked, setLiked] = useState({});
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeCreatorType, setActiveCreatorType] = useState("all");
  const [videoOpen, setVideoOpen] = useState(false);
  const [howItWorksStep, setHowItWorksStep] = useState(0);
  const [viewingPortfolio, setViewingPortfolio] = useState(null);
  const [showAllSnappers, setShowAllSnappers] = useState(false);

  const creatorTypeFilters = [
    { id: "all", emoji: "⊞", label: "All" },
    { id: "photographer", emoji: "📷", label: "Photographers" },
    { id: "painter", emoji: "🎨", label: "Painters" },
    { id: "character_artist", emoji: "✏️", label: "Character Artists" },
  ];

  const filteredCreators = allCreators.filter(
    (c) => activeCreatorType === "all" || c.creator_type === activeCreatorType,
  );
  const displayedCreators = showAllSnappers
    ? filteredCreators
    : filteredCreators.slice(0, 4);

  const creatorTypeLabel = {
    photographer: "📷 Photographer",
    painter: "🎨 Painter",
    character_artist: "✏️ Character Artist",
  };

  if (viewingPortfolio) {
    return (
      <GuestPortfolioView
        snapper={viewingPortfolio}
        onBack={() => setViewingPortfolio(null)}
        onSignUp={onSignUp}
      />
    );
  }

  return (
    <div className="min-h-screen bg-white pb-28">
      {/* Video Modal */}
      {videoOpen && (
        <div
          className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90"
          onClick={() => setVideoOpen(false)}
        >
          <div
            className="relative w-full max-w-lg px-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setVideoOpen(false)}
              className="absolute -top-10 right-4 w-9 h-9 rounded-full bg-white/10 flex items-center justify-center"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="white"
                strokeWidth="2.5"
              >
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
            <video
              src={VIDEO_URL}
              autoPlay
              controls
              className="w-full rounded-2xl shadow-2xl"
              playsInline
            />
            <p className="text-center text-white/60 text-xs mt-3">
              How Photo OP Works
            </p>
          </div>
        </div>
      )}
      {/* Header */}
      <div
        className="sticky top-0 z-40 bg-primary text-white px-4 py-3 flex items-center justify-between"
        style={{ paddingTop: "calc(0.75rem + env(safe-area-inset-top))" }}
      >
        <div className="w-7" />
        <div className="flex items-center gap-1">
          <span className="font-black text-base">Photo</span>
          <span className="font-black text-base opacity-70">OP</span>
        </div>
        <div className="w-7" />
      </div>

      {/* Hero */}
      <div className="relative h-64 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=800&h=400&fit=crop"
          alt="Hero"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
        <div className="absolute inset-0 flex flex-col justify-center px-5">
          <div className="inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full px-3 py-1 mb-3 w-fit">
            <span className="text-[10px] font-bold text-white tracking-widest uppercase">
              Capture. Connect. Cherish.
            </span>
          </div>
          <h1 className="text-2xl font-black text-white leading-tight">
            Book talented
            <br />
            photographers
            <br />
            for <span className="text-primary">any moment</span>
          </h1>
          <p className="text-xs text-white/80 mt-2 max-w-[200px] leading-relaxed">
            From portraits to events, find the perfect Snapper to capture your
            story.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <button
              onClick={onSignUp}
              className="flex items-center gap-1.5 bg-primary text-white text-xs font-bold px-4 py-2.5 rounded-full shadow"
            >
              Explore Snappers <ChevronRight className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setVideoOpen(true)}
              className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm border border-white/40 text-white text-xs font-bold px-4 py-2.5 rounded-full"
            >
              How it Works <Play className="w-3.5 h-3.5" />
            </button>
          </div>
          {/* Social proof */}
          <div className="flex items-center gap-2 mt-3">
            <div className="flex -space-x-2">
              {[
                "photo-1438761681033-6461ffad8d80",
                "photo-1507003211169-0a1dd7228f2d",
                "photo-1529626455594-4ff0802cfb7e",
              ].map((id, i) => (
                <img
                  key={i}
                  src={`https://images.unsplash.com/${id}?w=40&h=40&fit=crop&crop=face`}
                  className="w-6 h-6 rounded-full ring-2 ring-white object-cover"
                  alt=""
                />
              ))}
            </div>
            <div>
              <div className="flex items-center gap-0.5">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                <span className="text-xs font-bold text-white">4.9</span>
              </div>
              <p className="text-[10px] text-white/70">
                Trusted by 1,000+ clients
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 space-y-5 pt-4">
        {/* Search */}
        <div className="flex items-center gap-2 border-2 border-border rounded-2xl px-3 py-2.5 bg-white shadow-sm">
          <Search className="w-4 h-4 text-muted-foreground shrink-0" />
          <input
            type="text"
            placeholder="Search by location, occasion, or photographer"
            className="flex-1 text-sm outline-none bg-transparent placeholder:text-muted-foreground"
            readOnly
          />
          <button className="flex items-center gap-1 text-primary text-xs font-bold shrink-0">
            <MapPin className="w-3.5 h-3.5" /> Near me
          </button>
        </div>

        {/* Categories */}
        <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`shrink-0 flex flex-col items-center justify-center rounded-2xl overflow-hidden border-2 transition-all ${activeCategory === cat.id ? "border-primary" : "border-border/50"}`}
              style={{ width: 72, height: 72 }}
            >
              {cat.id === "all" ? (
                <div
                  className={`w-full h-full flex flex-col items-center justify-center gap-1 ${activeCategory === "all" ? "bg-primary/10" : "bg-muted/40"}`}
                >
                  <div className="grid grid-cols-2 gap-0.5">
                    {[0, 1, 2, 3].map((i) => (
                      <div
                        key={i}
                        className={`w-3 h-3 rounded-sm ${activeCategory === "all" ? "bg-primary" : "bg-muted-foreground/30"}`}
                      />
                    ))}
                  </div>
                  <span
                    className={`text-[10px] font-bold ${activeCategory === "all" ? "text-primary" : "text-muted-foreground"}`}
                  >
                    All
                  </span>
                </div>
              ) : (
                <div className="relative w-full h-full">
                  <img
                    src={cat.img}
                    alt={cat.label}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/40 flex items-end justify-center pb-1.5">
                    <span className="text-[10px] font-bold text-white">
                      {cat.label}
                    </span>
                  </div>
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Creator Type Filter + Listings */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-black text-foreground">
              Popular Creators
            </h2>
            {!showAllSnappers ? (
              <button
                onClick={() => setShowAllSnappers(true)}
                className="flex items-center gap-1 text-xs font-semibold text-primary"
              >
                View all <ChevronRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                onClick={() => setShowAllSnappers(false)}
                className="flex items-center gap-1 text-xs font-semibold text-muted-foreground"
              >
                Show less <ChevronRight className="w-3.5 h-3.5 rotate-180" />
              </button>
            )}
          </div>

          {/* Creator type pills */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 mb-3">
            {creatorTypeFilters.map((f) => (
              <button
                key={f.id}
                onClick={() => {
                  setActiveCreatorType(f.id);
                  setShowAllSnappers(false);
                }}
                className={`shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-all ${
                  activeCreatorType === f.id
                    ? "bg-primary text-white border-primary"
                    : "bg-white text-foreground border-border hover:border-muted-foreground/40"
                }`}
              >
                <span>{f.emoji}</span> {f.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3">
            {displayedCreators.map((s) => (
              <div
                key={s.name}
                className="rounded-2xl overflow-hidden border border-border/60 bg-white shadow-sm"
              >
                <div
                  className="relative cursor-pointer"
                  onClick={() => setViewingPortfolio(s)}
                >
                  <img
                    src={s.image}
                    alt={s.name}
                    className="w-full h-36 object-cover"
                  />
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setLiked((p) => ({ ...p, [s.name]: !p[s.name] }));
                    }}
                    className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center"
                  >
                    <Heart
                      className={`w-3.5 h-3.5 ${liked[s.name] ? "fill-primary text-primary" : "text-muted-foreground"}`}
                    />
                  </button>
                  <div className="absolute bottom-2 left-2 flex items-center gap-1">
                    <span className="text-[9px] font-bold bg-black/50 text-white px-2 py-0.5 rounded-full backdrop-blur-sm">
                      View Portfolio
                    </span>
                  </div>
                  {s.creator_type !== "photographer" && (
                    <div className="absolute top-2 left-2">
                      <span className="text-[9px] font-bold bg-white/90 text-foreground px-2 py-0.5 rounded-full">
                        {creatorTypeLabel[s.creator_type]}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-2.5">
                  <div className="flex items-center gap-1 flex-wrap">
                    <span className="text-sm font-bold text-foreground">
                      {s.name}
                    </span>
                    {s.verified && (
                      <div className="w-3.5 h-3.5 rounded-full bg-primary flex items-center justify-center">
                        <span className="text-[7px] text-white font-bold">
                          ✓
                        </span>
                      </div>
                    )}
                    <ProStatusBadge sessions={s.reviews} size="small" />
                  </div>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {s.location}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                    <span className="text-[11px] font-semibold text-foreground">
                      {s.rating}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      ({s.reviews})
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <p className="text-xs font-black text-primary">
                      From ${s.price}
                    </p>
                    <button
                      onClick={onSignUp}
                      className="text-[10px] font-bold px-2.5 py-1 bg-primary text-white rounded-full"
                    >
                      Book
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Shoot CTA */}
        <div
          onClick={onSignUp}
          className="cursor-pointer w-full flex items-center gap-3 bg-gradient-to-r from-primary to-primary/80 text-white rounded-2xl p-4 shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
        >
          <div className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <Zap className="w-6 h-6" />
          </div>
          <div className="flex-1 text-left">
            <p className="text-sm font-black">Quick Shoot</p>
            <p className="text-[11px] text-white/80">
              Post a request & get bids from Snappers instantly
            </p>
          </div>
          <div className="flex items-center gap-1 bg-white/20 rounded-full px-3 py-1.5 shrink-0">
            <span className="text-xs font-black">Try it</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* How it Works */}
        <div className="bg-muted/30 rounded-2xl p-4">
          <h2 className="text-base font-black text-center mb-4">
            How <span className="text-primary">Photo OP</span> Works
          </h2>
          <div className="grid grid-cols-4 gap-2">
            {steps.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.num}
                  className="flex flex-col items-center text-center gap-1.5"
                >
                  <div className="relative">
                    <div className="w-11 h-11 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="absolute -top-1 -left-1 w-5 h-5 rounded-full bg-primary text-white text-[10px] font-black flex items-center justify-center">
                      {s.num}
                    </div>
                  </div>
                  <p className="text-[10px] font-bold text-foreground leading-tight">
                    {s.label}
                  </p>
                  <p className="text-[9px] text-muted-foreground leading-tight hidden sm:block">
                    {s.sub}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Reviews */}
        <div className="bg-muted/20 rounded-2xl p-4">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="text-sm font-black text-foreground">
                Loved by our community
              </h3>
              <p className="text-xs text-muted-foreground">
                Join what our clients have to say
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[
              {
                name: "Jessica M.",
                text: "Amazing experience! The photos were beyond what I expected.",
                img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=60&h=60&fit=crop&crop=face",
              },
              {
                name: "Daniel K.",
                text: "Very professional and made the whole shoot so fun.",
                img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face",
              },
            ].map((r, i) => (
              <div key={i} className="bg-white rounded-xl p-3 shadow-sm">
                <div className="flex gap-0.5 mb-1.5">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="w-3 h-3 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <p className="text-[11px] text-muted-foreground leading-relaxed mb-2">
                  "{r.text}"
                </p>
                <div className="flex items-center gap-2">
                  <img
                    src={r.img}
                    alt={r.name}
                    className="w-6 h-6 rounded-full object-cover"
                  />
                  <span className="text-[10px] font-bold text-foreground">
                    — {r.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Become a Snapper */}
        <div className="relative overflow-hidden rounded-2xl bg-foreground text-white p-4 flex items-center gap-4">
          <img
            src="https://images.unsplash.com/photo-1502982720700-bfff97f2ecac?w=120&h=120&fit=crop"
            className="w-16 h-16 rounded-xl object-cover shrink-0"
            alt=""
          />
          <div className="flex-1">
            <p className="text-sm font-black leading-tight">
              Are you a photographer?
            </p>
            <p className="text-xs text-white/70 mt-0.5">
              Join our community of Snappers and turn your passion into income.
            </p>
          </div>
          <div className="flex flex-col items-end gap-1 shrink-0">
            <button
              onClick={onSignUp}
              className="flex items-center gap-1.5 bg-primary text-white text-[11px] font-black px-3 py-2 rounded-full whitespace-nowrap"
            >
              Become a Snapper <ChevronRight className="w-3 h-3" />
            </button>
            <span className="text-[10px] text-white/60">
              It's free to join! ✨
            </span>
          </div>
        </div>
      </div>

      {/* Sticky bottom CTA */}
      <div
        className="fixed bottom-[4.5rem] left-0 right-0 bg-white border-t border-border/60 px-4 py-2.5 flex items-center justify-between shadow-lg z-40"
        style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <div>
          <p className="text-xs font-black text-foreground">
            Ready to get started?
          </p>
          <p className="text-[10px] text-muted-foreground">
            Login or create an account to book your session.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleSignIn}
            className="px-4 py-2 rounded-full border-2 border-foreground text-foreground text-xs font-bold hover:bg-muted/40 transition-colors"
          >
            Log In
          </button>
          <button
            onClick={onSignUp}
            className="px-4 py-2 rounded-full bg-primary text-white text-xs font-bold shadow hover:bg-primary/90 transition-colors"
          >
            Sign Up
          </button>
        </div>
      </div>
    </div>
  );
}
