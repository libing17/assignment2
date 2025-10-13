import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { connectToDatabase } from '@/lib/mongodb';
import { Application } from '@/models/Application';

export async function GET(request: Request) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: 'student' | 'admin' } | undefined)?.role;
  if (role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { searchParams } = new URL(request.url);
  const status = searchParams.get('status');
  const minGpa = searchParams.get('minGpa');

  await connectToDatabase();

  const query: Record<string, unknown> = {};
  if (status) query.status = status;
  if (minGpa) query.gpa = { $gte: Number(minGpa) };

  const apps = await Application.find(query).sort({ createdAt: -1 }).populate('student', 'name email');
  return NextResponse.json(apps);
}

export async function PATCH(request: Request) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as { role?: 'student' | 'admin' } | undefined)?.role;
  if (role !== 'admin') return NextResponse.json({ error: 'Forbidden' }, { status: 403 });

  const { id, status, notes } = await request.json();
  if (!id || !status) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });

  await connectToDatabase();

  const updated = await Application.findByIdAndUpdate(
    id,
    { status, notes },
    { new: true }
  );
  return NextResponse.json(updated);
}
