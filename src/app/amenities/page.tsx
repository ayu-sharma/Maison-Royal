import { PageHero } from "@/components/shared/page-hero";
import { SectionHeading } from "@/components/shared/section-heading";
import { AmenitiesGrid } from "@/components/shared/amenities-grid";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "Amenities" };

export default function AmenitiesPage() {
  return (
    <>
      <PageHero
        crumb="Amenities"
        title="World-Class Facilities"
        subtitle="Every comfort and indulgence, thoughtfully provided for an effortless stay."
        image={ASSETS.pageHero.amenities}
      />
      <section className="container-luxe py-20">
        <SectionHeading eyebrow="For Your Comfort" title="Curated Amenities" />
        <div className="mt-14">
          <AmenitiesGrid />
        </div>
      </section>
    </>
  );
}
