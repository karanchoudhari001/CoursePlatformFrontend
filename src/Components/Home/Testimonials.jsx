import { useState } from 'react';
import { Quote } from 'lucide-react';

// Dummy feedback for the demo. Replace with real student quotes before launch.
const QUOTES = [
  {
    name: 'Aarav Sharma',
    role: 'BCA student, Delhi',
    text: 'The demo lesson made the decision easy. I knew how the classes would run before I paid, and the semester order kept me on track.',
  },
  {
    name: 'Priya Verma',
    role: 'MCA aspirant, Jaipur',
    text: 'I rewatch the difficult topics at night after college. Being able to pause and go back is the biggest difference from my old coaching.',
  },
  {
    name: 'Rohan Gupta',
    role: 'Working professional, Noida',
    text: 'Payment took a minute and the course was in my account straight away. I study on my phone during the commute.',
  },
];

export default function Testimonials() {
  const [i, setI] = useState(0);
  const q = QUOTES[i];

  return (
    <section className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
        <div>
          <h2 className="text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">
            Students on learning this way
          </h2>
          <div role="group" aria-label="Choose a student" className="mt-8 flex flex-col">
            {QUOTES.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={idx === i}
                onClick={() => setI(idx)}
                className={`border-l-4 py-3 pl-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen ${
                  idx === i ? 'border-pen bg-pen-50' : 'border-rule hover:border-ink-soft'
                }`}
              >
                <span className="block font-display text-lg font-bold text-ink">{s.name}</span>
                <span className="block text-sm text-ink-soft">{s.role}</span>
              </button>
            ))}
          </div>
        </div>

        <figure className="flex flex-col justify-center" aria-live="polite">
          <Quote className="h-10 w-10 text-pen" fill="currentColor" strokeWidth={0} aria-hidden="true" />
          <blockquote key={i} className="mt-4 font-display text-[clamp(1.5rem,3vw,2.25rem)] font-bold leading-snug text-ink">
            {q.text}
          </blockquote>
          <figcaption className="mt-6 text-ink-soft">
            <span className="font-semibold text-ink">{q.name}</span>, {q.role}
          </figcaption>
        </figure>
      </div>
    </section>
  );
}