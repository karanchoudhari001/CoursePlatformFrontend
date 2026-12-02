import { useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Toaster } from 'react-hot-toast';

import {
  setAuth,
  setAccessToken,
  clearAuth,
  selectIsAuthenticated,
  selectInitialized,
} from './REDUX_FEATURES/REDUX_SLICES/Auth_api/authSlice';
import {
  bindAuthTokenHandlers,
} from './SERVICES/axiosInstance';
import { useRefreshMutation } from './REDUX_FEATURES/REDUX_SLICES/Auth_api/authApi';

import Navbar from './Components/Common/Navbar';
import LoginModal from './LoginSegment/LoginModal';
import ProtectedRoute from './LoginSegment/ProtectedRoute';

import Home from './Components/pages/Home';
import CourseDetail from './Components/pages/CourseDetail';
import Login from './LoginSegment/Login';
import Register from './LoginSegment/Register';
import Dashboard from './Components/pages/Dashboard';
import Watch from './Components/pages/Watch';


import AdminGuard from './Components/Admin_Segment/AdminGuard';
import AdminCourses from './Components/Admin_Segment/AdminCourses';
import AdminCourseForm from './Components/Admin_Segment/AdminCourseForm';
import AdminUsers from './Components/Admin_Segment/AdminUsers';

function AuthBootstrap({ children }) {
  const dispatch = useDispatch();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const initialized = useSelector(selectInitialized);
  const [refresh] = useRefreshMutation();

  // Bind token handlers for axios
  useEffect(() => {
    bindAuthTokenHandlers({
      getToken: () => window.__reduxAccessToken || null,
      setToken: (t) => {
        window.__reduxAccessToken = t;
        dispatch(setAccessToken(t));
      },
      onAuthFailure: () => {
        window.__reduxAccessToken = null;
        dispatch(clearAuth());
      },
    });
  }, [dispatch]);

  // Sync redux token into window (so axios interceptor can read)
  const storeToken = () => window.__reduxAccessToken || null;
  if (isAuthenticated && !storeToken()) {
    // We'll do this via a sync in App main tree below
  }

  // On mount, try to refresh session
  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await refresh().unwrap();
        if (!cancelled && res?.data?.accessToken) {
          window.__reduxAccessToken = res.data.accessToken;
          dispatch(
            setAuth({
              user: res.data.user,
              accessToken: res.data.accessToken,
            })
          );
        }
      } catch {
        if (!cancelled) dispatch(clearAuth());
      }
    })();
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!initialized) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-slate-300 border-t-indigo-600" />
      </div>
    );
  }

  return children;
}

// Keeps window.__reduxAccessToken in sync with redux (single source of truth)
function TokenSync() {
  const accessToken = useSelector((s) => s.auth.accessToken);
  useEffect(() => {
    window.__reduxAccessToken = accessToken;
  }, [accessToken]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <TokenSync />
      <AuthBootstrap>
        <Navbar />
        <LoginModal />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses/:id" element={<CourseDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/watch/:courseId"
            element={
              <ProtectedRoute>
                <Watch />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<div className="p-10 text-center">404</div>} />

          <Route
          path="/admin/courses"
          element={
            <AdminGuard>
              <AdminCourses />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/courses/new"
          element={
            <AdminGuard>
              <AdminCourseForm />
            </AdminGuard>
          }
        />
           <Route
          path="/admin/users"
          element={
            <AdminGuard>
              <AdminUsers />
            </AdminGuard>
          }
        />
        <Route
          path="/admin/courses/:id/edit"
          element={
            <AdminGuard>
              <AdminCourseForm />
            </AdminGuard>
          }
        />
        </Routes>
        <Toaster position="top-right" />
      </AuthBootstrap>
    </BrowserRouter>
  );
}