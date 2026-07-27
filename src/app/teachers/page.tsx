'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';

export default function TeachersPage() {
  const { data: teachers, isLoading } = useQuery({
    queryKey: ['teachers'],
    queryFn: async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://lms.moshiurrahman.online/api'}/teachers`, {
          credentials: 'include'
        });
        if (!response.ok) throw new Error('Failed to fetch teachers');
        const json = await response.json();
        return json.data || json;
      } catch (error) {
        // Fallback to dummy data
        return [
          { id: 1, name: 'John Doe', email: 'john@example.com', bio: 'Expert in React' },
          { id: 2, name: 'Jane Smith', email: 'jane@example.com', bio: 'Advanced TypeScript instructor' },
          { id: 3, name: 'Alice Johnson', email: 'alice@example.com', bio: 'UI/UX Design master' },
        ];
      }
    },
  });

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#0f172a]">Manage Teachers</h1>
          <Link href="/teachers/new">
            <button className="bg-[#0ea5e9] text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors font-medium">
              + Add Teacher
            </button>
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-[#e2e8f0] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] border-b border-[#e2e8f0]">
                <th className="py-4 px-6 font-medium text-[#475569]">Name</th>
                <th className="py-4 px-6 font-medium text-[#475569]">Email</th>
                <th className="py-4 px-6 font-medium text-[#475569]">Bio</th>
                <th className="py-4 px-6 font-medium text-[#475569] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-8 text-center text-[#475569]">
                    Loading teachers...
                  </td>
                </tr>
              ) : (
                teachers?.map((teacher: any) => (
                  <tr key={teacher.id} className="border-b border-[#e2e8f0] last:border-b-0 hover:bg-[#f8fafc] transition-colors">
                    <td className="py-4 px-6 font-medium text-[#0f172a]">{teacher.name}</td>
                    <td className="py-4 px-6 text-[#475569]">{teacher.email}</td>
                    <td className="py-4 px-6 text-[#475569]">{teacher.bio}</td>
                    <td className="py-4 px-6 text-right space-x-3">
                      <button className="text-[#0ea5e9] hover:underline font-medium text-sm">Edit</button>
                      <button className="text-red-500 hover:underline font-medium text-sm">Delete</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
