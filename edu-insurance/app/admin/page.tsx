"use client";

import { useEffect, useState } from 'react';
import type { ApplicationDTO } from '@/app/types';

export default function AdminPage() {
  const [apps, setApps] = useState<ApplicationDTO[]>([]);
  const [statusFilter, setStatusFilter] = useState('');

  async function load() {
    const url = new URL('/api/admin/applications', window.location.origin);
    if (statusFilter) url.searchParams.set('status', statusFilter);
    const res = await fetch(url.toString());
    if (res.ok) {
      setApps(await res.json());
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter]);

  async function updateStatus(id: string, status: 'Approved' | 'Declined') {
    const res = await fetch('/api/admin/applications', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id, status }),
    });
    if (res.ok) load();
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Admin Dashboard</h1>

      <div className="flex gap-2 items-center">
        <span className="text-sm">Filter by status:</span>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="rounded-md border px-3 py-2"
        >
          <option value="">All</option>
          <option value="Pending">Pending</option>
          <option value="Approved">Approved</option>
          <option value="Declined">Declined</option>
        </select>
      </div>

      <div className="space-y-3">
        {apps.map((app) => (
          <div key={app._id} className="rounded-lg border p-4">
            <div className="flex justify-between items-start">
              <div>
                <div className="font-medium">
                  {typeof app.student === 'object' ? app.student?.name || 'Student' : 'Student'}
                </div>
                <div className="text-sm text-gray-600">
                  {typeof app.student === 'object' ? app.student?.email : ''}
                </div>
              </div>
              <div className="text-sm">{new Date(app.createdAt).toLocaleString()}</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-sm mt-2">
              <div>Program: {app.programType}</div>
              <div>GPA: {app.gpa}</div>
              <div>Attendance: {app.attendance}%</div>
              <div>Premium: ${app.calculatedPremium?.toLocaleString?.()}</div>
              <div>Coverage: ${app.coverage?.toLocaleString?.()}</div>
              <div>Status: {app.status}</div>
            </div>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => updateStatus(app._id, 'Approved')}
                className="rounded-md bg-green-600 text-white px-3 py-1"
              >
                Approve
              </button>
              <button
                onClick={() => updateStatus(app._id, 'Declined')}
                className="rounded-md bg-red-600 text-white px-3 py-1"
              >
                Decline
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
