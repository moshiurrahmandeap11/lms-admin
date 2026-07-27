'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import { useQuery } from '@tanstack/react-query';

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['systemStats'],
    queryFn: async () => {
      try {
        const response = await fetch('https://lms.moshiurrahman.online/api/stats', {
          credentials: 'include'
        });
        if (!response.ok) throw new Error('Failed to fetch stats');
        return await response.json();
      } catch (error) {
        // Fallback to dummy data
        return {
          totalStudents: 1250,
          totalRevenue: 45000,
          pendingCourses: 12,
        };
      }
    },
  });

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-8">Dashboard Overview</h1>
        
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0] animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
                <div className="h-8 bg-gray-200 rounded w-3/4"></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0] flex flex-col">
              <span className="text-[#475569] font-medium mb-2">Total Students</span>
              <span className="text-3xl font-bold text-[#0ea5e9]">{stats?.totalStudents?.toLocaleString()}</span>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0] flex flex-col">
              <span className="text-[#475569] font-medium mb-2">Total Revenue</span>
              <span className="text-3xl font-bold text-[#14b8a6]">${stats?.totalRevenue?.toLocaleString()}</span>
            </div>
            
            <div className="bg-white p-6 rounded-lg shadow-sm border border-[#e2e8f0] flex flex-col">
              <span className="text-[#475569] font-medium mb-2">Pending Courses</span>
              <span className="text-3xl font-bold text-[#f59e0b]">{stats?.pendingCourses}</span>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          {/* Detailed Analytics Table */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-[#e2e8f0] overflow-hidden">
            <div className="p-6 border-b border-[#e2e8f0] flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">Recent Enrollments</h2>
              <button className="text-sm font-medium text-sky-600 hover:text-sky-700">View All</button>
            </div>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="p-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Student</th>
                  <th className="p-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Course</th>
                  <th className="p-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Status</th>
                  <th className="p-4 font-semibold text-xs text-slate-500 uppercase tracking-wider">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-4 text-sm font-medium text-slate-900">Sarah Jenkins</td>
                  <td className="p-4 text-sm text-slate-600">IELTS Academic Mastery</td>
                  <td className="p-4"><span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">In Progress</span></td>
                  <td className="p-4 text-sm text-slate-500">Oct 24, 2024</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-4 text-sm font-medium text-slate-900">Michael Chang</td>
                  <td className="p-4 text-sm text-slate-600">Spoken English Pro</td>
                  <td className="p-4"><span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded">In Progress</span></td>
                  <td className="p-4 text-sm text-slate-500">Oct 23, 2024</td>
                </tr>
                <tr className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-4 text-sm font-medium text-slate-900">Elena Rossi</td>
                  <td className="p-4 text-sm text-slate-600">Italian For Beginners</td>
                  <td className="p-4"><span className="bg-sky-100 text-sky-700 text-xs font-bold px-2 py-1 rounded">Completed</span></td>
                  <td className="p-4 text-sm text-slate-500">Oct 22, 2024</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-[#e2e8f0] p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h2>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-sky-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-xs">💰</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-bold text-slate-900 text-sm">New Payment</div>
                    <time className="text-xs font-medium text-slate-500">Just now</time>
                  </div>
                  <div className="text-slate-500 text-sm">$199 from Sarah Jenkins</div>
                </div>
              </div>

              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 group-[.is-active]:bg-teal-500 text-slate-500 group-[.is-active]:text-emerald-50 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-xs">✈️</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-bold text-slate-900 text-sm">Visa Upload</div>
                    <time className="text-xs font-medium text-slate-500">2h ago</time>
                  </div>
                  <div className="text-slate-500 text-sm">Jane Smith uploaded Passport</div>
                </div>
              </div>
              
              <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-slate-100 text-slate-500 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <span className="text-xs">👤</span>
                </div>
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] bg-white p-4 rounded border border-slate-200 shadow">
                  <div className="flex items-center justify-between mb-1">
                    <div className="font-bold text-slate-900 text-sm">New Signup</div>
                    <time className="text-xs font-medium text-slate-500">5h ago</time>
                  </div>
                  <div className="text-slate-500 text-sm">Elena Rossi joined</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
