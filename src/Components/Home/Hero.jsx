import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock, Play, Search } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

// Sample outline for the preview ticket. Swap for real curriculum data when the API has it.
const OUTLINE = [
  { title: 'Course introduction and syllabus', length: 'Free demo', free: true },
  { title: 'Programming in C: variables and loops', length: '24 min' },
  { title: 'Digital electronics: logic gates', length: '31 min' },
  { title: 'Data structures: arrays and linked lists', length: '38 min' },
  { title: 'Database basics: tables and keys', length: '27 min' },
];

const SUGGESTIONS = ['BCA', 'MCA', 'MBA'];

// Real course -> router link; no course yet -> jump to the catalogue
function Open({ to, children, ...rest }) {
  return to ? (
    <Link to={to} {...rest}>{children}</Link>
  ) : (
    <a href="#courses" {...rest}>{children}</a>
  );
}

export default function Hero({ search = '', onSearch = () => {}, course }) {
  const [active, setActive] = useState(0);
  const lesson = OUTLINE[active];
  const to = course ? `/courses/${course._id}` : null;
  const title = course?.title ?? 'BCA Full Course';
  const category = course?.category ?? 'BCA';
  const fee = formatINR(course?.price ?? 49900);

  const handleSubmit = (e) => {
    e.preventDefault();
    document.getElementById('courses')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="ruled relative overflow-hidden bg-white">
      {/* notebook margin line */}
      <div className="absolute inset-y-0 left-16 hidden w-px bg-stamp/40 xl:block" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <h1 className="text-balance font-display text-[clamp(2.5rem,6vw,4.5rem)] font-extrabold leading-[1.02] tracking-tight text-ink">
            Pay for a course only after you’ve seen it taught.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-ink-soft">
            Full BCA, MCA and MBA video courses. Each one opens with a free demo lesson, so you know
            the teaching before you spend anything.
          </p>

          <form onSubmit={handleSubmit} className="mt-9 flex max-w-xl flex-col gap-3 sm:flex-row" role="search">
            <label htmlFor="hero-search" className="sr-only">Search courses</label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-soft" />
              <input
                id="hero-search"
                value={search}
                onChange={(e) => onSearch(e.target.value)}
                placeholder="Search BCA, MCA, Data Science"
                className="h-13 w-full rounded-md border-2 border-ink bg-white pl-12 pr-3 text-base text-ink placeholder:text-ink-soft/70 focus:outline-3 focus:outline-offset-2 focus:outline-pen"
              />
            </div>
            <button
              type="submit"
              className="h-13 rounded-md bg-pen px-6 font-display font-bold text-white transition-colors hover:bg-pen-700 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-pen"
            >
              Find courses
            </button>
          </form>

          <p className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-ink-soft">
            Popular searches
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => onSearch(s)}
                className="font-semibold text-pen underline decoration-2 underline-offset-4 hover:text-pen-700"
              >
                {s}
              </button>
            ))}
          </p>
        </div>

        {/* The signature element: a course as a hall ticket. Click a locked lesson to see the paywall. */}
        <div className="mx-auto w-full max-w-md [filter:drop-shadow(6px_6px_0_var(--color-ink))] lg:max-w-none">
          <div className="ticket relative bg-white [--cut:5rem]">
            <div className="px-5 pb-3 pt-5">
              <p className="text-sm font-semibold text-pen">{category}</p>
              <p className="font-display text-2xl font-extrabold leading-tight text-ink">{title}</p>
            </div>

            <div className="relative aspect-video overflow-hidden bg-pen" aria-live="polite">
              {course?.thumbnailUrl ? (
                <img
                  src={course.thumbnailUrl}
                  alt=""
                  className={`h-full w-full object-cover transition duration-300 ${
                    lesson.free ? '' : 'scale-105 blur-md brightness-50'
                  }`}
                />
              ) : (
                <div className="flex h-full items-center justify-center font-display text-6xl font-extrabold text-white/90">
                  {category}
                </div>
              )}

              {lesson.free ? (
                <Open
                  to={to}
                  aria-label="Watch the free demo"
                  className="absolute inset-0 flex items-center justify-center bg-ink/20 focus-visible:outline-3 focus-visible:-outline-offset-4 focus-visible:outline-marker"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-marker text-ink">
                    <Play fill="currentColor" className="ml-1 h-7 w-7" />
                  </span>
                </Open>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 px-6 text-center text-white">
                  <Lock className="h-8 w-8" />
                  <p className="font-display text-xl font-bold">This lesson is locked</p>
                  <p className="text-sm text-white/85">Enrol in the course to open it.</p>
                </div>
              )}
            </div>

            <ul className="divide-y divide-rule border-b border-rule">
              {OUTLINE.map((l, i) => (
                <li key={l.title}>
                  <button
                    type="button"
                    onClick={() => setActive(i)}
                    aria-current={i === active}
                    className={`flex w-full items-center gap-3 px-5 py-3 text-left transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-pen ${
                      i === active ? 'bg-pen-50' : 'hover:bg-pen-50/60'
                    }`}
                  >
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                        l.free ? 'bg-pen text-white' : 'bg-pen-100 text-ink-soft'
                      }`}
                    >
                      {l.free ? <Play fill="currentColor" className="ml-0.5 h-3 w-3" /> : <Lock className="h-3.5 w-3.5" />}
                    </span>
                    <span className={`flex-1 text-[0.95rem] leading-snug ${l.free ? 'font-semibold text-ink' : 'text-ink-soft'}`}>
                      {l.title}
                    </span>
                    <span className={`shrink-0 text-sm ${l.free ? 'font-semibold text-pen' : 'text-ink-soft'}`}>
                      {l.length}
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            {/* stub */}
            <div className="relative flex h-20 items-center justify-between bg-marker px-5">
              <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-ink/40" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-ink/75">Course fee</p>
                <p className="font-display text-2xl font-extrabold leading-none text-ink">{fee}</p>
              </div>
              <Open
                to={to}
                className="rounded-md bg-ink px-4 py-2.5 font-display text-sm font-bold text-white transition-colors hover:bg-pen focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {course ? 'View course' : 'Browse courses'}
              </Open>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}