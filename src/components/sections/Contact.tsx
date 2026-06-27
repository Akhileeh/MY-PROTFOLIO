'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { portfolioData } from '@/data/portfolio';
import { MouseGlow } from '@/components/MouseGlow';
import { Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

interface ContactFormInputs {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function Contact() {
  const data = portfolioData.contact;
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormInputs>();

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const onSubmit = async (_formData: ContactFormInputs) => {
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    // Simulate API pipeline delay (Mocking EmailJS / custom serverless submission)
    try {
      await new Promise((resolve) => setTimeout(resolve, 1800));
      setSubmitStatus('success');
      reset();
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20 md:py-24 relative overflow-hidden bg-background bg-grid-pattern">
      {/* Background glow structures */}
      <div className="absolute top-1/4 left-1/4 -z-10 w-96 h-96 rounded-full bg-blue-500/5 blur-[120px] dark:bg-blue-600/5 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 -z-10 w-80 h-80 rounded-full bg-purple-500/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="mb-10 sm:mb-16 text-center">
          <h2 className="text-xs font-bold uppercase tracking-widest text-blue-600 dark:text-cyan-400 mb-2">
            10 . GET IN TOUCH
          </h2>
          <h3 className="font-extrabold tracking-tight" style={{ fontSize: 'clamp(1.5rem, 5vw, 2.25rem)' }}>
            Contact Me
          </h3>
        </div>

        {/* Contact double column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          
          {/* Left Column: Coordinates & Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              
              {/* Email Card */}
              <MouseGlow className="p-5 flex items-center gap-4">
                <span className="p-3 bg-blue-600/10 text-blue-600 dark:text-cyan-400 rounded-xl">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Email Me</div>
                  <a href={`mailto:${data.email}`} className="text-sm sm:text-base font-bold hover:underline">{data.email}</a>
                </div>
              </MouseGlow>

              {/* Phone Card */}
              <MouseGlow className="p-5 flex items-center gap-4">
                <span className="p-3 bg-cyan-600/10 text-cyan-500 rounded-xl">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Call Me</div>
                  <a href={`tel:${data.phone}`} className="text-sm sm:text-base font-bold hover:underline">{data.phone}</a>
                </div>
              </MouseGlow>

              {/* Location Card */}
              <MouseGlow className="p-5 flex items-center gap-4">
                <span className="p-3 bg-purple-600/10 text-purple-500 rounded-xl">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-[10px] uppercase font-bold tracking-widest text-text-muted">Location</div>
                  <div className="text-sm sm:text-base font-bold">{data.location}</div>
                </div>
              </MouseGlow>

            </div>

            {/* Google Maps Styled Vector Placeholder */}
            <MouseGlow className="p-6 h-60 flex flex-col justify-between overflow-hidden relative">
              <div className="absolute inset-0 bg-slate-50 dark:bg-slate-900 opacity-60 z-0" />
              
              {/* Map grid lines */}
              <svg className="absolute inset-0 h-full w-full stroke-slate-200 dark:stroke-slate-800 z-0" fill="none">
                <defs>
                  <pattern id="map-pattern" width="30" height="30" patternUnits="userSpaceOnUse">
                    <path d="M 30 0 L 0 0 0 30" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#map-pattern)" />
                {/* Simulated map route */}
                <path d="M -20 120 Q 180 80 220 180 T 450 140" stroke="rgba(37, 99, 235, 0.4)" strokeWidth="3" />
                <circle cx="220" cy="180" r="8" fill="#2563EB" className="animate-ping" />
                <circle cx="220" cy="180" r="5" fill="#2563EB" />
              </svg>

              <div className="relative z-10 flex flex-col h-full justify-between">
                <div className="flex justify-between items-start">
                  <span className="px-2.5 py-1 rounded bg-blue-600 text-white text-[10px] font-bold tracking-widest">MAP PREVIEW</span>
                  <span className="text-xs text-text-muted font-bold flex items-center gap-1">
                    <MapPin className="h-3 w-3" /> SF Bay Area
                  </span>
                </div>
                <div className="text-xs text-text-muted pt-2 border-t border-card-border/80">
                  Latitude: 37.7749&deg; N, Longitude: -122.4194&deg; W
                </div>
              </div>
            </MouseGlow>

            {/* Social Row link grids */}
            <div className="flex items-center gap-4">
              <a
                href={data.github}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-card-border bg-card-bg hover:border-card-border-hover text-foreground/80 hover:text-foreground transition-all font-semibold text-sm cursor-pointer shadow-sm"
              >
                <FaGithub className="h-4 w-4" /> GitHub
              </a>
              <a
                href={data.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-card-border bg-card-bg hover:border-card-border-hover text-foreground/80 hover:text-foreground transition-all font-semibold text-sm cursor-pointer shadow-sm"
              >
                <FaLinkedin className="h-4 w-4" /> LinkedIn
              </a>
            </div>

          </div>

          {/* Right Column: Contact Input Form */}
          <div className="lg:col-span-7">
            <MouseGlow className="p-5 sm:p-8 h-full flex flex-col justify-between">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  
                  {/* Name field */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-text-muted">Your Name</label>
                    <input
                      id="name"
                      type="text"
                      className={`w-full px-4 py-3 min-h-[44px] rounded-lg border bg-background/50 focus:bg-background outline-none transition-all text-sm ${
                        errors.name ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-card-border focus:border-blue-500'
                      }`}
                      placeholder="John Doe"
                      {...register('name', { required: 'Name is required' })}
                    />
                    {errors.name && (
                      <span className="text-xs font-semibold text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.name.message}
                      </span>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-text-muted">Email Address</label>
                    <input
                      id="email"
                      type="email"
                      className={`w-full px-4 py-3 min-h-[44px] rounded-lg border bg-background/50 focus:bg-background outline-none transition-all text-sm ${
                        errors.email ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-card-border focus:border-blue-500'
                      }`}
                      placeholder="john@example.com"
                      {...register('email', {
                        required: 'Email is required',
                        pattern: { value: /^\S+@\S+$/i, message: 'Invalid email address' }
                      })}
                    />
                    {errors.email && (
                      <span className="text-xs font-semibold text-red-500 flex items-center gap-1 mt-1">
                        <AlertCircle className="h-3.5 w-3.5" /> {errors.email.message}
                      </span>
                    )}
                  </div>

                </div>

                {/* Subject field */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-bold uppercase tracking-wider text-text-muted">Subject</label>
                  <input
                    id="subject"
                    type="text"
                    className={`w-full px-4 py-3 min-h-[44px] rounded-lg border bg-background/50 focus:bg-background outline-none transition-all text-sm ${
                      errors.subject ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-card-border focus:border-blue-500'
                    }`}
                    placeholder="Project Collaboration"
                    {...register('subject', { required: 'Subject is required' })}
                  />
                  {errors.subject && (
                    <span className="text-xs font-semibold text-red-500 flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.subject.message}
                    </span>
                  )}
                </div>

                {/* Message field */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-text-muted">Message</label>
                  <textarea
                    id="message"
                    rows={5}
                    className={`w-full px-4 py-3 rounded-lg border bg-background/50 focus:bg-background outline-none transition-all text-sm resize-none ${
                      errors.message ? 'border-red-500 focus:ring-1 focus:ring-red-500' : 'border-card-border focus:border-blue-500'
                    }`}
                    placeholder="Hello Akhil, I'd like to collaborate..."
                    {...register('message', { required: 'Message is required' })}
                  />
                  {errors.message && (
                    <span className="text-xs font-semibold text-red-500 flex items-center gap-1 mt-1">
                      <AlertCircle className="h-3.5 w-3.5" /> {errors.message.message}
                    </span>
                  )}
                </div>

                {/* Form feedback status alerts */}
                {submitStatus === 'success' && (
                  <div className="p-4 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-lg flex items-center gap-2 text-sm font-semibold">
                    <CheckCircle2 className="h-5 w-5 shrink-0" />
                    Your message was submitted successfully!
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="p-4 bg-red-50 dark:bg-red-500/10 border border-red-200 dark:border-red-500/20 text-red-600 dark:text-red-400 rounded-lg flex items-center gap-2 text-sm font-semibold">
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    Oops! Something went wrong. Please try again later.
                  </div>
                )}

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[48px] py-3.5 px-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-600/60 text-white rounded-lg font-semibold transition-all shadow hover:shadow-blue-500/10 flex items-center justify-center gap-2 cursor-pointer disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>

              </form>
            </MouseGlow>
          </div>

        </div>
      </div>
    </section>
  );
}
export { Contact };
