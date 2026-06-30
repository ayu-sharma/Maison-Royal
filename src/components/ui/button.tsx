import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]",
  {
    variants: {
      variant: {
        primary:
          "bg-gold-gradient text-[#1b1714] shadow-gold hover:shadow-[0_14px_50px_-10px_var(--gold)] hover:-translate-y-0.5",
        outline:
          "border border-gold/60 text-foreground hover:bg-gold/10 hover:border-gold",
        ghost: "text-foreground hover:bg-foreground/5",
        light:
          "bg-white/10 text-white border border-white/30 backdrop-blur-md hover:bg-white/20",
        dark: "bg-foreground text-background hover:opacity-90",
      },
      size: {
        sm: "h-9 px-4 text-xs tracking-wider uppercase",
        md: "h-11 px-6 text-sm tracking-wider uppercase",
        lg: "h-14 px-8 text-sm tracking-[0.2em] uppercase",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants> & { href?: string };

export function Button({ className, variant, size, href, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size, className }));
  if (href) {
    return (
      <Link href={href} className={classes}>
        {props.children}
      </Link>
    );
  }
  return <button className={classes} {...props} />;
}

export { buttonVariants };
