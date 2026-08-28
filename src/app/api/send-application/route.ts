import { NextRequest, NextResponse } from 'next/server';
import sgMail from '@sendgrid/mail';

sgMail.setApiKey(process.env.SENDGRID_API_KEY as string);

export async function POST(req: NextRequest) {
  try {
    const data = await req.json();
    const {
      grade,
      parentName,
      childName,
      phone,
      email,
      interviewDate,
      interviewTime,
      notes,
    } = data;

    const schoolEmail = process.env.NEXT_PUBLIC_SENDGRID_FROM_EMAIL as string;

    const msg = {
      to: schoolEmail,
      from: schoolEmail, // must be a SendGrid-verified sender
      replyTo: email || undefined,
      subject: `New Admission Application — ${childName} (${grade})`,
      text: `
New online application received:

Grade/Level applying for: ${grade}
Parent/Guardian name: ${parentName}
Child's name: ${childName}
Phone: ${phone}
Email: ${email || 'Not provided'}
Preferred interview date: ${interviewDate}
Preferred interview time: ${interviewTime}
Notes: ${notes || 'None'}
      `,
      html: `
        <h2>New Online Application</h2>
        <p><strong>Grade/Level:</strong> ${grade}</p>
        <p><strong>Parent/Guardian:</strong> ${parentName}</p>
        <p><strong>Child's Name:</strong> ${childName}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Email:</strong> ${email || 'Not provided'}</p>
        <p><strong>Interview Date:</strong> ${interviewDate}</p>
        <p><strong>Interview Time:</strong> ${interviewTime}</p>
        <p><strong>Notes:</strong> ${notes || 'None'}</p>
      `,
    };

    await sgMail.send(msg);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error('SendGrid error (application):', err);
    return NextResponse.json(
      { success: false, error: 'Failed to send application' },
      { status: 500 }
    );
  }
}