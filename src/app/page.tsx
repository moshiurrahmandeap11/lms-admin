'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import { useQuery } from '@tanstack/react-query';

export default function DashboardPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['systemStats'],
    queryFn: async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://lms.moshiurrahman.online/api'}/stats`, {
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
                {/* Real data will be mapped here */}
              </tbody>
            </table>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-xl shadow-sm border border-[#e2e8f0] p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-6">Recent Activity</h2>
            <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-200 before:to-transparent">
              {/* Real activity data will be mapped here */}
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
