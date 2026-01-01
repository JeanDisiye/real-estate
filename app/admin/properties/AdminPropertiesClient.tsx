'use client';

import { useState } from 'react';
import Link from 'next/link';

type Image = { id: number; url: string; isFeatured: boolean };

type Property = {
  id: number;
  title: string;
  city: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  status: string;
  images: Image[];
};

type Props = { initialProperties: Property[] };

export default function AdminPropertiesClient({ initialProperties }: Props) {
  const [properties, setProperties] = useState<Property[]>(initialProperties);
  const [deletingId, setDeletingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this property?')) return;
    setDeletingId(id);
    try {
      const res = await fetch(`/api/properties/${id}`, {
        method: 'DELETE',
      });
      if (!res.ok && res.status !== 204) {
        throw new Error('Failed to delete');
      }
      setProperties((prev) => prev.filter((p) => p.id !== id));
    } catch (err) {
      alert('Error deleting property');
    } finally {
      setDeletingId(null);
    }
  };

  if (properties.length === 0) {
    return <p className="text-gray-600">No properties found.</p>;
  }

  return (
    <table className="w-full text-sm bg-white border rounded">
      <thead className="bg-gray-100">
        <tr>
          <th className="p-2 text-left">ID</th>
          <th className="p-2 text-left">Title</th>
          <th className="p-2 text-left">City</th>
          <th className="p-2 text-left">Price</th>
          <th className="p-2 text-left">Status</th>
          <th className="p-2 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {properties.map((p) => (
          <tr key={p.id} className="border-t">
            <td className="p-2">{p.id}</td>
            <td className="p-2">
              <Link
                href={`/properties/${p.id}`}
                className="text-blue-600 underline"
              >
                {p.title}
              </Link>
            </td>
            <td className="p-2">{p.city}</td>
            <td className="p-2">${p.price.toLocaleString()}</td>
            <td className="p-2">{p.status}</td>
            <td className="p-2 space-x-2">
              <Link
                href={`/admin/properties/${p.id}/edit`}
                className="text-sm text-gray-700 underline"
              >
                Edit
              </Link>
              <button
                onClick={() => handleDelete(p.id)}
                disabled={deletingId === p.id}
                className="text-sm text-red-600 disabled:opacity-50"
              >
                {deletingId === p.id ? 'Deleting...' : 'Delete'}
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
