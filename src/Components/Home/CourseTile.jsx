import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import { formatINR } from '../../utils/formatters';

const META = (c) => [c.duration, c.level && c.level.charAt(0).toUpperCase() + c.level.slice(1)].filter(Boolean).join(', ');

export default function CourseTile({ course }) {
  const soon = Boolean(course.comingSoon);

  // Live course: full hall ticket with hard shadow, yellow fee stub, opens the course page.
  if (!soon) {
    return (
      <Link
        to={`/courses/${course._id}`}
        className="group block h-full [filter:drop-shadow(5px_5px_0_var(--color-ink))] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-pen motion-safe:transition-[transform,filter] motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5 hover:[filter:drop-shadow(8px_8px_0_var(--color-ink))]"
      >
        <article className="ticket flex h-full flex-col bg-white">
          <div className="relative aspect-[16/10] overflow-hidden bg-pen-50">
            <img src={course.thumbnailUrl} alt="" loading="lazy" className="h-full w-full object-cover" />
            <span className="absolute left-3 top-3 rounded bg-white px-2 py-0.5 text-sm font-semibold text-pen">
              {course.category}
            </span>
          </div>

          <div className="flex-1 px-4 pb-5 pt-4">
            <h3 className="line-clamp-2 font-display text-xl font-extrabold leading-tight text-ink">{course.title}</h3>
            <p className="mt-2 line-clamp-2 text-[0.95rem] text-ink-soft">{course.description}</p>
            {META(course) && <p className="mt-3 text-sm font-semibold text-ink">{META(course)}</p>}
          </div>

          <div className="relative flex h-18 items-center justify-between bg-marker px-4">
            <span className="absolute inset-x-4 top-0 border-t-2 border-dashed border-ink/40" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-ink/75">Fee</p>
              <p className="font-display text-xl font-extrabold leading-none text-ink">{formatINR(course.price)}</p>
            </div>
            <span className="flex items-center gap-1.5 font-display text-sm font-bold text-ink">
              <Play fill="currentColor" className="h-3.5 w-3.5" /> Free demo
            </span>
          </div>
        </article>
      </Link>
    );
  }

  // Placeholder course: a notebook cover with a red stamp. Not clickable.
  return (
    <div aria-disabled="true" className="h-full">
      <article className="ticket flex h-full flex-col bg-white">
        <div className="ruled relative flex aspect-[16/10] items-center overflow-hidden bg-white">
          <span className="absolute inset-y-0 left-8 w-px bg-stamp/40" aria-hidden="true" />
          <span className="pl-12 font-display text-5xl font-extrabold tracking-tight text-pen">{course.category}</span>
          <span className="absolute right-3 top-3 -rotate-6 rounded border-2 border-stamp bg-white/80 px-2 py-0.5 font-display text-sm font-bold text-stamp">
            Launching soon
          </span>
        </div>

        <div className="flex-1 px-4 pb-5 pt-4">
          <h3 className="line-clamp-2 font-display text-xl font-extrabold leading-tight text-ink">{course.title}</h3>
          <p className="mt-2 line-clamp-2 text-[0.95rem] text-ink-soft">{course.description}</p>
          {META(course) && <p className="mt-3 text-sm font-semibold text-ink">{META(course)}</p>}
        </div>

        <div className="relative flex h-18 items-center justify-between bg-pen-100 px-4">
          <span className="absolute inset-x-4 top-0 border-t-2 border-dashed border-ink/30" aria-hidden="true" />
          <div>
            <p className="text-sm font-semibold text-ink-soft">Fee</p>
            <p className="font-display text-xl font-extrabold leading-none text-ink">{formatINR(course.price)}</p>
          </div>
          <span className="text-sm font-semibold text-ink-soft">Opens soon</span>
        </div>
      </article>
    </div>
  );
}