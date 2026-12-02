export default function CTABanner() {
    return (
      <section className="bg-pen text-white">
        <div className="border-t-4 border-dashed border-marker" aria-hidden="true" />
        <div className="mx-auto grid max-w-6xl items-end gap-8 px-4 py-20 sm:px-6 md:grid-cols-[1.7fr_1fr] md:py-28">
          <h2 className="text-balance font-display text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.04] tracking-tight">
            Your first lesson is free. Go and watch it.
          </h2>
          <div>
            <p className="max-w-sm text-white/85">
              Open any course marked Available now. You only create an account when you decide to buy.
            </p>
            <a
              href="/#courses"
              className="mt-6 inline-flex rounded-md bg-marker px-6 py-3.5 font-display text-lg font-bold text-ink transition-colors hover:bg-marker-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              Browse courses
            </a>
          </div>
        </div>
      </section>
    );
  }