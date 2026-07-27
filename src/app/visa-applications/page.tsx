"use client";

import { useState } from "react";

// Mock data based on Prisma schema
const MOCK_APPLICATIONS = [
  {
    id: "app_1",
    studentName: "John Doe",
    visaType: "ITALY_STUDENT",
    currentStage: 2,
    documents: { passport: "passport.pdf", transcripts: "transcripts.pdf" },
    createdAt: "2026-07-27T10:00:00Z"
  },
  {
    id: "app_2",
    studentName: "Jane Smith",
    visaType: "GERMANY_STUDENT",
    currentStage: 4,
    documents: { passport: "passport.pdf" },
    createdAt: "2026-07-26T14:30:00Z"
  }
];

const STAGES = [
  "Profile Evaluation",
  "Document Prep",
  "Application Submission",
  "Embassy Interview",
  "Visa Approval"
];

import AdminLayout from '@/components/layout/AdminLayout';

export default function VisaApplicationsPage() {
  const [applications, setApplications] = useState(MOCK_APPLICATIONS);

  const advanceStage = (id: string, current: number) => {
    if (current >= STAGES.length) return;
    // In a real app, send API request to update currentStage
    setApplications(apps => apps.map(app => 
      app.id === id ? { ...app, currentStage: app.currentStage + 1 } : app
    ));
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Visa Applications</h1>
        </div>

        <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 font-semibold text-sm text-slate-600">Student Name</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Visa Type</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Current Stage</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Documents</th>
                <th className="p-4 font-semibold text-sm text-slate-600">Actions</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((app) => (
                <tr key={app.id} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="p-4 text-slate-900 font-medium">{app.studentName}</td>
                  <td className="p-4 text-slate-600 text-sm">{app.visaType}</td>
                  <td className="p-4">
                    <span className="bg-sky-100 text-sky-700 text-xs font-bold px-3 py-1 rounded-full">
                      {app.currentStage}. {STAGES[app.currentStage - 1]}
                    </span>
                  </td>
                  <td className="p-4 text-sm text-slate-600">
                    {Object.keys(app.documents).length} files uploaded
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => advanceStage(app.id, app.currentStage)}
                      disabled={app.currentStage === STAGES.length}
                      className="bg-emerald-50 text-emerald-600 hover:bg-emerald-100 hover:text-emerald-700 font-medium px-3 py-1.5 rounded text-sm transition disabled:opacity-50"
                    >
                      Advance to Stage {app.currentStage + 1}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </AdminLayout>
  );
}
