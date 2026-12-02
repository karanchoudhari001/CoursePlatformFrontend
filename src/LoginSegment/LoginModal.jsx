import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  closeLoginModal,
  selectLoginModal,
} from '../REDUX_FEATURES/REDUX_SLICES/UI_api/uiSlice';
import { setAuth } from '../REDUX_FEATURES/REDUX_SLICES/Auth_api/authSlice';
import { useLoginMutation } from '../REDUX_FEATURES/REDUX_SLICES/Auth_api/authApi';
import toast from 'react-hot-toast';

export default function LoginModal() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loginModalOpen, loginModalMessage } = useSelector(selectLoginModal);
  const [login, { isLoading }] = useLoginMutation();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  if (!loginModalOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await login({ email, password }).unwrap();
      dispatch(
        setAuth({ user: res.data.user, accessToken: res.data.accessToken })
      );
      dispatch(closeLoginModal());
      setEmail('');
      setPassword('');
      toast.success('Logged in');
    } catch (err) {
      toast.error(err?.data?.message || 'Login failed');
    }
  };

  const goToRegister = () => {
    dispatch(closeLoginModal());
    navigate('/register');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <div className="mb-4 flex items-start justify-between">
          <div>
            <h2 className="text-lg font-semibold">Login to continue</h2>
            {loginModalMessage && (
              <p className="mt-1 text-sm text-slate-500">{loginModalMessage}</p>
            )}
          </div>
          <button
            onClick={() => dispatch(closeLoginModal())}
            className="text-slate-400 hover:text-slate-700"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-md bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700 disabled:opacity-60"
          >
            {isLoading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="mt-4 flex flex-col gap-2 text-sm">
          <button
            disabled
            className="w-full rounded-md border border-slate-200 px-4 py-2 text-slate-400"
            title="Coming soon"
          >
            Continue with Google (coming soon)
          </button>
          <p className="text-center text-slate-500">
            No account?{' '}
            <button
              onClick={goToRegister}
              className="font-medium text-indigo-600 hover:underline"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}