import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAdminCreateCourseMutation, useAdminUpdateCourseMutation, useGetCourseQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
import toast from 'react-hot-toast';

export default function AdminCourseForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // If id exists, it's edit mode
  const isEdit = !!id;

  const { data: existingCourse, isLoading: loadingCourse } = useGetCourseQuery(id, { skip: !isEdit });
  
  const [createCourse, { isLoading: isCreating }] = useAdminCreateCourseMutation();
  const [updateCourse, { isLoading: isUpdating }] = useAdminUpdateCourseMutation();
  const isLoading = isCreating || isUpdating;

  const [formData, setFormData] = useState({
    title: '', description: '', price: '', category: '', level: 'beginner', duration: '',
  });
  const [files, setFiles] = useState({ thumbnail: null, demoVideo: null, fullVideo: null });

  // Populate form if edit mode
  useEffect(() => {
    if (isEdit && existingCourse) {
      setFormData({
        title: existingCourse.title || '',
        description: existingCourse.description || '',
        price: existingCourse.price || '',
        category: existingCourse.category || '',
        level: existingCourse.level || 'beginner',
        duration: existingCourse.duration || '',
      });
    }
  }, [isEdit, existingCourse]);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
  const handleFileChange = (e) => setFiles({ ...files, [e.target.name]: e.target.files[0] });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // In create mode, all files are required. In edit mode, files are optional (only replace if selected).
    if (!isEdit && (!files.thumbnail || !files.demoVideo || !files.fullVideo)) {
      return toast.error('Please select Thumbnail, Demo Video and Full Video.');
    }

    const data = new FormData();
    Object.keys(formData).forEach((key) => data.append(key, formData[key]));
    
    if (files.thumbnail) data.append('thumbnail', files.thumbnail);
    if (files.demoVideo) data.append('demoVideo', files.demoVideo);
    if (files.fullVideo) data.append('fullVideo', files.fullVideo);

    try {
      if (isEdit) {
        await updateCourse({ id, formData: data }).unwrap();
        toast.success('Course updated successfully');
      } else {
        await createCourse(data).unwrap();
        toast.success('Course created successfully');
      }
      navigate('/admin/courses');
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to save course');
    }
  };

  if (isEdit && loadingCourse) return <div className="p-10 text-center">Loading course data...</div>;

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink mb-6">
        {isEdit ? 'Edit Course' : 'Create New Course'}
      </h1>
      
      <form onSubmit={handleSubmit} className="space-y-5 rounded-md border-2 border-ink bg-white p-6">
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-ink">Title</label>
          <input required name="title" value={formData.title} onChange={handleChange} className="h-13 w-full rounded-md border-2 border-ink bg-white px-4 text-base text-ink focus:outline-3 focus:outline-offset-2 focus:outline-pen" />
        </div>
        
        <div>
          <label className="mb-1.5 block text-sm font-semibold text-ink">Description</label>
          <textarea required name="description" value={formData.description} onChange={handleChange} rows="3" className="w-full rounded-md border-2 border-ink bg-white px-4 py-3 text-base text-ink focus:outline-3 focus:outline-offset-2 focus:outline-pen" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink">Price (INR)</label>
            <input required type="number" name="price" value={formData.price} onChange={handleChange} className="h-13 w-full rounded-md border-2 border-ink bg-white px-4 text-base text-ink focus:outline-3 focus:outline-offset-2 focus:outline-pen" />
          </div>
          <div>
            <label className="mb-1.5 block text-sm font-semibold text-ink">Category</label>
            <input required name="category" value={formData.category} onChange={handleChange} className="h-13 w-full rounded-md border-2 border-ink bg-white px-4 text-base text-ink focus:outline-3 focus:outline-offset-2 focus:outline-pen" />
          </div>
        </div>
        
        <div className="mt-4 border-t border-rule pt-5">
          <h3 className="font-display text-lg font-bold text-ink mb-3">Media Uploads {isEdit && <span className="text-sm font-normal text-ink-soft">(Optional: leave blank to keep existing)</span>}</h3>
          
          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Thumbnail Image</label>
              <input type="file" accept="image/*" name="thumbnail" onChange={handleFileChange} className="block w-full text-sm text-ink-soft file:mr-4 file:rounded-md file:border-2 file:border-ink file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink hover:file:bg-pen-50" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Demo Video</label>
              <input type="file" accept="video/*" name="demoVideo" onChange={handleFileChange} className="block w-full text-sm text-ink-soft file:mr-4 file:rounded-md file:border-2 file:border-ink file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink hover:file:bg-pen-50" />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-ink">Full Video (Private)</label>
              <input type="file" accept="video/*" name="fullVideo" onChange={handleFileChange} className="block w-full text-sm text-ink-soft file:mr-4 file:rounded-md file:border-2 file:border-ink file:bg-white file:px-4 file:py-2 file:text-sm file:font-semibold file:text-ink hover:file:bg-pen-50" />
            </div>
          </div>
        </div>

        <div className="mt-6 flex justify-end gap-3 pt-4 border-t border-rule">
          <button type="button" onClick={() => navigate('/admin/courses')} className="rounded-md border-2 border-ink px-5 py-2.5 font-display font-bold text-ink transition-colors hover:bg-pen-50" disabled={isLoading}>
            Cancel
          </button>
          <button type="submit" disabled={isLoading} className="rounded-md bg-pen px-5 py-2.5 font-display font-bold text-white transition-colors hover:bg-pen-700 disabled:cursor-not-allowed disabled:opacity-60">
            {isLoading ? 'Saving... (Uploading files)' : 'Save course'}
          </button>
        </div>
      </form>
    </div>
  );
}

