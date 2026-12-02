import { Phone, Plus } from 'lucide-react';

const ITEMS = [
  { q: 'Can I watch anything before paying?', a: 'Yes. Every live course has a free demo video on its page, and you do not need an account to watch it. The remaining lessons unlock after you pay.' },
  { q: 'How long do I get access?', a: 'There is no expiry. Once you buy a course it stays in My courses.' },
  { q: 'Which payment methods can I use?', a: 'UPI, debit and credit cards, and netbanking. Razorpay processes every payment.' },
  { q: 'Can I study on my phone?', a: 'Yes. The site and the video player work on phones, tablets and laptops.' },
  { q: 'I paid but cannot see the course.', a: 'Log out and log back in, then open My courses. If it is still missing, call or email us with your payment ID and we will fix it.' },
];

export default function FAQ() {
  return (
    <section id="faq" className="border-t-2 border-ink bg-pen-50">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.8fr] lg:gap-16">
        <div>
          <h2 className="text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">
            Questions before you enrol
          </h2>
          <p className="mt-4 max-w-xs text-ink-soft">Not here? Talk to a counsellor and get an answer the same day.</p>
          {/* placeholder number */}
          <a
            href="tel:+910000000000"
            className="mt-5 inline-flex items-center gap-2 rounded-md border-2 border-ink bg-white px-4 py-2.5 font-display font-bold text-ink transition-colors hover:bg-ink hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen"
          >
            <Phone className="h-4 w-4" /> Call +91 00000 00000
          </a>
        </div>

        <div className="border-t border-rule">
          {ITEMS.map((item) => (
            <details key={item.q} className="group border-b border-rule">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-lg font-bold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen [&::-webkit-details-marker]:hidden">
                {item.q}
                <Plus className="h-5 w-5 shrink-0 text-pen transition-transform group-open:rotate-45" strokeWidth={2.5} />
              </summary>
              <p className="max-w-prose pb-6 text-ink-soft">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}