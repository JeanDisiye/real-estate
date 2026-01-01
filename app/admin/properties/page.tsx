import Link from 'next/link';
import { prisma } from '@/lib/prisma';
import AdminPropertiesClient from './AdminPropertiesClient';

export const dynamic = 'force-dynamic';

export default async function AdminPropertiesPage() {
  const properties = await prisma.property.findMany({
    include: { images: true },
    orderBy: { createdAt: 'desc' },
  });

  return (
    <main className="max-w-5xl mx-auto p-6">
      <header className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Admin - Properties</h1>
        <Link
          href="/admin/properties/new"
          className="px-3 py-2 bg-blue-600 text-white rounded text-sm"
        >
          New Property
        </Link>
      </header>
      <AdminPropertiesClient initialProperties={properties} />
    </main>
  );
}
