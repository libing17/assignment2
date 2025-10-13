import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/authOptions';
import { connectToDatabase } from '@/lib/mongodb';
import { Application } from '@/models/Application';
import { calculatePremium } from '@/app/utils/premium';

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  await connectToDatabase();
  const apps = await Application.find({})
    .where('student')
    .equals((session.user as { id?: string }).id)
    .sort({ createdAt: -1 });
  return NextResponse.json(apps);
}

export async function POST(request: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.email) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const body = await request.json();
  const { programType, gpa, attendance, courseDifficulty, documents } = body;

  await connectToDatabase();

  const { finalPremium, coverage } = calculatePremium({ gpa, attendance, programType, courseDifficulty });

  const created = await Application.create({
    student: (session.user as { id?: string }).id,
    programType,
    gpa,
    attendance,
    courseDifficulty,
    documents: Array.isArray(documents) ? documents : [],
    calculatedPremium: finalPremium,
    coverage,
  });

  return NextResponse.json(created, { status: 201 });
}
