// Styled like subject index tabs on a notebook. `counts` is optional: { BCA: 2, MCA: 1, All: 11 }
export default function CategoryFilter({ categories = [], active = 'All', onChange = () => {}, counts = {} }) {
    return (
      <div
        role="group"
        aria-label="Filter courses by programme"
        className="-mx-4 flex gap-1.5 overflow-x-auto border-b-2 border-ink px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
      >
        {categories.map((c) => {
          const isActive = c === active;
          return (
            <button
              key={c}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(c)}
              className={`-mb-0.5 shrink-0 rounded-t-md border-2 border-b-0 px-4 py-2.5 font-display text-[0.95rem] font-bold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen ${
                isActive
                  ? 'border-ink bg-ink text-white'
                  : 'border-rule bg-white text-ink-soft hover:border-ink hover:text-ink'
              }`}
            >
              {c}
              {counts[c] != null && (
                <span className={`ml-2 text-sm font-semibold ${isActive ? 'text-marker' : 'text-ink-soft'}`}>
                  {counts[c]}
                </span>
              )}
            </button>
          );
        })}
      </div>
    );
  }