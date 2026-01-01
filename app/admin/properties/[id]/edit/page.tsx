import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import EditPropertyClient from './EditPropertyClient';

type Props = { params: { id: string } };

export default async function EditPropertyPage({ params }: Props) {
  const id = Number(params.id);
  if (Number.isNaN(id)) notFound();

  const property = await prisma.property.findUnique({ where: { id } });

  if (!property) notFound();

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Edit Property #{property.id}</h1>
      <EditPropertyClient property={property} />
    </main>
  );
}
