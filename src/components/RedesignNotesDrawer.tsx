"use client";

import { useState } from "react";
import { Sparkles, X, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";
import { REDESIGN_NOTES } from "@/data/catalog";

export function RedesignNotesDrawer() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#141416] px-4 py-2.5 text-xs font-semibold text-white shadow-lg shadow-black/20 ring-1 ring-white/10 transition hover:bg-[#E61938] cursor-pointer"
        aria-label="Open Demo Pitch Notes"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#FFD166]" />
        <span>Demo Pitch Notes</span>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex justify-start">
          <div
            className="absolute inset-0 bg-black/45 backdrop-blur-[2px]"
            onClick={() => setOpen(false)}
          />
          <aside className="relative z-10 flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
            <div className="flex items-start justify-between border-b border-[#E8E8EC] px-6 py-5">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E61938]/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#E61938]">
                  Client Presentation
                </span>
                <h2 className="mt-2 text-lg font-bold tracking-tight text-[#141416]">
                  LightInTheBox Redesign Pitch
                </h2>
                <p className="mt-0.5 text-xs text-[#63636B]">
                  Key UX & conversion upgrades over the existing storefront.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded-full p-2 text-[#63636B] transition hover:bg-[#F5F5F7] hover:text-[#141416] cursor-pointer"
                aria-label="Close pitch notes"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
              {REDESIGN_NOTES.map((note, idx) => (
                <div
                  key={note.area}
                  className="rounded-xl border border-[#E8E8EC] bg-[#FAFAFC] p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#141416]">
                      {idx + 1}. {note.area}
                    </h3>
                  </div>

                  <div className="mt-3 space-y-2 text-xs leading-relaxed">
                    <div className="flex items-start gap-2 text-[#63636B]">
                      <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-600" />
                      <p>
                        <span className="font-semibold text-[#141416]">Before:</span>{" "}
                        {note.before}
                      </p>
                    </div>
                    <div className="flex items-start gap-2 text-[#32323A]">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0F766E]" />
                      <p>
                        <span className="font-semibold text-[#141416]">After:</span>{" "}
                        {note.after}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 border-t border-[#E8E8EC] pt-2.5 text-[11px] font-semibold text-[#E61938]">
                    <ArrowRight className="h-3 w-3" />
                    <span>{note.impact}</span>
                  </div>
                </div>
              ))}

              <div className="rounded-xl bg-[#141416] p-4 text-white">
                <p className="text-xs font-semibold uppercase tracking-wider text-white/60">
                  Demo Test Tip
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-white/85">
                  Try switching currencies in the top bar, opening{" "}
                  <strong className="text-white">Find My Size</strong> on any dress,
                  searching &ldquo;brass&rdquo; or &ldquo;satin&rdquo;, and applying
                  promo code{" "}
                  <code className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[11px] text-white">
                    LIGHT15
                  </code>{" "}
                  inside the shopping bag.
                </p>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
