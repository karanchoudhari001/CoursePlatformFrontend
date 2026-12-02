import { Link, useNavigate } from 'react-router-dom';
import { useAdminListCoursesQuery, useAdminDeleteCourseMutation } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
import { formatINR } from '../../utils/formatters';
import Loader from '../shared/Loader';
import toast from 'react-hot-toast';
import { Edit, Trash2 } from 'lucide-react';

export default function AdminCourses() {
  const { data: courses, isLoading } = useAdminListCoursesQuery();
  const [deleteCourse] = useAdminDeleteCourseMutation();
  const navigate = useNavigate();

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this course?')) {
      try {
        await deleteCourse(id).unwrap();
        toast.success('Course deleted');
      } catch (err) {
        toast.error(err?.data?.message || 'Failed to delete');
      }
    }
  };

  if (isLoading) return <Loader label="Loading admin courses..." />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">Manage Courses</h1>
          <p className="mt-2 text-ink-soft">Add, edit or remove courses from the platform.</p>
        </div>
        <Link to="/admin/courses/new" className="rounded-md bg-pen px-5 py-2.5 font-display font-bold text-white transition-colors hover:bg-pen-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen">
          + Create course
        </Link>
      </div>

      <div className="overflow-hidden rounded-md border-2 border-ink bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-ink">
            <thead className="bg-ink font-display font-bold text-white">
              <tr>
                <th className="px-4 py-4">Course</th>
                <th className="px-4 py-4">Category</th>
                <th className="px-4 py-4">Price</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {courses?.map((course) => (
                <tr key={course._id} className="hover:bg-pen-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <img src={course.thumbnailUrl} alt="" className="h-10 w-16 rounded object-cover border border-rule" />
                      <span className="font-semibold text-ink line-clamp-1">{course.title}</span>
                    </div>
                  </td>
                  <td className="px-4 py-4">{course.category}</td>
                  <td className="px-4 py-4 font-display font-bold">{formatINR(course.price)}</td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button onClick={() => navigate(`/admin/courses/${course._id}/edit`)} className="rounded-md border-2 border-ink px-2.5 py-1 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white" title="Edit">
                        <Edit className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(course._id)} className="rounded-md border-2 border-stamp px-2.5 py-1 text-sm font-semibold text-stamp transition-colors hover:bg-stamp hover:text-white" title="Delete">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}


// import { Link } from 'react-router-dom';
// import { useAdminListCoursesQuery, useAdminDeleteCourseMutation } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
// import { formatINR } from '../../utils/formatters';
// import Loader from '../shared/Loader';
// import toast from 'react-hot-toast';

// export default function AdminCourses() {
//   const { data: courses, isLoading } = useAdminListCoursesQuery();
//   const [deleteCourse] = useAdminDeleteCourseMutation();

//   const handleDelete = async (id) => {
//     if (window.confirm('Are you sure you want to delete this course?')) {
//       try {
//         await deleteCourse(id).unwrap();
//         toast.success('Course deleted');
//       } catch (err) {
//         toast.error(err?.data?.message || 'Failed to delete');
//       }
//     }
//   };

//   if (isLoading) return <Loader label="Loading admin courses..." />;

//   return (
//     <div className="p-6 max-w-6xl mx-auto">
//       <div className="flex items-center justify-between mb-6">
//         <h1 className="text-2xl font-bold text-slate-800">Manage Courses</h1>
//         <Link
//           to="/admin/courses/new"
//           className="rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
//         >
//           + Add New Course
//         </Link>
//       </div>

//       <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
//         <table className="w-full text-left text-sm text-slate-600">
//           <thead className="bg-slate-50 text-xs uppercase text-slate-500">
//             <tr>
//               <th className="px-6 py-4">Course</th>
//               <th className="px-6 py-4">Price</th>
//               <th className="px-6 py-4">Category</th>
//               <th className="px-6 py-4 text-right">Actions</th>
//             </tr>
//           </thead>
//           <tbody className="divide-y divide-slate-200">
//             {courses?.map((course) => (
//               <tr key={course._id} className="hover:bg-slate-50">
//                 <td className="px-6 py-4">
//                   <div className="flex items-center gap-3">
//                     <img src={course.thumbnailUrl} alt="" className="h-10 w-16 rounded object-cover" />
//                     <span className="font-medium text-slate-900">{course.title}</span>
//                   </div>
//                 </td>
//                 <td className="px-6 py-4">{formatINR(course.price)}</td>
//                 <td className="px-6 py-4">{course.category}</td>
//                 <td className="px-6 py-4 text-right">
//                   <button
//                     onClick={() => handleDelete(course._id)}
//                     className="text-red-600 hover:underline"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {courses?.length === 0 && (
//               <tr>
//                 <td colSpan="4" className="px-6 py-10 text-center text-slate-500">
//                   No courses found. Add one!
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }