import { Infinity as InfinityIcon, IndianRupee, Play, Smartphone } from 'lucide-react';

const ITEMS = [
  { icon: Play, title: 'Free demo first', text: 'Watch a lesson before you sign up.' },
  { icon: IndianRupee, title: 'One fee, once', text: 'No subscription and no renewal.' },
  { icon: InfinityIcon, title: 'Lifetime access', text: 'Rewatch any lesson, any time.' },
  { icon: Smartphone, title: 'Works on your phone', text: 'Study on mobile, tablet or laptop.' },
];

export default function PromiseStrip() {
  return (
    <section className="border-y-2 border-ink bg-marker">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-y-5 px-4 py-7 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-y-0 lg:divide-x-2 lg:divide-ink/20">
        {ITEMS.map(({ icon: Icon, title, text }) => (
          <li key={title} className="flex items-start gap-3 lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <Icon className="mt-1 h-6 w-6 shrink-0 text-ink" strokeWidth={2.2} />
            <div>
              <p className="font-display text-lg font-bold leading-tight text-ink">{title}</p>
              <p className="text-[0.95rem] text-ink/80">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}