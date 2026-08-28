import { NextRequest, NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const { name, phone, email, subject, message } = data;

    const schoolEmail = process.env.NEXT_PUBLIC_SENDGRID_FROM_EMAIL as string;

    const msg = {
      to: schoolEmail,
      from: schoolEmail, // must be a SendGrid-verified sender
      replyTo: email,
      subject: `Website Contact: ${subject} — ${name}`,
      text: `
New contact message:

Name: ${name}
Phone: ${phone || 'Not provided'}
Email: ${email}
Subject: ${subject}
Message: ${message}
      `,
      html: `
        <h2>New Contact Message</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Phone:</strong> ${phone || 'Not provided'}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Subject:</strong> ${subject}</p>
        <p><strong>Message:</strong> ${message}</p>
      `,
    };

    await sgMail.send(msg);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('SendGrid error (contact):', err);
    return NextResponse.json(
      { success: false, error: 'Failed to send message' },
      { status: 500 }
    );
  }
}