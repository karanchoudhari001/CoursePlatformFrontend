// Numbers are placeholders — pass real ones via the `stats` prop before going live.
const DEFAULT_STATS = [
    { value: '10+', label: 'Programmes in the catalogue' },
    { value: '500+', label: 'Hours of recorded lessons' },
    { value: '24/7', label: 'Access on any device' },
    { value: '1 payment', label: 'No subscriptions or renewals' },
  ];
  
  export default function Stats({ stats = DEFAULT_STATS }) {
    return (
      <section className="border-y border-line bg-paper">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-4 py-10 sm:px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`px-4 md:px-8 ${i > 0 ? 'md:border-l md:border-line' : ''} ${i % 2 === 1 ? 'border-l border-line md:border-l' : ''}`}
            >
              <dt className="order-2 mt-1 text-sm text-ink-soft">{s.label}</dt>
              <dd className="font-display text-3xl font-bold tracking-tight text-ink">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }