import { cn } from "@/lib/utils";
import { Dumbbell } from "lucide-react";

/**
 * Placeholder for real photography. Swap the children of any usage with:
 * <Image src="/photos/xyz.jpg" alt="..." fill className="object-cover" />
 * Kept as a styled duotone block so layout/spacing is final without stock assets.
 */
export function PhotoFrame({
  className,
  label,
  variant = "default",
}: {
  className?: string;
  label?: string;
  variant?: "default" | "light";
}) {
  return (
    <div
      className={cn(
        "relative overflow-hidden",
        variant === "default"
          ? "bg-gradient-to-br from-[#1c2200] via-[#111111] to-[#0a0a0a]"
          : "bg-gradient-to-br from-surface2 to-surface",
        className
      )}
    >
      <div className="absolute inset-0 opacity-[0.15] mix-blend-overlay [background-image:repeating-linear-gradient(45deg,#fff_0px,#fff_1px,transparent_1px,transparent_10px)]" />
      <div className="absolute inset-0 flex items-center justify-center">
        <Dumbbell className="w-10 h-10 text-accent/25" strokeWidth={1} />
      </div>
      {label && (
        <span className="absolute bottom-3 left-3 font-mono text-[10px] uppercase tracking-widest text-white/30">
          {label}
        </span>
      )}
    </div>
  );
}
