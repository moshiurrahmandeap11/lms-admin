'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import { useQuery } from '@tanstack/react-query';
import Link from 'next/link';

export default function CoursesPage() {
  const { data: courses, isLoading } = useQuery({
    queryKey: ['courses'],
    queryFn: async () => {
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'https://lms.moshiurrahman.online/api'}/courses`, {
          credentials: 'include'
        });
        if (!response.ok) throw new Error('Failed to fetch courses');
        const json = await response.json();
        return json.data || json;
      } catch (error) {
        // Fallback to dummy data
        return [
          { id: 1, title: 'Introduction to React', instructor: 'John Doe', status: 'Active', enrolled: 120 },
          { id: 2, title: 'Advanced TypeScript', instructor: 'Jane Smith', status: 'Pending', enrolled: 0 },
          { id: 3, title: 'UI/UX Design Fundamentals', instructor: 'Alice Johnson', status: 'Active', enrolled: 85 },
        ];
      }
    },
  });

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-[#0f172a]">Manage Courses</h1>
          <Link href="/courses/new" className="bg-[#0ea5e9] text-white px-4 py-2 rounded-md hover:bg-opacity-90 transition-colors font-medium inline-block">
            + Add Course
          </Link>
        </div>
        
        <div className="bg-white rounded-lg shadow-sm border border-[#e2e8f0] overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#f8fafc] border-b border-[#e2e8f0]">
                <th className="py-4 px-6 font-medium text-[#475569]">Course Title</th>
                <th className="py-4 px-6 font-medium text-[#475569]">Instructor</th>
                <th className="py-4 px-6 font-medium text-[#475569]">Status</th>
                <th className="py-4 px-6 font-medium text-[#475569]">Enrolled</th>
                <th className="py-4 px-6 font-medium text-[#475569] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-[#475569]">
                    Loading courses...
                  </td>
                </tr>
              ) : (
                courses?.map((course: any) => (
                  <tr key={course.id} className="border-b border-[#e2e8f0] last:border-b-0 hover:bg-[#f8fafc] transition-colors">
                    <td className="py-4 px-6 font-medium text-[#0f172a]">{course.title}</td>
                    <td className="py-4 px-6 text-[#475569]">{course.instructor}</td>
                    <td className="py-4 px-6">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                        course.status === 'Active' 
                          ? 'bg-[#14b8a6] bg-opacity-10 text-[#14b8a6]' 
                          : 'bg-[#f59e0b] bg-opacity-10 text-[#f59e0b]'
                      }`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-[#475569]">{course.enrolled}</td>
                    <td className="py-4 px-6 text-right space-x-3">
                      <Link href={`/courses/${course.id}/edit`} className="text-[#0ea5e9] hover:underline font-medium text-sm">Edit</Link>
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
