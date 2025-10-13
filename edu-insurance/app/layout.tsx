import type { Metadata } from 'next';
import './globals.css';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Educational Support Insurance',
  description: 'Apply for educational financial protection based on academic performance.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-gray-900">
        {/* Simple top nav */}
        <nav className="border-b">
          <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
            <Link href="/" className="font-semibold">Edu Insurance</Link>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/auth/login">Login</Link>
              <Link href="/auth/register" className="rounded bg-blue-600 text-white px-3 py-1">Get Started</Link>
              <Link href="/dashboard" className="hidden md:inline">Dashboard</Link>
              <Link href="/admin" className="hidden md:inline">Admin</Link>
            </div>
          </div>
        </nav>
        <main className="mx-auto max-w-6xl px-4 py-6">{children}</main>
      </body>
    </html>
  );
}
