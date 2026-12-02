// Drop-in replacement for Components/pages/Home.jsx
import { useMemo, useState } from 'react';
import { useListCoursesQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
import { DUMMY_COURSES } from '../../constants/dummyCourses';

import Hero from '../Home/Hero';
import PromiseStrip from '../Home/PromiseStrip';
import CategoryFilter from '../Home/CategoryFilter';
import CourseGrid from '../Home/CourseGrid';
import WhyUs from '../Home/WhyUs';
import HowItWorks from '../Home/HowItWorks';
import Testimonials from '../Home/Testimonials';
import FAQ from '../Home/FAQ';
import CTABanner from '../Home/CTABanner';
import Footer from '../Common/Footer';

export default function Home() {
  const { data: apiCourses = [], isLoading, error } = useListCoursesQuery();
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  // Real courses first, placeholders after
  const all = useMemo(() => [...apiCourses, ...DUMMY_COURSES], [apiCourses]);
  const categories = useMemo(() => ['All', ...new Set(all.map((c) => c.category))], [all]);
  const counts = useMemo(
    () => all.reduce((m, c) => ({ ...m, [c.category]: (m[c.category] || 0) + 1 }), { All: all.length }),
    [all]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return all.filter(
      (c) =>
        (category === 'All' || c.category === category) &&
        (!q || `${c.title} ${c.category} ${c.description}`.toLowerCase().includes(q))
    );
  }, [all, category, search]);

  const reset = () => { setCategory('All'); setSearch(''); };

  return (
    <>
      <Hero search={search} onSearch={setSearch} course={apiCourses[0]} />
      <PromiseStrip />

      <section id="courses" className="border-b-2 border-ink bg-pen-50">
        <div className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 md:pt-20">
          <h2 className="font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">
            Choose your programme
          </h2>
          <p className="mb-8 mt-2 max-w-xl text-ink-soft">
            Courses marked Available now open to a free demo. The rest are launching soon.
          </p>
          <CategoryFilter categories={categories} active={category} onChange={setCategory} counts={counts} />
          <div className="pt-12">
            <CourseGrid courses={filtered} loading={isLoading} error={error} onReset={reset} />
          </div>
        </div>
      </section>

      <WhyUs />
      <HowItWorks />
      <Testimonials />
      <FAQ />
      <CTABanner />
      <Footer />
    </>
  );
}

// import { useListCoursesQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
// import CourseCard from '../shared/CourseCard';
// import Loader from '../shared/Loader';

// export default function Home() {
//   const { data: courses, isLoading, isError, error } = useListCoursesQuery();

//   return (
//     <main className="mx-auto max-w-6xl px-4 py-10">
//       <div className="mb-8">
//         <h1 className="text-3xl font-bold text-slate-900">Explore Courses</h1>
//         <p className="mt-2 text-slate-600">
//           Learn from expert-led programs. Watch the demo, unlock full access.
//         </p>
//       </div>

//       {isLoading && <Loader label="Loading courses..." />}
//       {isError && (
//         <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
//           Failed to load courses: {error?.data?.message || 'Try again'}
//         </div>
//       )}

//       {courses && courses.length === 0 && (
//         <div className="rounded-md border border-dashed border-slate-300 p-10 text-center text-slate-500">
//           No courses available yet.
//         </div>
//       )}

//       {courses && courses.length > 0 && (
//         <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
//           {courses.map((c) => (
//             <CourseCard key={c._id} course={c} />
//           ))}
//         </div>
//       )}
//     </main>
//   );
// }