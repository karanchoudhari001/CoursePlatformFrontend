import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/formatters';
import { Play } from 'lucide-react';

export default function FeaturedCourse({ course }) {
  if (!course) return null;

  return (
    <section className="mx-auto max-w-6xl px-4 pb-4 sm:px-6">
      <div className="grid overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-2">
        <div className="relative aspect-video bg-paper md:aspect-auto md:min-h-72">
          <img
            src={course.thumbnailUrl}
            alt={course.title}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <span className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-ink/85 px-2.5 py-1 text-xs font-medium text-white">
            <Play fill="currentColor" className="h-3 w-3" /> Demo available
          </span>
        </div>

        <div className="flex flex-col justify-center p-6 sm:p-8">
          <span className="w-fit rounded-md bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
            Available now
          </span>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
            {course.title}
          </h2>
          <p className="mt-3 line-clamp-3 text-ink-soft">{course.description}</p>

          <dl className="mt-5 flex gap-8 text-sm">
            <div>
              <dt className="text-ink-soft">Category</dt>
              <dd className="font-medium text-ink">{course.category}</dd>
            </div>
            {course.duration && (
              <div>
                <dt className="text-ink-soft">Duration</dt>
                <dd className="font-medium text-ink">{course.duration}</dd>
              </div>
            )}
            {course.level && (
              <div>
                <dt className="text-ink-soft">Level</dt>
                <dd className="font-medium capitalize text-ink">{course.level}</dd>
              </div>
            )}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <span className="font-display text-3xl font-bold text-ink">{formatINR(course.price)}</span>
            <Link
              to={`/courses/${course._id}`}
              className="rounded-lg bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-600"
            >
              Watch demo and enrol
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}