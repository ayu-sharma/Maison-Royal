import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function PageHero({
  title,
  subtitle,
  image,
  crumb,
}: {
  title: string;
  subtitle?: string;
  image: string;
  crumb: string;
}) {
  return (
    <section className="relative flex min-h-[58vh] items-end overflow-hidden pb-14 pt-32">
      <Image src={image} alt={title} fill priority sizes="100vw" className="animate-kenburns object-cover" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-black/55" />
      <div className="container-luxe relative text-white">
        <nav className="mb-5 flex items-center gap-2 text-xs uppercase tracking-wider text-white/70">
          <Link href="/" className="hover:text-gold">Home</Link>
          <ChevronRight className="size-3" />
          <span className="text-gold-soft">{crumb}</span>
        </nav>
        <h1 className="max-w-3xl font-display text-5xl font-medium leading-tight md:text-6xl lg:text-7xl">
          {title}
        </h1>
        {subtitle && <p className="mt-4 max-w-xl text-base text-white/75 md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}
