import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

type Params = { params: { id: string } };

// GET /api/properties/:id
export async function GET(_req: Request, { params }: Params) {
  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
  }

  const property = await prisma.property.findUnique({
    where: { id },
    include: { images: true },
  });

  if (!property) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(property);
}

// PATCH /api/properties/:id - update basic fields
export async function PATCH(req: Request, { params }: Params) {
  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
  }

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
  } = body;

  const data: any = {};
  if (typeof title !== 'undefined') data.title = title;
  if (typeof description !== 'undefined') data.description = description;
  if (typeof price !== 'undefined') data.price = price;
  if (typeof address !== 'undefined') data.address = address;
  if (typeof city !== 'undefined') data.city = city;
  if (typeof bedrooms !== 'undefined') data.bedrooms = bedrooms;
  if (typeof bathrooms !== 'undefined') data.bathrooms = bathrooms;
  if (typeof area !== 'undefined') data.area = area;
  if (typeof status !== 'undefined') data.status = status;

  try {
    const updated = await prisma.property.update({
      where: { id },
      data,
    });
    return NextResponse.json(updated);
  } catch (err) {
    return NextResponse.json({ error: 'Failed to update' }, { status: 500 });
  }
}

// DELETE /api/properties/:id - delete property
export async function DELETE(_req: Request, { params }: Params) {
  const id = Number(params.id);
  if (Number.isNaN(id)) {
    return NextResponse.json({ error: 'Invalid id' }, { status: 400 });
  }

  try {
    await prisma.property.delete({ where: { id } });
    return new NextResponse(null, { status: 204 });
  } catch (err) {
    return NextResponse.json({ error: 'Failed to delete' }, { status: 500 });
  }
}
