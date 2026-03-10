"use client";

import { useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setSubmitted(true);
      }}
      className="rounded-[2.3rem] border border-black/8 bg-white/82 p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="First Name" placeholder="Mehdi" />
        <Input label="Last Name" placeholder="Khan" />
      </div>
      <div className="mt-4 grid gap-4 sm:grid-cols-2">
        <Input label="Email" placeholder="mehdi@example.com" />
        <Input label="Subject" placeholder="Order support" />
      </div>
      <label className="mt-4 block">
        <span className="mb-2 block text-sm text-black/60">Message</span>
        <textarea
          rows={7}
          required
          placeholder="Tell us how we can help."
          className="w-full rounded-[1.5rem] border border-black/12 bg-[#fcfaf7] px-4 py-4 outline-none placeholder:text-black/28"
        />
      </label>
      {submitted ? (
        <p className="mt-4 text-sm text-[var(--color-emerald)]">
          Message received. Our support desk will reach out shortly.
        </p>
      ) : null}
      <button className="button-primary mt-6 rounded-full px-6 py-3 text-sm uppercase tracking-[0.24em]">
        Send Message
      </button>
    </form>
  );
}

function Input({ label, placeholder }: { label: string; placeholder: string }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm text-black/60">{label}</span>
      <input
        required
        placeholder={placeholder}
        className="w-full rounded-[1.4rem] border border-black/12 bg-[#fcfaf7] px-4 py-4 outline-none placeholder:text-black/28"
      />
    </label>
  );
}
