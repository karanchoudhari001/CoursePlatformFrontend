import { Link } from 'react-router-dom';
import { formatINR } from '../../utils/formatters';

export default function CourseCard({ course }) {
  return (
    <Link
      to={`/courses/${course._id}`}
      className="group block overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
    >
      <div className="aspect-video overflow-hidden bg-slate-100">
        <img
          src={course.thumbnailUrl}
          alt={course.title}
          className="h-full w-full object-cover transition group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="space-y-1 p-4">
        <h3 className="line-clamp-1 text-base font-semibold text-slate-900">
          {course.title}
        </h3>
        <p className="line-clamp-2 text-sm text-slate-600">{course.description}</p>
        <div className="flex items-center justify-between pt-2">
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
            {course.category}
          </span>
          <span className="font-semibold text-indigo-600">
            {formatINR(course.price)}
          </span>
        </div>
      </div>
    </Link>
  );
}