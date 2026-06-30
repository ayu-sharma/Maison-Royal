import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="grid min-h-[80vh] place-items-center px-6 pt-24 text-center">
      <div>
        <p className="font-display text-8xl text-gradient-gold">404</p>
        <h1 className="mt-4 font-display text-4xl">Page Not Found</h1>
        <p className="mx-auto mt-3 max-w-md text-muted">
          The page you seek has wandered off. Let us guide you back to luxury.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Button href="/">Return Home</Button>
          <Button href="/rooms" variant="outline">Browse Rooms</Button>
        </div>
      </div>
    </section>
  );
}
