import { CreditCard, GraduationCap, Play, Search } from 'lucide-react';

// A genuine sequence, so numbering is meaningful here.
const STEPS = [
  { icon: Search, title: 'Find your course', text: 'Filter by programme and open any course marked Available now.' },
  { icon: Play, title: 'Watch the free demo', text: 'See the teaching style first. No account is needed.' },
  { icon: CreditCard, title: 'Pay with Razorpay', text: 'UPI, cards or netbanking. You log in only at this point.' },
  { icon: GraduationCap, title: 'Start learning', text: 'The course appears in My courses straight after payment.' },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y-2 border-ink bg-pen-50">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <h2 className="max-w-2xl text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">
          From first look to first lesson
        </h2>

        <ol className="mt-12 grid gap-0 lg:grid-cols-4 lg:gap-6">
          {STEPS.map(({ icon: Icon, title, text }, i) => (
            <li
              key={title}
              className="relative pb-10 pl-18 last:pb-0 lg:pb-0 lg:pl-0
                after:absolute after:left-6 after:top-14 after:bottom-2 after:border-l-2 after:border-dashed after:border-ink/40
                last:after:hidden
                lg:after:bottom-auto lg:after:left-18 lg:after:right-0 lg:after:top-6 lg:after:border-l-0 lg:after:border-t-2"
            >
              <span className="absolute left-0 top-0 flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-white text-ink lg:static">
                <Icon className="h-5 w-5" strokeWidth={2.2} />
              </span>
              <p className="font-display text-sm font-bold text-pen lg:mt-4">Step {i + 1}</p>
              <h3 className="font-display text-xl font-extrabold leading-tight text-ink">{title}</h3>
              <p className="mt-1.5 max-w-xs text-[0.95rem] text-ink-soft">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}