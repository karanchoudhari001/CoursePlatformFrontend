import { Check, Minus } from 'lucide-react';

// Editable: keep claims accurate for your actual offering.
const ROWS = [
  ['Fee', 'A large fee paid upfront for the whole batch', 'One fee per course, paid once'],
  ['Before you pay', 'A brochure and a counselling call', 'A free demo lesson you can watch'],
  ['Timings', 'Fixed batch schedule', 'Watch any time, on any device'],
  ['If you miss a class', 'Gone, unless the teacher repeats it', 'Rewind and rewatch without limit'],
  ['After the course', 'Access ends with the batch', 'Access stays with your account'],
];

const COLS = 'sm:grid-cols-[0.8fr_1.1fr_1.1fr]';

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <h2 className="max-w-2xl text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">
          Why not just join a batch?
        </h2>
        <p className="mt-3 max-w-xl text-ink-soft">
          Recorded courses will not suit everyone. This is how they differ from a typical classroom batch.
        </p>

        <div className="mt-10 overflow-hidden rounded-md border-2 border-ink">
          <div className={`hidden bg-ink font-display font-bold text-white sm:grid ${COLS}`}>
            <div className="p-4">What you compare</div>
            <div className="p-4">Typical classroom batch</div>
            <div className="bg-marker p-4 text-ink">CoursePlatform</div>
          </div>

          {ROWS.map(([label, batch, ours]) => (
            <div key={label} className={`grid border-t-2 border-ink first:border-t-0 sm:first-of-type:border-t-2 ${COLS}`}>
              <div className="bg-pen-50 p-4 font-display font-bold text-ink sm:bg-white">{label}</div>
              <div className="flex gap-2.5 p-4 text-ink-soft">
                <Minus className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
                <span><span className="font-semibold sm:hidden">Batch: </span>{batch}</span>
              </div>
              <div className="flex gap-2.5 bg-pen-50 p-4 text-ink">
                <Check className="mt-1 h-4 w-4 shrink-0 text-pen" strokeWidth={3} aria-hidden="true" />
                <span><span className="font-semibold sm:hidden">Here: </span>{ours}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}