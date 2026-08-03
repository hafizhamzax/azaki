'use client';
import { useState } from 'react';
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import ScrollAnimation from "../../components/ScrollAnimation";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setError('');
    setSent(false);
    setSuccessMessage('');

    const payload = {
      'Full Name': formData.fullName,
      'Email': formData.email,
      'Phone Number': formData.phone,
      'Subject': formData.subject || 'New Contact Submission - HX Trading',
      'Message': formData.message,
      _subject: formData.subject ? `Contact Form: ${formData.subject}` : 'New Contact Submission - HX Trading',
      _template: 'table',
      _captcha: 'false',
    };

    try {
      // Direct client-side fetch to FormSubmit (bypasses serverless datacenter IP blocks)
      const response = await fetch('https://formsubmit.co/ajax/hafizhamzax1@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      let data = {};
      const contentType = response.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        data = await response.json();
      } else {
        const text = await response.text();
        try {
          data = JSON.parse(text);
        } catch {
          data = {};
        }
      }

      if (response.ok && (data.success === 'true' || data.success === true || data.success === 'True')) {
        setSent(true);
        setSuccessMessage(data.message || "Message sent successfully! We'll get back to you soon.");
        setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
      } else if (data.message && data.message.toLowerCase().includes('activation')) {
        setSent(true);
        setSuccessMessage('Form activation email sent to hafizhamzax1@gmail.com! Please check your inbox and click "ACTIVATE FORM".');
        setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
      } else {
        // Fallback to internal API route if direct call didn't return success
        const apiResponse = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const apiData = await apiResponse.json();
        if (apiResponse.ok && apiData.success) {
          setSent(true);
          setSuccessMessage(apiData.message || "Message sent successfully! We'll get back to you soon.");
          setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
        } else {
          setError(apiData.error || data.message || 'Failed to send message. Please try again or email us directly at info@hxtrading.pk');
        }
      }
    } catch (err) {
      console.warn('Direct submit failed, trying API route fallback...', err);
      try {
        const apiResponse = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData),
        });
        const apiData = await apiResponse.json();
        if (apiResponse.ok && apiData.success) {
          setSent(true);
          setSuccessMessage(apiData.message || "Message sent successfully! We'll get back to you soon.");
          setFormData({ fullName: '', email: '', phone: '', subject: '', message: '' });
          return;
        }
      } catch (fallbackErr) {
        console.error('Fallback API route error:', fallbackErr);
      }
      setError('Failed to send message. Please try again or email us directly at info@hxtrading.pk');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="flex flex-col flex-1">
      <Navbar />
      <main className="flex-1">
        {/* Hero Banner */}
        <section className="bg-gradient-to-br from-gray-900 via-red-900 to-gray-900 text-white py-20 relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-0 right-0 w-96 h-96 bg-red-500 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
          </div>
          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <ScrollAnimation>
              <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                <span className="text-white text-sm font-semibold tracking-widest uppercase">Get In Touch</span>
              </div>
            </ScrollAnimation>
            <ScrollAnimation delay={100}>
              <h1 className="text-4xl md:text-6xl font-extrabold mb-4">Contact Us</h1>
            </ScrollAnimation>
            <ScrollAnimation delay={200}>
              <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Have a project in mind? Need a quote? We&apos;d love to hear from you. Reach out and let&apos;s build something great together.
              </p>
            </ScrollAnimation>
          </div>
        </section>

        {/* Branches Section */}
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ScrollAnimation>
              <div className="text-center mb-4">
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Find Us</span>
                </div>
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Our Branches</h2>
            </ScrollAnimation>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <ScrollAnimation delay={200}>
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-red-700 hover-lift">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Karachi</h3>
                  <p className="text-red-700 text-sm font-semibold mb-3">Headquarters</p>
                  <p className="text-gray-600 mb-4">Plot 42, SITE Industrial Area<br/>Karachi 75700, Pakistan</p>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      Tel: <a href="tel:+923001234567" className="text-red-700 hover:underline">+92 300 123 4567</a>
                    </p>
                    <p className="text-gray-700">
                      Email: <a href="mailto:info@hxtrading.pk" className="text-red-700 hover:underline">info@hxtrading.pk</a>
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={400}>
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-red-700 hover-lift">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Lahore</h3>
                  <p className="text-gray-600 mb-4">Office 15, Industrial Estate<br/>Kot Lakhpat, Lahore 54770<br/>Pakistan</p>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      Tel: <a href="tel:+923009876543" className="text-red-700 hover:underline">+92 300 987 6543</a>
                    </p>
                    <p className="text-gray-700">
                      Email: <a href="mailto:lahore@hxtrading.pk" className="text-red-700 hover:underline">lahore@hxtrading.pk</a>
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
              <ScrollAnimation delay={600}>
                <div className="bg-white p-8 rounded-2xl shadow-lg border-t-4 border-red-700 hover-lift">
                  <div className="w-12 h-12 bg-red-100 rounded-xl flex items-center justify-center mb-4">
                    <svg className="w-6 h-6 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">Islamabad</h3>
                  <p className="text-gray-600 mb-4">Blue Area, Jinnah Avenue<br/>Islamabad 44000<br/>Pakistan</p>
                  <div className="space-y-2 text-sm">
                    <p className="text-gray-700">
                      Tel: <a href="tel:+923005551234" className="text-red-700 hover:underline">+92 300 555 1234</a>
                    </p>
                    <p className="text-gray-700">
                      Email: <a href="mailto:islamabad@hxtrading.pk" className="text-red-700 hover:underline">islamabad@hxtrading.pk</a>
                    </p>
                  </div>
                </div>
              </ScrollAnimation>
            </div>
          </div>
        </section>

        {/* Contact Form + Map Section */}
        <section className="bg-gray-50">
          <div className="flex flex-col lg:flex-row">
            {/* Left: Contact Form */}
            <div className="flex-1 px-6 sm:px-12 lg:px-16 py-16">
              <ScrollAnimation>
                <div className="inline-block bg-red-700 px-4 py-1.5 rounded mb-5">
                  <span className="text-white text-sm font-semibold tracking-widest uppercase">Contact Us</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">Send us a Message</h2>
              </ScrollAnimation>

              <ScrollAnimation delay={200}>
                <form onSubmit={handleSubmit} className="space-y-5 max-w-xl">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Full Name"
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-sm"
                      />
                    </div>
                    <div>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Your Email"
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-sm"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Phone Number"
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-sm"
                      />
                    </div>
                    <div>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Subject"
                        required
                        className="w-full px-5 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Message"
                      rows={6}
                      required
                      className="w-full px-5 py-3.5 rounded-xl border border-gray-300 bg-white text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all duration-200 resize-none text-sm"
                    ></textarea>
                  </div>

                  {/* Success Message */}
                  {sent && (
                    <div className="bg-green-50 border border-green-200 text-green-700 px-5 py-3.5 rounded-xl flex items-center gap-3">
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-sm font-medium">{successMessage}</span>
                    </div>
                  )}

                  {/* Error Message */}
                  {error && (
                    <div className="bg-red-50 border border-red-200 text-red-700 px-5 py-3.5 rounded-xl flex items-center gap-3">
                      <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-sm font-medium">{error}</span>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="bg-red-700 hover:bg-red-800 text-white px-10 py-4 rounded-xl font-semibold text-base transition-all duration-300 hover:shadow-xl hover:-translate-y-0.5 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 flex items-center gap-2"
                  >
                    {sending ? (
                      <>
                        <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Sending...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              </ScrollAnimation>
            </div>

            {/* Right: Google Map */}
            <div className="flex-1 min-h-[400px] lg:min-h-0">
              <iframe
                src="https://maps.google.com/maps?q=Pakistan&t=m&z=5&output=embed&iwloc=near"
                title="HX Trading & Contracting Co. - Pakistan"
                aria-label="Pakistan"
                className="w-full h-full min-h-[400px] lg:min-h-[600px] border-0"
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}