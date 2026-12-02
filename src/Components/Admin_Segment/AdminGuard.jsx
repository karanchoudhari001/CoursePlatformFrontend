import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectIsAdmin, selectInitialized } from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authSlice';

export default function AdminGuard({ children }) {
  const isAdmin = useSelector(selectIsAdmin);
  const initialized = useSelector(selectInitialized);

  if (!initialized) return null;
  if (!isAdmin) return <Navigate to="/" replace />;

  return children;
}