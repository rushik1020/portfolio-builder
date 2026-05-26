import Link from 'next/link';
import { sampleUsers } from '@/lib/mock-data';

const metrics = [
  { label: 'Users', value: sampleUsers.length },
  { label: 'Portfolios created', value: sampleUsers.length },
  { label: 'Top role', value: 'AI Product Designer' }
];

export function AdminDashboard() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Admin portal</p>
          <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Portfolio owner dashboard</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300 sm:text-base">
            Monitor users, publication status, and deployment links from a single admin view.
          </p>
        </div>
        <div className="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">Mock data</div>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {metrics.map((metric) => (
          <div key={metric.label} className="glass-panel rounded-[24px] p-5">
            <p className="text-sm text-slate-300">{metric.label}</p>
            <p className="mt-3 text-3xl font-semibold text-white">{metric.value}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 glass-panel rounded-[26px] p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">User management</p>
            <h2 className="mt-2 text-xl font-semibold text-white">Search, filter, and inspect portfolios</h2>
          </div>
          <input
            aria-label="Search users"
            className="w-full rounded-2xl border border-white/10 bg-slate-950/70 px-4 py-3 text-sm text-white sm:max-w-sm"
            placeholder="Search by name, role, or email"
          />
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="min-w-full text-left text-sm text-slate-100">
            <thead>
              <tr className="border-b border-white/10 text-slate-300">
                <th className="pb-3">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Last active</th>
                <th className="pb-3">Portfolio URL</th>
              </tr>
            </thead>
            <tbody>
              {sampleUsers.map((user) => (
                <tr key={user.id} className="border-b border-white/5">
                  <td className="py-3 font-semibold text-white">{user.name}</td>
                  <td className="py-3">{user.email}</td>
                  <td className="py-3">{user.role}</td>
                  <td className="py-3">{user.lastActiveAt}</td>
                  <td className="py-3">
                    <Link href={`/u/${user.id}`} className="text-cyan-200 hover:text-cyan-100">
                      /u/{user.id}
                    </Link>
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