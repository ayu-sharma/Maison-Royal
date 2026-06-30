import { cn } from "@/lib/utils";
import { Reveal } from "./reveal";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "center",
  light = false,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left"
      )}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={cn(
              "mb-4 flex items-center gap-3 text-xs font-semibold uppercase tracking-luxe",
              align === "center" && "justify-center",
              light ? "text-gold-soft" : "text-gold-deep dark:text-gold-soft"
            )}
          >
            <span className="h-px w-8 bg-gold" />
            {eyebrow}
            {align === "center" && <span className="h-px w-8 bg-gold" />}
          </div>
        </Reveal>
      )}
      <Reveal delay={1}>
        <h2
          className={cn(
            "font-display text-4xl leading-tight font-medium md:text-5xl",
            light ? "text-white" : "text-foreground"
          )}
        >
          {title}
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal delay={2}>
          <p
            className={cn(
              "mt-4 text-base leading-relaxed",
              light ? "text-white/70" : "text-muted"
            )}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
