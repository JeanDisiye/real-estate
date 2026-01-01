'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

type Property = {
  id: number;
  title: string;
  price: number;
  city: string;
};

export default function CartPage() {
  const [items, setItems] = useState<Property[]>([]);

  useEffect(() => {
    const key = 'cart_properties';
    const stored = JSON.parse(localStorage.getItem(key) || '[]');
    setItems(stored);
  }, []);

  const removeItem = (id: number) => {
    const key = 'cart_properties';
    const updated = items.filter((i) => i.id !== id);
    setItems(updated);
    localStorage.setItem(key, JSON.stringify(updated));
  };

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {items.length === 0 && <p>No properties in your cart.</p>}

      <ul className="space-y-3">
        {items.map((p) => (
          <li
            key={p.id}
            className="flex items-center justify-between border p-3 rounded bg-white"
          >
            <div>
              <Link href={`/properties/${p.id}`} className="font-semibold">
                {p.title}
              </Link>
              <p className="text-sm text-gray-600">
                {p.city} • ${p.price.toLocaleString()}
              </p>
            </div>
            <button
              onClick={() => removeItem(p.id)}
              className="text-red-600 text-sm"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
