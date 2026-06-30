export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] grid place-items-center bg-background">
      <div className="flex flex-col items-center">
        <div className="relative grid size-24 place-items-center">
          <span className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-gold border-r-gold/40 [animation-duration:1.2s]" />
          <span className="font-display text-2xl text-gradient-gold">MR</span>
        </div>
        <p className="mt-6 text-xs uppercase tracking-luxe text-muted">Maison Royale</p>
      </div>
    </div>
  );
}
