"use client";

import { useRef, useState } from 'react';

export default function FileUpload({ onUploaded }: { onUploaded: (file: { url: string; publicId?: string }) => void }) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setError(null);
    const body = new FormData();
    body.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body });
    setUploading(false);
    if (!res.ok) {
      setError('Upload failed');
      return;
    }
    const data = await res.json();
    onUploaded({ url: data.url, publicId: data.publicId });
    if (inputRef.current) inputRef.current.value = '';
  }

  return (
    <div className="space-y-2">
      <input ref={inputRef} type="file" onChange={handleFileChange} className="block w-full text-sm" />
      {uploading && <p className="text-sm text-gray-600">Uploading...</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
