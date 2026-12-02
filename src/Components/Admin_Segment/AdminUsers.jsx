import { useListUsersQuery } from '../../REDUX_FEATURES/REDUX_SLICES/Auth_api/authApi';
import { formatDate } from '../../utils/formatters';
import { User, Mail, Shield } from 'lucide-react';
import Loader from '../shared/Loader';

export default function AdminUsers() {
  const { data: users, isLoading } = useListUsersQuery();

  if (isLoading) return <Loader label="Loading users..." />;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="mb-6">
        <h1 className="text-balance font-display text-[clamp(1.9rem,4vw,2.75rem)] font-extrabold leading-tight tracking-tight text-ink">
          Registered Users
        </h1>
        <p className="mt-2 text-ink-soft">All students and admins registered on the platform.</p>
      </div>

      <div className="overflow-hidden rounded-md border-2 border-ink bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-ink">
            <thead className="bg-ink font-display font-bold text-white">
              <tr>
                <th className="px-4 py-4">User</th>
                <th className="px-4 py-4">Role</th>
                <th className="px-4 py-4">Joined</th>
                <th className="px-4 py-4 text-center">Courses Bought</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-rule">
              {users?.map((u) => (
                <tr key={u._id} className="hover:bg-pen-50 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-marker font-display font-bold text-ink">
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <div className="font-semibold text-ink">{u.name}</div>
                        <div className="text-ink-soft">{u.email}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ${u.role === 'admin' ? 'bg-pen text-white' : 'bg-pen-100 text-ink'}`}>
                      {u.role === 'admin' ? <Shield className="h-3 w-3" /> : <User className="h-3 w-3" />}
                      {u.role}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-ink-soft">{formatDate(u.createdAt)}</td>
                  <td className="px-4 py-4 text-center font-display font-bold text-ink">
                    {u.purchaseCount}
                  </td>
                </tr>
              ))}
              {users?.length === 0 && (
                <tr>
                  <td colSpan="4" className="px-4 py-10 text-center text-ink-soft">No users found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}