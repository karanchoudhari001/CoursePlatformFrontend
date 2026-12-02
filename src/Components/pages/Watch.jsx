import { useParams, Link } from 'react-router-dom';
import { useGetFullVideoQuery, useGetCourseQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
import Loader from '../shared/Loader';

export default function Watch() {
  const { courseId } = useParams();

  const { data: course } = useGetCourseQuery(courseId);
  
  // RTK Query will automatically fetch the signed URL on mount
  const { data: videoData, isLoading, isError, error, refetch } = useGetFullVideoQuery(courseId);

  if (isLoading) return <Loader label="Loading secure video..." />;

  if (isError) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 text-center">
        <div className="rounded-md bg-red-50 p-6 text-red-700">
          <h2 className="text-lg font-bold mb-2">Access Denied</h2>
          <p>{error?.data?.message || 'You do not have permission to view this video, or an error occurred.'}</p>
        </div>
        <Link to={`/courses/${courseId}`} className="mt-6 inline-block text-indigo-600 hover:underline">
          ← Go back to course page
        </Link>
      </div>
    );
  }

  if (!videoData?.url) {
    return <div className="p-10 text-center">No video available.</div>;
  }

  return (
    <main className="mx-auto max-w-5xl px-4 py-6">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <Link to="/dashboard" className="text-sm text-slate-500 hover:text-indigo-600">
            ← Back to Dashboard
          </Link>
          <h1 className="mt-2 text-xl font-bold text-slate-900">{course?.title || 'Course Video'}</h1>
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200 bg-black shadow-md">
      <video
          src={videoData.url}
          controls
          autoPlay
          controlsList="nodownload noremoteplayback"
          disablePictureInPicture
          onContextMenu={(e) => e.preventDefault()} // <-- Right click block
          className="aspect-video w-full"
          onError={() => refetch()}
        />
      </div>
      
      <p className="mt-4 text-xs text-slate-500 text-center">
        Secure stream • Link expires in {Math.floor(videoData.expiresInSeconds / 60)} minutes
      </p>
    </main>
  );
}