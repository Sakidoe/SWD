'use client';

import { FormEvent, useState } from 'react';

const inputStyles =
  'w-full rounded-[14px] border border-white/25 bg-white/10 px-5 py-3.5 font-raleway text-base text-white placeholder:text-white/40 outline-none backdrop-blur-sm transition focus:border-highlight-blue focus:bg-white/15';

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // TODO: wire this up to a backend / email service.
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="flex min-h-[380px] flex-col items-center justify-center rounded-[20px] border border-white/20 bg-white/10 p-10 text-center backdrop-blur-sm">
        {/* bottle-away checkmark */}
        <svg
          viewBox="0 0 64 64"
          className="h-16 w-16"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle cx="32" cy="32" r="30" fill="none" stroke="#9EE7E5" strokeWidth="3" />
          <path
            d="M20 33 l8 8 16 -18"
            fill="none"
            stroke="#FFC53D"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <h3 className="mt-6 font-raleway text-2xl font-bold text-white">
          Message sent!
        </h3>
        <p className="mt-3 max-w-[380px] font-raleway text-sm leading-[160%] text-white/70">
          Thanks for reaching out! We will read your message and get back to you soon.
        </p>
        <button
          onClick={() => setSubmitted(false)}
          className="mt-8 rounded-[100px] bg-highlight-yellow px-8 py-3 font-raleway text-base font-bold text-text-dark transition hover:brightness-110"
        >
          Send another
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div className="flex flex-col gap-5 sm:flex-row">
        <label className="flex w-full flex-col gap-2">
          <span className="font-raleway text-sm font-semibold tracking-[0.5px] text-white/80">
            Name
          </span>
          <input
            type="text"
            name="name"
            required
            placeholder="Your name"
            className={inputStyles}
          />
        </label>
        <label className="flex w-full flex-col gap-2">
          <span className="font-raleway text-sm font-semibold tracking-[0.5px] text-white/80">
            Email
          </span>
          <input
            type="email"
            name="email"
            required
            placeholder="you@example.com"
            className={inputStyles}
          />
        </label>
      </div>

      <label className="flex flex-col gap-2">
        <span className="font-raleway text-sm font-semibold tracking-[0.5px] text-white/80">
          Subject
        </span>
        <input
          type="text"
          name="subject"
          placeholder="What's this about?"
          className={inputStyles}
        />
      </label>

      <label className="flex flex-col gap-2">
        <span className="font-raleway text-sm font-semibold tracking-[0.5px] text-white/80">
          Message
        </span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="Tell us about your project..."
          className={`${inputStyles} resize-y`}
        />
      </label>

      <button
        type="submit"
        className="mt-2 self-start rounded-[100px] bg-highlight-yellow px-10 py-3.5 font-raleway text-lg font-bold tracking-[0.4px] text-text-dark shadow-[0px_5px_40px_0px_rgba(255,197,61,0.25)] transition hover:brightness-110"
      >
        Send Message
      </button>
    </form>
  );
}