// import { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { useAdminCreateCourseMutation } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
// import toast from 'react-hot-toast';

// export default function AdminCourseForm() {
//   const navigate = useNavigate();
//   const [createCourse, { isLoading }] = useAdminCreateCourseMutation();

//   const [formData, setFormData] = useState({
//     title: '',
//     description: '',
//     price: '',
//     category: '',
//     level: 'beginner',
//     duration: '',
//   });
//   const [files, setFiles] = useState({
//     thumbnail: null,
//     demoVideo: null,
//     fullVideo: null,
//   });

//   const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
//   const handleFileChange = (e) => setFiles({ ...files, [e.target.name]: e.target.files[0] });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!files.thumbnail || !files.demoVideo || !files.fullVideo) {
//       return toast.error('Please select all 3 files');
//     }

//     const data = new FormData();
//     Object.keys(formData).forEach((key) => data.append(key, formData[key]));
//     data.append('thumbnail', files.thumbnail);
//     data.append('demoVideo', files.demoVideo);
//     data.append('fullVideo', files.fullVideo);

//     try {
//       await createCourse(data).unwrap();
//       toast.success('Course created successfully');
//       navigate('/admin/courses');
//     } catch (err) {
//       toast.error(err?.data?.message || 'Failed to create course');
//     }
//   };

//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <h1 className="text-2xl font-bold text-slate-800 mb-6">Create New Course</h1>
//       <form onSubmit={handleSubmit} className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
//         <div className="grid grid-cols-2 gap-4">
//           <div className="col-span-2">
//             <label className="block text-sm font-medium mb-1">Title</label>
//             <input required name="title" onChange={handleChange} className="w-full rounded border p-2" />
//           </div>
//           <div className="col-span-2">
//             <label className="block text-sm font-medium mb-1">Description</label>
//             <textarea required name="description" onChange={handleChange} rows="3" className="w-full rounded border p-2" />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">Price (INR)</label>
//             <input required type="number" name="price" onChange={handleChange} className="w-full rounded border p-2" />
//           </div>
//           <div>
//             <label className="block text-sm font-medium mb-1">Category</label>
//             <input required name="category" onChange={handleChange} className="w-full rounded border p-2" />
//           </div>
          
//           <div className="col-span-2 mt-4 border-t pt-4">
//             <h3 className="font-semibold mb-3">Media Uploads</h3>
//             <div className="space-y-3">
//               <div>
//                 <label className="block text-sm text-slate-500 mb-1">Thumbnail Image (Max 5MB)</label>
//                 <input type="file" accept="image/*" name="thumbnail" onChange={handleFileChange} className="text-sm" />
//               </div>
//               <div>
//                 <label className="block text-sm text-slate-500 mb-1">Demo Video (Public)</label>
//                 <input type="file" accept="video/*" name="demoVideo" onChange={handleFileChange} className="text-sm" />
//               </div>
//               <div>
//                 <label className="block text-sm text-slate-500 mb-1">Full Video (Private)</label>
//                 <input type="file" accept="video/*" name="fullVideo" onChange={handleFileChange} className="text-sm" />
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-6 flex justify-end gap-3">
//           <button type="button" onClick={() => navigate('/admin/courses')} className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded">
//             Cancel
//           </button>
//           <button type="submit" disabled={isLoading} className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 disabled:opacity-50">
//             {isLoading ? 'Creating...' : 'Create Course'}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }