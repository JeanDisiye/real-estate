import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

// GET /api/properties - list all properties
export async function GET() {
  const properties = await prisma.property.findMany({
    include: { images: true },
    orderBy: { createdAt: 'desc' },
  });
  return NextResponse.json(properties);
}

// POST /api/properties - create property (admin)
export async function POST(req: Request) {
  const body = await req.json();
  const {
    title,
    description,
    price,
    address,
    city,
    bedrooms,
    bathrooms,
    area,
    status,
    images,
  } = body;

  const property = await prisma.property.create({
    data: {
      title,
      description,
      price,
      address,
      city,
      bedrooms,
      bathrooms,
      area,
      status,
      images: {
        create: (images ?? []).map((url: string, idx: number) => ({
          url,
          isFeatured: idx === 0,
        })),
      },
    },
    include: { images: true },
  });

  return NextResponse.json(property, { status: 201 });
}
