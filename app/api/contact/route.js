import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, subject, message } = body;

    const origin = request.headers.get('origin') || 'http://localhost:3000';
    const referer = request.headers.get('referer') || 'http://localhost:3000/contact-us';

    const res = await fetch('https://formsubmit.co/ajax/hafizhamzax1@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Referer': referer,
        'Origin': origin,
      },
      body: JSON.stringify({
        'Full Name': fullName,
        'Email': email,
        'Phone Number': phone,
        'Subject': subject || 'New Contact Submission - HX Trading',
        'Message': message,
        _subject: subject ? `Contact Form: ${subject}` : 'New Contact Submission - HX Trading',
        _template: 'table',
      }),
    });

    const data = await res.json();
    console.log('FormSubmit server response:', data);

    if (data.success === 'true' || data.success === true) {
      return NextResponse.json({
        success: true,
        message: 'Message sent successfully! We will get back to you soon.',
      });
    }

    if (data.message && data.message.includes('Activation')) {
      return NextResponse.json({
        success: true,
        message: 'Form activation link sent to hafizhamzax1@gmail.com! Please open the LATEST email in Gmail and click "ACTIVATE FORM".',
      });
    }

    return NextResponse.json(
      { success: false, error: data.message || 'Submission failed' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Contact API error:', error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
