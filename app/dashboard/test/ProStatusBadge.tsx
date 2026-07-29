const STATUS_EMOJIS = {
  master: "👑📸",
  pro_creator: "👑🎥",
  elite: "👑📷",
  focus: "📹",
  sharp_eye: "📸",
  starter: "📷",
};

export function getProStatus(sessions) {
  if (sessions >= 500)
    return {
      level: "master",
      label: "PhotoOp Master",
      emoji: STATUS_EMOJIS.master,
      requirement: "500+ completed sessions",
      tier: "gold",
    };
  if (sessions >= 300)
    return {
      level: "pro_creator",
      label: "Pro Creator",
      emoji: STATUS_EMOJIS.pro_creator,
      requirement: "300+ completed sessions",
      tier: "gold",
    };
  if (sessions >= 150)
    return {
      level: "elite",
      label: "Elite Snapper",
      emoji: STATUS_EMOJIS.elite,
      requirement: "150+ completed sessions",
      tier: "gold",
    };
  if (sessions >= 75)
    return {
      level: "focus",
      label: "Focus Frame",
      emoji: STATUS_EMOJIS.focus,
      requirement: "75+ completed sessions",
      tier: "silver",
    };
  if (sessions >= 25)
    return {
      level: "sharp_eye",
      label: "Sharp Eye",
      emoji: STATUS_EMOJIS.sharp_eye,
      requirement: "25+ completed sessions",
      tier: "silver",
    };
  if (sessions >= 0)
    return {
      level: "starter",
      label: "Snapper",
      emoji: STATUS_EMOJIS.starter,
      requirement: "0+ completed sessions",
      tier: "copper",
    };
  return null;
}

export default function ProStatusBadge({ sessions, size = "medium" }) {
  const pro = getProStatus(sessions);
  if (!pro) return null;

  const sizeClasses = {
    small: "text-[10px] px-2 py-1",
    medium: "text-xs px-2.5 py-1",
    large: "text-sm px-3 py-1.5",
  };

  const emojiSizes = {
    small: "text-[12px]",
    medium: "text-lg",
    large: "text-xl",
  };

  const colors = {
    gold: "bg-gradient-to-r from-amber-200 via-yellow-200 to-amber-200 text-amber-900 border-amber-400 shadow-md",
    silver:
      "bg-gradient-to-r from-slate-200 via-gray-100 to-slate-200 text-slate-800 border-slate-400 shadow-sm",
    copper:
      "bg-gradient-to-r from-red-200 via-rose-100 to-red-200 text-red-900 border-red-300 shadow-sm",
  };

  return (
    <div className="relative group">
      <span
        className={`inline-flex items-center gap-1 font-bold px-2 py-1 rounded-full border ${colors[pro.tier]} ${sizeClasses[size]} cursor-help`}
      >
        <span className={`${emojiSizes[size]}`}>{pro.emoji}</span>
        <span className="text-[9px] leading-tight">{pro.label}</span>
      </span>

      {/* Tooltip */}
      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 bg-slate-900 text-white text-xs rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 whitespace-nowrap z-50">
        <div className="font-semibold mb-0.5">{pro.label}</div>
        <div className="text-slate-300 text-[10px]">{pro.requirement}</div>
        <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-slate-900" />
      </div>
    </div>
  );
}
