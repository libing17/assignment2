import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="text-center py-16 bg-gradient-to-b from-blue-50 to-white rounded-lg border">
        <h1 className="text-3xl md:text-4xl font-bold">Educational Support Insurance</h1>
        <p className="mt-3 text-gray-700 max-w-2xl mx-auto">
          Protect your educational journey. Calculate your premium based on GPA and attendance, then apply for coverage.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <Link href="/auth/register" className="rounded-md bg-blue-600 text-white px-4 py-2">Check your eligibility</Link>
          <Link href="/dashboard/apply" className="rounded-md border px-4 py-2">Apply Now</Link>
        </div>
      </section>

      <section className="grid md:grid-cols-3 gap-4">
        <div className="rounded-lg border p-4">
          <h3 className="font-medium">Transparent Premiums</h3>
          <p className="text-sm text-gray-600">Preview your premium with our calculator.</p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="font-medium">Secure Documents</h3>
          <p className="text-sm text-gray-600">Upload transcripts safely via Cloudinary.</p>
        </div>
        <div className="rounded-lg border p-4">
          <h3 className="font-medium">Fast Decisions</h3>
          <p className="text-sm text-gray-600">Admins review and notify quickly.</p>
        </div>
      </section>
    </div>
  );
}
