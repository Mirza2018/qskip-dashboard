
import { ReactNode } from "react";
import { cn } from "./utils";
 
type Tone = "green" | "amber" | "red" | "blue" | "grey";

const tones: Record<Tone, string> = {
  green: "bg-[#DCFCE7] text-[#16A34A]",
  amber: "bg-[#FEF9C3] text-[#CA8A04]",
  red: "bg-[#FEE2E2] text-[#DC2626]",
  blue: "bg-[#EFF6FF] text-[#2563EB]",
  grey: "bg-[#F1F5F9] text-[#475569]",
};

export function Pill({ tone = "grey", children, className }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium whitespace-nowrap",
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
