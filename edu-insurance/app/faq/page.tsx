export default function FAQPage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">FAQ</h1>
      <div className="rounded-lg border p-4">
        <h3 className="font-medium">How is my premium calculated?</h3>
        <p className="text-sm text-gray-700">Based on your GPA, attendance, and program difficulty.</p>
      </div>
      <div className="rounded-lg border p-4">
        <h3 className="font-medium">What documents are required?</h3>
        <p className="text-sm text-gray-700">Transcripts, report cards, or proof of attendance.</p>
      </div>
    </div>
  );
}
