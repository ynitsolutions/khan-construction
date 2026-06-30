'use client';
import { useState, useRef } from 'react';
import Image from 'next/image';

interface Props {
  currentUrl?: string;
  onUploaded: (url: string, publicId: string) => void;
  folder?: string;
  label?: string;
}

export default function ImageUpload({ currentUrl, onUploaded, folder = 'khan-construction', label = 'Upload Image' }: Props) {
  const [preview, setPreview] = useState<string>(currentUrl || '');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.type.startsWith('image/')) { setError('Please select an image file'); return; }
    if (file.size > 10 * 1024 * 1024) { setError('Image must be under 10MB'); return; }
    setError('');
    setLoading(true);

    const reader = new FileReader();
    reader.onload = async (e) => {
      const dataUri = e.target?.result as string;
      setPreview(dataUri);
      try {
        const res = await fetch('/api/upload', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ dataUri, folder }),
        });
        if (!res.ok) throw new Error('Upload failed');
        const data = await res.json();
        onUploaded(data.url, data.publicId);
      } catch {
        setError('Upload failed. Check Cloudinary settings.');
        setPreview(currentUrl || '');
      } finally {
        setLoading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <div className="image-upload-wrapper">
      <label className="upload-label">{label}</label>
      <div
        className={`upload-zone ${loading ? 'uploading' : ''}`}
        onClick={() => inputRef.current?.click()}
        onDrop={handleDrop}
        onDragOver={(e) => e.preventDefault()}
      >
        {preview ? (
          <div className="upload-preview">
            <Image src={preview} alt="Preview" width={300} height={200} style={{ objectFit: 'cover', borderRadius: 8 }} />
            {loading && <div className="upload-overlay"><span>Uploading...</span></div>}
          </div>
        ) : (
          <div className="upload-placeholder">
            <i className="fa fa-cloud-upload-alt" style={{ fontSize: 32, color: '#C9A227', marginBottom: 8 }} />
            <p>Click or drag & drop an image here</p>
            <p style={{ fontSize: 12, color: '#888' }}>JPG, PNG, WEBP up to 10MB</p>
          </div>
        )}
      </div>
      {error && <p style={{ color: 'red', fontSize: 13, marginTop: 4 }}>{error}</p>}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        style={{ display: 'none' }}
        onChange={(e) => { if (e.target.files?.[0]) handleFile(e.target.files[0]); }}
      />
    </div>
  );
}
