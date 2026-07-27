'use client';

import AdminLayout from '@/components/layout/AdminLayout';
import { useRouter } from 'next/navigation';
import { FormEvent, useState, useEffect, use } from 'react';

export default function EditCoursePage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const unwrappedParams = use(params);
  const { id } = unwrappedParams;

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    price: '',
    category: '',
    teacher_id: ''
  });
  
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // In a real app, you would fetch the course details here
    // For now we just simulate loading
    const timer = setTimeout(() => {
      setFormData({
        title: 'Sample Course ' + id,
        description: 'This is a sample description.',
        price: '49.99',
        category: 'Development',
        teacher_id: 'tchr_123'
      });
      setIsLoading(false);
    }, 500);
    return () => clearTimeout(timer);
  }, [id]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // In a real implementation this would make an API call
    router.push('/courses');
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-3xl font-bold text-[#0f172a] mb-8">Edit Course</h1>
        
        <div className="bg-white rounded-lg shadow-sm border border-[#e2e8f0] p-6 max-w-2xl">
          {isLoading ? (
             <div className="py-8 text-center text-[#475569]">Loading course data...</div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">Title</label>
                <input 
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent text-[#0f172a]"
                  value={formData.title}
                  onChange={e => setFormData({...formData, title: e.target.value})}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">Description</label>
                <textarea 
                  required
                  rows={4}
                  className="w-full px-4 py-2 border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent text-[#0f172a]"
                  value={formData.description}
                  onChange={e => setFormData({...formData, description: e.target.value})}
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-[#475569] mb-2">Price ($)</label>
                  <input 
                    type="number"
                    min="0"
                    step="0.01"
                    required
                    className="w-full px-4 py-2 border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent text-[#0f172a]"
                    value={formData.price}
                    onChange={e => setFormData({...formData, price: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#475569] mb-2">Category</label>
                  <input 
                    type="text"
                    required
                    className="w-full px-4 py-2 border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent text-[#0f172a]"
                    value={formData.category}
                    onChange={e => setFormData({...formData, category: e.target.value})}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#475569] mb-2">Teacher ID</label>
                <input 
                  type="text"
                  required
                  className="w-full px-4 py-2 border border-[#e2e8f0] rounded-md focus:outline-none focus:ring-2 focus:ring-[#0ea5e9] focus:border-transparent text-[#0f172a]"
                  value={formData.teacher_id}
                  onChange={e => setFormData({...formData, teacher_id: e.target.value})}
                />
              </div>

              <div className="flex gap-4 pt-4">
                <button 
                  type="submit"
                  className="bg-[#0ea5e9] text-white px-6 py-2 rounded-md hover:bg-opacity-90 transition-colors font-medium"
                >
                  Save Changes
                </button>
                <button 
                  type="button"
                  onClick={() => router.push('/courses')}
                  className="bg-white border border-[#e2e8f0] text-[#475569] px-6 py-2 rounded-md hover:bg-slate-50 transition-colors font-medium"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </AdminLayout>
  );
}
