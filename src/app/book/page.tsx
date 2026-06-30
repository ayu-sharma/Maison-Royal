import { Suspense } from "react";
import { PageHero } from "@/components/shared/page-hero";
import { BookingWizard } from "@/components/booking/booking-wizard";
import { ASSETS } from "@/constants/assets";

export const metadata = { title: "Book Your Stay" };

export default function BookPage() {
  return (
    <>
      <PageHero
        crumb="Book Now"
        title="Reserve Your Stay"
        subtitle="A seamless, secure booking experience in three simple steps."
        image={ASSETS.pageHero.book}
      />
      <section className="container-luxe py-16">
        <Suspense fallback={<div className="py-20 text-center text-muted">Loading booking…</div>}>
          <BookingWizard />
        </Suspense>
      </section>
    </>
  );
}
