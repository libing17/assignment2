"use client";

import { useState } from 'react';
import FileUpload from '@/app/components/FileUpload';
import { calculatePremium, ProgramType } from '@/app/utils/premium';

export default function ApplyPage() {
  const [gpa, setGpa] = useState(3.5);
  const [attendance, setAttendance] = useState(95);
  const [programType, setProgramType] = useState<ProgramType>('engineering');
  const [difficulty, setDifficulty] = useState<'low' | 'medium' | 'high'>('medium');
  const [documents, setDocuments] = useState<{ url: string; publicId?: string }[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const result = calculatePremium({ gpa, attendance, programType, courseDifficulty: difficulty });

  async function submit() {
    setSubmitting(true);
    const res = await fetch('/api/applications', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ programType, gpa, attendance, courseDifficulty: difficulty, documents }),
    });
    setSubmitting(false);
    if (res.ok) {
      window.location.href = '/dashboard';
    }
  }

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Apply for Educational Support</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border p-4 space-y-4">
          <div className="space-y-3">
            <div>
              <label className="block text-sm">GPA (0.0 - 4.0)</label>
              <input
                type="number"
                min={0}
                max={4}
                step={0.1}
                value={gpa}
                onChange={(e) => setGpa(Number(e.target.value))}
                className="mt-1 w-full rounded-md border px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm">Attendance %</label>
              <input
                type="number"
                min={0}
                max={100}
                step={1}
                value={attendance}
                onChange={(e) => setAttendance(Number(e.target.value))}
                className="mt-1 w-full rounded-md border px-3 py-2"
              />
            </div>
            <div>
              <label className="block text-sm">Program Type</label>
              <select
                value={programType}
                onChange={(e) => setProgramType(e.target.value as ProgramType)}
                className="mt-1 w-full rounded-md border px-3 py-2"
              >
                <option value="engineering">Engineering</option>
                <option value="arts">Arts</option>
                <option value="science">Science</option>
                <option value="business">Business</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm">Course Difficulty</label>
              <select
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value as 'low' | 'medium' | 'high')}
                className="mt-1 w-full rounded-md border px-3 py-2"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="mt-4">
            <label className="block text-sm font-medium">Upload Documents</label>
            <FileUpload onUploaded={(f) => setDocuments((d) => [...d, f])} />
            <ul className="mt-2 text-sm list-disc pl-5">
              {documents.map((d, i) => (
                <li key={i} className="truncate">{d.url}</li>
              ))}
            </ul>
          </div>

          <button onClick={submit} className="mt-4 rounded-md bg-blue-600 text-white px-4 py-2" disabled={submitting}>
            {submitting ? 'Submitting...' : 'Submit Application'}
          </button>
        </div>

        <div className="rounded-lg border p-4">
          <h2 className="font-medium mb-3">Estimate</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Base Premium</span><span>${result.basePremium.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Multiplier</span><span>{result.multiplier.toFixed(2)}</span></div>
            <div className="flex justify-between font-medium"><span>Final Premium</span><span>${result.finalPremium.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Coverage</span><span>${result.coverage.toLocaleString()}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
