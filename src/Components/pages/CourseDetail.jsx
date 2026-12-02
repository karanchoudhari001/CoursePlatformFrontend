import { useParams, Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useGetCourseQuery, useListMyCoursesQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Course_api/courseApi';
import { useCreateOrderMutation, useVerifyPaymentMutation } from '../../REDUX_FEATURES/REDUX_SLICES/Payment_api/paymentApi';
import { selectIsAuthenticated, selectUser } from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authSlice';
import { openLoginModal } from '../../REDUX_FEATURES/REDUX_SLICES/UI_api/uiSlice';
import { formatINR } from '../../utils/formatters';
import { RAZORPAY_KEY_ID } from '../../constants';
import Loader from '../shared/Loader';
import toast from 'react-hot-toast';
import { useState } from 'react';

export default function CourseDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const user = useSelector(selectUser);

  const [isProcessing, setIsProcessing] = useState(false);

  const { data: course, isLoading, isError, error } = useGetCourseQuery(id);
  
  // Check if user already owns this course
  const { data: myCourses } = useListMyCoursesQuery(undefined, {
    skip: !isAuthenticated,
  });
  
  const [createOrder] = useCreateOrderMutation();
  const [verifyPayment] = useVerifyPaymentMutation();

  const isPurchased = myCourses?.some((c) => c.course?._id === id);

  if (isLoading) return <Loader label="Loading course..." />;
  if (isError || !course) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <div className="rounded-md bg-red-50 p-4 text-sm text-red-700">
          Failed to load course: {error?.data?.message || 'Not found'}
        </div>
        <Link to="/" className="mt-4 inline-block text-indigo-600">
          ← Back to courses
        </Link>
      </div>
    );
  }

  const handleBuy = async () => {
    if (!isAuthenticated) {
      dispatch(openLoginModal({ message: 'Login required to purchase this course.' }));
      return;
    }

    try {
      setIsProcessing(true);
      const res = await createOrder({ courseId: course._id }).unwrap();
      
      const options = {
        key: RAZORPAY_KEY_ID,
        amount: res.amount,
        currency: res.currency,
        name: 'Course Platform',
        description: `Purchase: ${course.title}`,
        order_id: res.orderId,
        prefill: {
          name: user?.name,
          email: user?.email,
        },
        theme: { color: '#4f46e5' }, // indigo-600
        handler: async function (response) {
          try {
            await verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              courseId: course._id,
            }).unwrap();
            
            toast.success('Payment successful! Course unlocked.');
            navigate('/dashboard');
          } catch (err) {
            toast.error(err?.data?.message || 'Payment verification failed');
          }
        },
        modal: {
          ondismiss: function () {
            setIsProcessing(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', function (response) {
        toast.error('Payment failed: ' + response.error.description);
        setIsProcessing(false);
      });
      rzp.open();
    } catch (err) {
      toast.error(err?.data?.message || 'Failed to create order');
      setIsProcessing(false);
    }
  };

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Link to="/" className="mb-6 inline-block text-sm text-slate-600 hover:text-indigo-600">
        ← Back to courses
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <div className="aspect-video overflow-hidden rounded-xl bg-black">
            <video
              src={course.demoVideoUrl}
              controls
              className="h-full w-full"
              poster={course.thumbnailUrl}
            />
          </div>
          <div className="mt-6">
            <h1 className="text-2xl font-bold text-slate-900">{course.title}</h1>
            <div className="mt-2 flex items-center gap-3 text-sm text-slate-500">
              <span className="rounded-full bg-slate-100 px-2 py-0.5">
                {course.category}
              </span>
              <span>{course.level}</span>
              {course.duration && <span>{course.duration}</span>}
            </div>
            <p className="mt-4 whitespace-pre-line text-slate-700">
              {course.description}
            </p>
            <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-800">
              🔒 This is the demo video. Purchase to unlock the full course.
            </p>
          </div>
        </div>

        <aside className="lg:col-span-1">
          <div className="sticky top-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="text-3xl font-bold text-indigo-600">
              {formatINR(course.price)}
            </div>
            <p className="mt-1 text-sm text-slate-500">One-time payment</p>
            
            {isPurchased ? (
              <Link
                to={`/watch/${course._id}`}
                className="mt-4 block w-full rounded-md bg-green-600 px-4 py-3 text-center font-medium text-white hover:bg-green-700"
              >
                Watch Now
              </Link>
            ) : (
              <button
                onClick={handleBuy}
                disabled={isProcessing}
                className="mt-4 w-full rounded-md bg-indigo-600 px-4 py-3 font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
              >
                {isProcessing ? 'Processing...' : 'Buy now'}
              </button>
            )}

            <ul className="mt-6 space-y-2 text-sm text-slate-600">
              <li>✅ Full video lectures</li>
              <li>✅ Lifetime access</li>
              <li>✅ Learn at your own pace</li>
            </ul>
          </div>
        </aside>
      </div>
    </main>
  );
}