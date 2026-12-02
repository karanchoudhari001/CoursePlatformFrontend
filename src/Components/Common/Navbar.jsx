import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Menu, Ticket, X } from 'lucide-react';
import toast from 'react-hot-toast';
import {
  selectIsAuthenticated,
  selectIsAdmin,
  selectUser,
  clearAuth,
} from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authSlice';
import { useLogoutMutation } from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authApi';
import { openLoginModal } from '../../REDUX_FEATURES/REDUX_SLICES/UI_api/uiSlice';

const NAV_LINKS = [
  { label: 'Courses', href: '/#courses' },
  { label: 'Compare', href: '/#why-us' },
  { label: 'How it works', href: '/#how-it-works' },
  { label: 'FAQ', href: '/#faq' },
];

const linkCls =
  'text-[0.95rem] font-semibold text-ink underline decoration-transparent decoration-4 underline-offset-[7px] transition-colors hover:decoration-marker focus-visible:decoration-marker';
const focusCls = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pen';

export default function Navbar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isAdmin = useSelector(selectIsAdmin);
  const user = useSelector(selectUser);
  const [logout] = useLogoutMutation();
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  const handleLogout = async () => {
    try {
      await logout().unwrap();
    } catch {
      // server session may already be gone
    }
    dispatch(clearAuth());
    toast.success('Logged out');
    close();
    navigate('/');
  };

  const handleLogin = () => {
    close();
    dispatch(openLoginModal({}));
  };

  const initial = (user?.name || user?.email || '?').charAt(0).toUpperCase();
  const accountHref = isAdmin ? '/admin/courses' : '/dashboard';
  const accountLabel = isAdmin ? 'Admin panel' : 'My courses';

  return (
    <header className="sticky top-0 z-40 border-b-2 border-ink bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" onClick={close} className={`flex items-center gap-2 ${focusCls}`}>
          <Ticket className="h-6 w-6 -rotate-12 text-pen" strokeWidth={2.2} />
          <span className="font-display text-xl font-extrabold tracking-tight text-ink">
            CoursePlatform
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {NAV_LINKS.map((l) => (
            <a key={l.href} href={l.href} className={linkCls}>{l.label}</a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          {isAuthenticated ? (
            <>
              <Link to={accountHref} className={linkCls}>{accountLabel}</Link>
              <span
                title={user?.name}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-marker font-display font-bold text-ink"
              >
                {initial}
              </span>
              <button
                onClick={handleLogout}
                className={`rounded-md border-2 border-ink px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-white ${focusCls}`}
              >
                Log out
              </button>
            </>
          ) : (
            <>
              <button onClick={handleLogin} className={`${linkCls} ${focusCls}`}>Log in</button>
              <Link
                to="/register"
                className={`rounded-md bg-pen px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-pen-700 ${focusCls}`}
              >
                Create account
              </Link>
            </>
          )}
        </div>

        <button
          className={`rounded-md p-2 text-ink md:hidden ${focusCls}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t-2 border-ink bg-white md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col px-4 sm:px-6" aria-label="Mobile">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={close}
                className="border-b border-rule py-3.5 font-display text-lg font-bold text-ink"
              >
                {l.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 py-5">
              {isAuthenticated ? (
                <>
                  <Link
                    to={accountHref}
                    onClick={close}
                    className="rounded-md bg-pen px-4 py-3 text-center font-bold text-white"
                  >
                    {accountLabel}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="rounded-md border-2 border-ink px-4 py-2.5 font-semibold text-ink"
                  >
                    Log out
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/register"
                    onClick={close}
                    className="rounded-md bg-pen px-4 py-3 text-center font-bold text-white"
                  >
                    Create account
                  </Link>
                  <button
                    onClick={handleLogin}
                    className="rounded-md border-2 border-ink px-4 py-2.5 font-semibold text-ink"
                  >
                    Log in
                  </button>
                </>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

// import { Link, useNavigate } from 'react-router-dom';
// import { useDispatch, useSelector } from 'react-redux';
// import {
//   selectIsAuthenticated,
//   selectIsAdmin,
//   selectUser,
//   clearAuth,
// } from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authSlice';
// import { useLogoutMutation } from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authApi';
// import { openLoginModal } from '../../REDUX_FEATURES/REDUX_SLICES/UI_api/uiSlice';

// import toast from 'react-hot-toast';

// export default function Navbar() {
//   const dispatch = useDispatch();
//   const navigate = useNavigate();
//   const isAuthenticated = useSelector(selectIsAuthenticated);
//   const isAdmin = useSelector(selectIsAdmin);
//   const user = useSelector(selectUser);

//   const [logout] = useLogoutMutation();

//   const handleLogout = async () => {
//     try {
//       await logout().unwrap();
//     } catch {
//       // ignore
//     }
//     dispatch(clearAuth());
//     toast.success('Logged out');
//     navigate('/');
//   };

//   return (
//     <header className="border-b border-slate-200 bg-white">
//       <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
//         <Link to="/" className="text-lg font-semibold text-indigo-600">
//           CoursePlatform
//         </Link>
//         <nav className="flex items-center gap-4 text-sm">
//           <Link to="/" className="text-slate-700 hover:text-indigo-600">
//             Courses
//           </Link>
//           {isAuthenticated && !isAdmin && (
//             <Link to="/dashboard" className="text-slate-700 hover:text-indigo-600">
//               My Courses
//             </Link>
//           )}
//           {isAuthenticated && isAdmin && (
//             <Link to="/admin/courses" className="text-slate-700 hover:text-indigo-600">
//               Admin
//             </Link>
//           )}
//           {isAuthenticated ? (
//             <div className="flex items-center gap-2">
//               <span className="text-slate-500">{user?.name}</span>
//               <button
//                 onClick={handleLogout}
//                 className="rounded-md bg-slate-100 px-3 py-1.5 text-slate-700 hover:bg-slate-200"
//               >
//                 Logout
//               </button>
//             </div>
//           ) : (
//             <>
//               <button
//                 onClick={() => dispatch(openLoginModal({}))}
//                 className="rounded-md px-3 py-1.5 text-slate-700 hover:bg-slate-100"
//               >
//                 Login
//               </button>
//               <Link
//                 to="/register"
//                 className="rounded-md bg-indigo-600 px-3 py-1.5 text-white hover:bg-indigo-700"
//               >
//                 Sign up
//               </Link>
//             </>
//           )}
//         </nav>
//       </div>
//     </header>
//   );
// }