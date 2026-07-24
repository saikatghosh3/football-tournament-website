'use client';

import Header from '@/components/header';
import Footer from '@/components/footer';
import { contactInfo } from '@/lib/mock-data';
import { useState } from 'react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 3000);
  };

  return (
    <>
      <Header />
      <main className="min-h-screen pt-12 pb-20">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Get in <span className="text-accent">Touch</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              Have questions about the tournament? We&apos;d love to hear from you.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Contact Info */}
            <div className="lg:col-span-1">
              <div className="space-y-8">
                {/* Address */}
                <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 hover:border-accent transition-all">
                  <div className="text-3xl mb-3">📍</div>
                  <h3 className="text-lg font-bold text-white mb-2">Address</h3>
                  <p className="text-muted-foreground text-sm">{contactInfo.address}</p>
                </div>

                {/* Phone */}
                <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 hover:border-accent transition-all">
                  <div className="text-3xl mb-3">📞</div>
                  <h3 className="text-lg font-bold text-white mb-2">Phone</h3>
                  <a
                    href={`tel:${contactInfo.phone}`}
                    className="text-accent hover:text-primary transition-colors font-semibold"
                  >
                    {contactInfo.phone}
                  </a>
                </div>

                {/* Email */}
                <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6 hover:border-accent transition-all">
                  <div className="text-3xl mb-3">✉️</div>
                  <h3 className="text-lg font-bold text-white mb-2">Email</h3>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="text-accent hover:text-primary transition-colors font-semibold break-all"
                  >
                    {contactInfo.email}
                  </a>
                </div>

                {/* Social Links */}
                <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Follow Us</h3>
                  <div className="flex gap-3">
                    <a
                      href={contactInfo.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all transform hover:scale-110"
                      aria-label="Facebook"
                    >
                      f
                    </a>
                    <a
                      href={contactInfo.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-12 h-12 rounded-full bg-accent/20 border border-accent/50 flex items-center justify-center text-accent hover:bg-accent hover:text-white transition-all transform hover:scale-110"
                      aria-label="Instagram"
                    >
                      📷
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg p-8">
                {submitted ? (
                  <div className="text-center py-12">
                    <div className="text-5xl mb-4">✓</div>
                    <h3 className="text-2xl font-bold text-white mb-2">Thank You!</h3>
                    <p className="text-muted-foreground">
                      We&apos;ve received your message and will get back to you soon.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {/* Name */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Name</label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white placeholder-muted-foreground focus:border-accent focus:outline-none transition-colors"
                        placeholder="Your name"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white placeholder-muted-foreground focus:border-accent focus:outline-none transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    {/* Phone */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Phone (Optional)</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white placeholder-muted-foreground focus:border-accent focus:outline-none transition-colors"
                        placeholder="Your phone number"
                      />
                    </div>

                    {/* Subject */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Subject</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        required
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white placeholder-muted-foreground focus:border-accent focus:outline-none transition-colors"
                        placeholder="Message subject"
                      />
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block text-white font-semibold mb-2">Message</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows="6"
                        className="w-full bg-background border border-border rounded-lg px-4 py-3 text-white placeholder-muted-foreground focus:border-accent focus:outline-none transition-colors resize-none"
                        placeholder="Your message..."
                      ></textarea>
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-accent/90 transition-all transform hover:scale-105"
                    >
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>

          {/* Map Section */}
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-white mb-8">Find Us</h2>
            <div className="bg-gradient-to-br from-secondary to-background border border-border rounded-lg overflow-hidden h-96">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-accent/10 to-primary/10">
                <div className="text-center">
                  <p className="text-5xl mb-3">🗺️</p>
                  <p className="text-muted-foreground">Interactive map would be displayed here</p>
                  <p className="text-sm text-muted-foreground mt-2">{contactInfo.address}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
