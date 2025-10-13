import { authOptions } from '@/lib/authOptions';
import { getServerSession } from 'next-auth';

export async function getSession() {
  return getServerSession(authOptions);
}
