import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import nodemailer from 'nodemailer';

async function sendInquiryEmail(inquiry: {
  id: number;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  propertyId: number | null;
}) {
  const {
    SMTP_HOST,
    SMTP_PORT,
    SMTP_USER,
    SMTP_PASS,
    EMAIL_FROM,
    EMAIL_TO,
  } = process.env;

  if (!SMTP_HOST || !SMTP_PORT || !EMAIL_FROM || !EMAIL_TO) {
    console.warn('Email env vars not fully configured; skipping email send.');
    return;
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: Number(SMTP_PORT) === 465,
    auth: SMTP_USER && SMTP_PASS ? { user: SMTP_USER, pass: SMTP_PASS } : undefined,
  });

  const subject = inquiry.propertyId
    ? `New inquiry for property #${inquiry.propertyId}`
    : 'New general inquiry';

  const text = `New inquiry received:\n\n` +
    `Name: ${inquiry.name}\n` +
    `Email: ${inquiry.email}\n` +
    `Phone: ${inquiry.phone || '-'}\n` +
    (inquiry.propertyId ? `Property ID: ${inquiry.propertyId}\n` : '') +
    `\nMessage:\n${inquiry.message}\n`;

  await transporter.sendMail({
    from: EMAIL_FROM,
    to: EMAIL_TO,
    subject,
    text,
  });
}

// POST /api/inquiries
export async function POST(req: Request) {
  const body = await req.json();
  const { name, email, phone, message, propertyId } = body;

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
  }

  const inquiry = await prisma.inquiry.create({
    data: {
      name,
      email,
      phone,
      message,
      propertyId: propertyId ?? null,
    },
  });

  // Try to send email, but don't fail the request if it errors
  try {
    await sendInquiryEmail(inquiry);
  } catch (err) {
    console.error('Failed to send inquiry email', err);
  }

  return NextResponse.json(inquiry, { status: 201 });
}
