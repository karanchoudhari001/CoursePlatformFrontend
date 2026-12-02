import { Link } from 'react-router-dom';
import { useListMyCoursesQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
import { formatINR, formatDate } from '../../utils/formatters';
import Loader from '../shared/Loader';

export default function Dashboard() {
  const { data: myCourses, isLoading, isError } = useListMyCoursesQuery();

  if (isLoading) return <Loader label="Loading your courses..." />;
  
  if (isError) {
    return (
      <div className="mx-auto max-w-5xl px-4 py-10 text-red-600">
        Failed to load your courses. Please try again.
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-bold text-slate-900">My Courses</h1>
      <p className="mt-1 text-slate-600">Access all your purchased courses here.</p>

      {!myCourses || myCourses.length === 0 ? (
        <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-10 text-center">
          <p className="text-slate-500">You haven't purchased any courses yet.</p>
          <Link to="/" className="mt-4 inline-block rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700">
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {myCourses.map((item) => (
            <div key={item.purchaseId} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
              <div className="aspect-video bg-slate-100">
                <img src={item.course.thumbnailUrl} alt={item.course.title} className="h-full w-full object-cover" />
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-slate-900 line-clamp-1">{item.course.title}</h3>
                <p className="mt-1 text-xs text-slate-500">Purchased on {formatDate(item.purchasedAt)}</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm font-medium text-slate-600">Paid: {formatINR(item.amount)}</span>
                  <Link
                    to={`/watch/${item.course._id}`}
                    className="rounded-md bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white hover:bg-indigo-700"
                  >
                    Watch
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}