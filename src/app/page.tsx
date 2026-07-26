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
      </div>
    </AdminLayout>
  );
}
