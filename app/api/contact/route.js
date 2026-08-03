import { NextResponse } from 'next/server';

export async function POST(request) {
  try {
    const body = await request.json();
    const { fullName, email, phone, subject, message } = body;

    const origin = request.headers.get('origin') || 'http://localhost:3000';
    const referer = request.headers.get('referer') || 'http://localhost:3000/contact-us';

    const payload = {
      'Full Name': fullName,
      'Email': email,
      'Phone Number': phone,
      'Subject': subject || 'New Contact Submission - HX Trading',
      'Message': message,
      _subject: subject ? `Contact Form: ${subject}` : 'New Contact Submission - HX Trading',
      _template: 'table',
      _captcha: 'false',
    };

    const res = await fetch('https://formsubmit.co/ajax/hafizhamzax1@gmail.com', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Referer': referer,
        'Origin': origin,
      },
      body: JSON.stringify(payload),
    });

    const responseText = await res.text();
    console.log('FormSubmit server raw response:', res.status, responseText);

    let data;
    try {
      data = JSON.parse(responseText);
    } catch (e) {
      console.warn('FormSubmit returned non-JSON response:', responseText);
      if (res.ok || responseText.includes('success') || responseText.includes('Activation') || responseText.includes('submitted')) {
        return NextResponse.json({
          success: true,
          message: 'Message sent successfully! We will get back to you soon.',
        });
      }
      return NextResponse.json(
        { success: false, error: 'Failed to send message. Please try again or email us directly at info@hxtrading.pk' },
        { status: 400 }
      );
    }

    if (data.success === 'true' || data.success === true || data.success === 'True') {
      return NextResponse.json({
        success: true,
        message: 'Message sent successfully! We will get back to you soon.',
      });
    }

    if (data.message && data.message.toLowerCase().includes('activation')) {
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
    return NextResponse.json(
      { success: false, error: 'Failed to send message. Please try again or email us directly at info@hxtrading.pk' },
      { status: 500 }
    );
  }
}
