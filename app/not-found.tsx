import Button from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-luxury-charcoal relative">
      <span className="font-display text-[12rem] font-light leading-none text-luxury-gold/5 select-none absolute">
        404
      </span>
      <div className="relative flex flex-col items-center gap-6 max-w-md">
        <div className="flex items-center gap-3 mb-2">
          <span className="gold-rule" />
          <span className="font-sans text-[10px] uppercase tracking-[0.3em] text-luxury-gold">
            404 Error
          </span>
          <span className="gold-rule" />
        </div>

        <h1 className="font-display text-display-lg font-light text-luxury-cream">
          Page Not Found
        </h1>

        <p className="font-sans text-sm text-luxury-muted leading-relaxed">
          The page you are looking for may have moved or is no longer
          available.
        </p>

        <div className="flex flex-wrap gap-4 justify-center mt-2">
          <Button href="/" variant="gold" size="lg">
            Return to Home
          </Button>
          <Button href="/engineering-services" variant="outline" size="lg">
            Engineering Services
          </Button>
        </div>
      </div>
    </div>
  );
}
