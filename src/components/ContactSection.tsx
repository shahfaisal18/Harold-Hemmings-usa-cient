import React, { useState } from 'react';
import { Mail, Phone, Send, Check } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    // Simulate sending message
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');

    setTimeout(() => {
      setSubmitted(false);
    }, 5000);
  };

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Contact info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-xs font-semibold text-emerald-800 uppercase tracking-widest block mb-1">
                Get In Touch
              </span>
              <h2 className="text-3xl sm:text-4xl font-serif font-bold text-neutral-900 tracking-tight leading-snug">
                Contact Us
              </h2>
              <p className="text-neutral-500 font-sans mt-3 text-base">
                We'd love to hear from you. Reach out with any questions, partnership proposals, or product inquiries.
              </p>
            </div>

            {/* Custom Contact Cards */}
            <div className="space-y-4 pt-4">
              {/* Email Link */}
              <a 
                href="mailto:techguy524@gmail.com"
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-100 transition-all hover:bg-neutral-100/50 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-neutral-100 flex items-center justify-center text-emerald-700 shrink-0 shadow-2xs group-hover:bg-emerald-800 group-hover:text-white transition-all">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Email</p>
                  <p className="text-sm font-bold text-neutral-800 mt-0.5">techguy524@gmail.com</p>
                </div>
              </a>

              {/* Phone Link */}
              <a 
                href="tel:1-856-308-4389"
                className="flex items-center gap-4 p-4 rounded-2xl bg-neutral-50 border border-neutral-100 transition-all hover:bg-neutral-100/50 group"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-neutral-100 flex items-center justify-center text-emerald-700 shrink-0 shadow-2xs group-hover:bg-emerald-800 group-hover:text-white transition-all">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-bold text-neutral-800 mt-0.5">1-856-308-4389</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: Send Message Form Card */}
          <div className="lg:col-span-7">
            <div className="bg-neutral-50 border border-neutral-100/80 rounded-3xl p-8 sm:p-10 shadow-3xs">
              <h3 className="text-xl font-bold text-neutral-900 font-sans tracking-tight mb-2">
                Send a Message
              </h3>
              <p className="text-xs text-neutral-500 mb-6">Fill in the fields below and our team will get back to you within 24 working hours.</p>

              {submitted && (
                <div className="mb-6 p-4 bg-emerald-100 border border-emerald-200 rounded-2xl flex items-center gap-3 text-emerald-950 text-xs font-semibold animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="w-5 h-5 rounded-full bg-emerald-700 flex items-center justify-center text-white shrink-0">
                    <Check className="w-3.5 h-3.5" />
                  </div>
                  <span>Your message has been sent successfully! Thank you for writing to us.</span>
                </div>
              )}

              <form onSubmit={handleSendMessage} className="space-y-5">
                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="w-full bg-white border border-neutral-200 focus:border-emerald-700 rounded-xl px-4 py-3 text-sm text-neutral-800 outline-none transition-all"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-white border border-neutral-200 focus:border-emerald-700 rounded-xl px-4 py-3 text-sm text-neutral-800 outline-none transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="How can we help?"
                    className="w-full bg-white border border-neutral-200 focus:border-emerald-700 rounded-xl px-4 py-3 text-sm text-neutral-800 outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit Send Button */}
                <button
                  type="submit"
                  className="bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm px-6 py-3 rounded-full transition-colors cursor-pointer shadow-sm flex items-center gap-2 justify-center"
                >
                  <Send className="w-4 h-4" /> Send Message
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
