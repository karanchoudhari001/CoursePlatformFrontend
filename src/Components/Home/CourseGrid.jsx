import CourseTile from './CourseTile';

function Skeleton() {
  return <div className="ticket h-96 animate-pulse bg-white [--cut:4.5rem]" />;
}

const gridCls = 'grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3';

// Section wrapper (id, background, heading) lives in Home so the filter tabs can sit above the grid.
export default function CourseGrid({ courses = [], loading = false, error = null, onReset }) {
  return (
    <div>
      {error && (
        <div role="alert" className="mb-8 rounded-md border-2 border-stamp bg-white p-4 text-[0.95rem] text-ink">
          Live courses did not load: {error?.data?.message || 'check your connection and refresh the page.'}
          {' '}The courses below are placeholders.
        </div>
      )}

      {loading ? (
        <div className={gridCls}>
          {Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} />)}
        </div>
      ) : courses.length === 0 ? (
        <div className="rounded-md border-2 border-dashed border-ink/40 bg-white p-12 text-center">
          <p className="font-display text-xl font-extrabold text-ink">No course matches that search</p>
          <p className="mt-1 text-ink-soft">Clear the filters to see every programme.</p>
          {onReset && (
            <button
              onClick={onReset}
              className="mt-6 rounded-md bg-pen px-5 py-2.5 font-display font-bold text-white hover:bg-pen-700"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className={gridCls}>
          {courses.map((c) => <CourseTile key={c._id} course={c} />)}
        </div>
      )}
    </div>
  );
}