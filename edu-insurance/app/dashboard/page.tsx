"use client";

import { useEffect, useState } from 'react';
import { calculatePremium, ProgramType } from '@/app/utils/premium';
import { motion } from 'framer-motion';

export default function DashboardPage() {
  const [gpa, setGpa] = useState(3.5);
  const [attendance, setAttendance] = useState(95);
  const [programType, setProgramType] = useState<ProgramType>('engineering');
  const [difficulty, setDifficulty] = useState<'low' | 'medium' | 'high'>('medium');
  const [result, setResult] = useState(() =>
    calculatePremium({ gpa: 3.5, attendance: 95, programType: 'engineering', courseDifficulty: 'medium' })
  );

  useEffect(() => {
    setResult(calculatePremium({ gpa, attendance, programType, courseDifficulty: difficulty }));
  }, [gpa, attendance, programType, difficulty]);

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-semibold">Student Dashboard</h1>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-lg border p-4 space-y-4">
          <h2 className="font-medium">Premium Calculator</h2>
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
        </div>

        <motion.div
          key={`${result.finalPremium}-${result.coverage}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="rounded-lg border p-4"
        >
          <h2 className="font-medium mb-3">Calculation Result</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between"><span>Base Premium</span><span>${result.basePremium.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Multiplier</span><span>{result.multiplier.toFixed(2)}</span></div>
            <div className="flex justify-between font-medium"><span>Final Premium</span><span>${result.finalPremium.toLocaleString()}</span></div>
            <div className="flex justify-between"><span>Coverage</span><span>${result.coverage.toLocaleString()}</span></div>
          </div>
        </motion.div>
      </div>

      <div className="rounded-lg border p-4">
        <h2 className="font-medium mb-3">Your Applications</h2>
        <p className="text-sm text-gray-600">You have not submitted any applications yet.</p>
      </div>
    </div>
  );
}
