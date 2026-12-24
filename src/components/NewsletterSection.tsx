"use client";

import { useState } from "react";
import { Sparkles, Check } from "lucide-react";
import { Container } from "./Container";

export function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  return (
    <section
      aria-label="Newsletter Signup"
      className="py-16"
    >
      <Container>
        <div className="rounded-[28px] bg-[#141416] px-6 py-12 sm:px-14 text-white flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-lg">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#FF8C9B]">
              <Sparkles className="h-3.5 w-3.5" /> Member Perks
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
              Take 15% off your first curated order.
            </h2>
            <p className="mt-2 text-sm text-white/70">
              Early access to seasonal lighting drops, bridal atelier releases,
              and private flash events. Zero spam.
            </p>
          </div>

          {submitted ? (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#0F766E] px-6 py-3.5 text-sm font-semibold text-white">
              <Check className="h-4 w-4" />
              <span>You&apos;re in! Use code LIGHT15 at checkout.</span>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                if (email.trim()) setSubmitted(true);
              }}
              className="flex w-full max-w-md flex-col sm:flex-row gap-2.5"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 rounded-full bg-white/10 border border-white/15 px-5 py-3 text-sm text-white placeholder:text-white/50 focus:border-white focus:outline-none"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-[#E61938] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#c4122e] cursor-pointer"
              >
                Unlock 15% Off
              </button>
            </form>
          )}
        </div>
      </Container>
    </section>
  );
}
