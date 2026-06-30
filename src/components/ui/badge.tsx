import { cn } from "@/lib/utils";

export function Badge({
  children,
  className,
  variant = "gold",
}: {
  children: React.ReactNode;
  className?: string;
  variant?: "gold" | "solid" | "outline" | "veg" | "nonveg";
}) {
  const variants = {
    gold: "bg-gold/12 text-gold-deep dark:text-gold-soft border border-gold/30",
    solid: "bg-gold-gradient text-[#1b1714]",
    outline: "border border-border text-muted",
    veg: "border border-emerald/50 text-emerald",
    nonveg: "border border-wine/60 text-wine",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wider",
        variants[variant],
        className
      )}
    >
      {(variant === "veg" || variant === "nonveg") && (
        <span
          className={cn(
            "size-2 rounded-full",
            variant === "veg" ? "bg-emerald" : "bg-wine"
          )}
        />
      )}
      {children}
    </span>
  );
}
