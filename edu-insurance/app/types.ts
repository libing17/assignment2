export type Role = 'student' | 'admin';

export type ApplicationDTO = {
  _id: string;
  student?: { name?: string; email?: string } | string;
  programType: 'engineering' | 'arts' | 'science' | 'business' | 'other';
  gpa: number;
  attendance: number;
  calculatedPremium: number;
  coverage: number;
  status: 'Pending' | 'Approved' | 'Declined';
  createdAt: string;
  updatedAt: string;
};

export type SessionUser = {
  id?: string;
  role?: Role;
  email?: string | null;
  name?: string | null;
  image?: string | null;
};
