import { notFound } from 'next/navigation';
import { prisma } from '@/lib/prisma';
import PropertyDetailClient from './PropertyDetailClient';

type Props = { params: { id: string } };

export default async function PropertyDetailPage({ params }: Props) {
  const id = Number(params.id);
  if (Number.isNaN(id)) notFound();

  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!property) notFound();

  return <PropertyDetailClient property={property} />;
}
