"use client";

import { useState } from "react";
import { WlPhone } from "./WlPhone";

export type Opt = {
  label: string;
  verdict?: string;
  picked?: boolean;
  shots: { src: string; caption: string }[];
  notes: string[];
};

/** Design options from one round, side by side. Tabs switch option; phones show its screens. */
export function OptionSwitch({ title, options, footer, intro }: { title: string; options: Opt[]; footer?: React.ReactNode; intro?: React.ReactNode }) {
  const [i, setI] = useState(0);
  const o = options[i];
  return (
    <div className="overflow-hidden rounded-[1.5rem] bg-white shadow-[0_0_0_1px_rgba(42,27,61,0.07)]">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line px-5 py-4 md:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">{title}</p>
        <div role="tablist" className="flex flex-wrap gap-1 rounded-[10px] bg-[#F4F2F7] p-1 text-sm">
          {options.map((x, k) => (
            <button
              key={x.label}
              role="tab"
              aria-selected={i === k}
              onClick={() => setI(k)}
              className={`px-3.5 py-1.5 font-medium transition-all ${i === k ? "rounded-[7px] bg-white text-ink shadow-[0_0_0_1px_rgba(42,27,61,0.08)]" : "rounded-[7px] text-muted hover:text-ink"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
      </div>
      {/* the decision these options came from, read before switching between them */}
      {intro ? <div className="border-b border-line px-5 py-6 md:px-8 md:py-8">{intro}</div> : null}
      <div key={i} className="grid gap-8 p-5 [animation:osIn_.45s_ease_both] md:p-8 lg:grid-cols-[1fr_17rem]">
        {/* the strip only scrolls on narrow screens; a scroller clips the phones' soft shadows, so its
            padding runs out to the card's edge and on wide screens it doesn't clip at all */}
        <div className="-mx-5 -mb-5 flex gap-4 overflow-x-auto px-5 pb-16 md:-mx-8 md:-mb-8 md:gap-6 md:px-8 md:pb-20 lg:m-0 lg:overflow-visible lg:p-0">
          {o.shots.map((s) => (
            <figure key={s.src} className="w-[min(11.5rem,42vw)] shrink-0 md:w-[12.5rem]">
              <WlPhone src={s.src} alt={s.caption} />
              <figcaption className="mt-3 text-[13px] leading-snug text-muted">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
        <div>
          {o.verdict && (
            <span className={`inline-block rounded px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${o.picked ? "bg-[#E7F6EE] text-[#0E7A48]" : "bg-[#F3F3F1] text-muted"}`}>{o.verdict}</span>
          )}
          <ul className="mt-4 grid gap-3">
            {o.notes.map((n) => (
              <li key={n} className="border-l-2 border-[#5B2EBD]/40 pl-3 text-[15px] leading-snug">{n}</li>
            ))}
          </ul>
        </div>
      </div>
      {footer && <div className="border-t border-line bg-[#FAF9F7] px-5 py-4 text-sm text-muted md:px-8">{footer}</div>}
      <style>{`@keyframes osIn{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}`}</style>
    </div>
  );
}
