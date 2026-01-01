'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

type FormState = {
  title: string;
  description: string;
  price: string;
  address: string;
  city: string;
  bedrooms: string;
  bathrooms: string;
  area: string;
  status: 'FOR_SALE' | 'FOR_RENT';
  imageUrls: string; // extra manual URLs
};

export default function NewPropertyPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>({
    title: '',
    description: '',
    price: '',
    address: '',
    city: '',
    bedrooms: '',
    bathrooms: '',
    area: '',
    status: 'FOR_SALE',
    imageUrls: '',
  });
  const [uploadedImages, setUploadedImages] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
      alert('Cloudinary env vars missing');
      return;
    }

    setUploading(true);

    try {
      const uploaded: string[] = [];
      for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);
        formData.append('upload_preset', uploadPreset);

        const res = await fetch(
          `https://api.cloudinary.com/v1_1/${cloudName}/image/upload`,
          {
            method: 'POST',
            body: formData,
          },
        );

        if (!res.ok) throw new Error('Upload failed');

        const data = (await res.json()) as { secure_url: string };
        uploaded.push(data.secure_url);
      }

      setUploadedImages((prev) => [...prev, ...uploaded]);
    } catch (err) {
      console.error(err);
      alert('Error uploading images');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    try {
      const manual = form.imageUrls
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const allImages = [...uploadedImages, ...manual];

      const res = await fetch('/api/properties', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          price: Number(form.price),
          address: form.address,
          city: form.city,
          bedrooms: Number(form.bedrooms),
          bathrooms: Number(form.bathrooms),
          area: Number(form.area),
          status: form.status,
          images: allImages,
        }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || 'Failed to create property');
      }

      const created = await res.json();
      alert('Property created');
      router.push(`/properties/${created.id}`);
    } catch (err: any) {
      alert(err.message || 'Error creating property');
    } finally {
      setSaving(false);
    }
  };

  const from = searchParams.get('from');

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Create New Property</h1>
      {from && (
        <p className="mb-2 text-sm text-gray-600">
          You were redirected here from <code>{from}</code>
        </p>
      )}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium mb-1">Title</label>
          <input
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="border rounded w-full p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Description</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            className="border rounded w-full p-2 h-24"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Price</label>
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={handleChange}
              required
              className="border rounded w-full p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Status</label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="border rounded w-full p-2"
            >
              <option value="FOR_SALE">For Sale</option>
              <option value="FOR_RENT">For Rent</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Bedrooms</label>
            <input
              name="bedrooms"
              type="number"
              value={form.bedrooms}
              onChange={handleChange}
              required
              className="border rounded w-full p-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Bathrooms</label>
            <input
              name="bathrooms"
              type="number"
              value={form.bathrooms}
              onChange={handleChange}
              required
              className="border rounded w-full p-2"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Area (m²)</label>
          <input
            name="area"
            type="number"
            value={form.area}
            onChange={handleChange}
            required
            className="border rounded w-full p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Address</label>
          <input
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            className="border rounded w-full p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">City</label>
          <input
            name="city"
            value={form.city}
            onChange={handleChange}
            required
            className="border rounded w-full p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Upload Images</label>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileChange}
            className="block"
          />
          {uploading && (
            <p className="text-sm text-gray-600 mt-1">Uploading...</p>
          )}
          {uploadedImages.length > 0 && (
            <div className="mt-2 grid grid-cols-3 gap-2">
              {uploadedImages.map((url) => (
                <img
                  key={url}
                  src={url}
                  alt="Uploaded"
                  className="w-full h-24 object-cover rounded"
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Extra Image URLs (comma-separated)
          </label>
          <input
            name="imageUrls"
            value={form.imageUrls}
            onChange={handleChange}
            placeholder="https://example.com/img1.jpg, https://example.com/img2.jpg"
            className="border rounded w-full p-2"
          />
        </div>

        <button
          type="submit"
          disabled={saving}
          className="px-4 py-2 bg-blue-600 text-white rounded disabled:opacity-50"
        >
          {saving ? 'Creating...' : 'Create Property'}
        </button>
      </form>
    </main>
  );
}
