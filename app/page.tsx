import Link from 'next/link';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const properties = await prisma.property.findMany({
    include: { images: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Available Properties</h1>
        <nav className="space-x-4 text-sm">
          <Link href="/cart" className="text-blue-600 underline">
            Cart
          </Link>
          <Link href="/admin/properties/new" className="text-gray-700">
            Admin
          </Link>
        </nav>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {properties.map((p) => (
          <Link
            key={p.id}
            href={`/properties/${p.id}`}
            className="border rounded-md overflow-hidden bg-white hover:shadow-md transition"
          >
            {p.images[0] && (
              // For simplicity using img; you can replace with next/image later
              <img
                src={p.images[0].url}
                alt={p.title}
                className="w-full h-40 object-cover"
              />
            )}
            <div className="p-3">
              <h2 className="font-semibold text-lg">{p.title}</h2>
              <p className="text-sm text-gray-600">
                {p.city} • {p.bedrooms} bd • {p.bathrooms} ba
              </p>
              <p className="mt-1 font-bold">${p.price.toLocaleString()}</p>
            </div>
          </Link>
        ))}

        {properties.length === 0 && (
          <p className="text-gray-600">No properties yet. Log in as admin to add one.</p>
        )}
      </div>
    </main>
  );
}
