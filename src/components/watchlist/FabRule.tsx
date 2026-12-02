"use client";

import { useState } from "react";
import { SHOT_V, WL_IMG, WlPhone } from "./WlPhone";

// Where "create a list" sat, before and after we applied the floating-bar rule.
// After the rule, the phone's own tab bar works: tap Orders, Positions or
// Holdings to see that tab's floating bar follow the same rule.
const STATES = [
  {
    key: "v1",
    label: "First full version",
    src: "ex/v1-home",
    alt: "First full version: a + New chip at the end of the list chips, filter and sort in the floating bar",
    createNote: "+ New sits at the end of the chips, up with the lists themselves.",
    barNote: "The floating bar holds filter, sort and a menu: tools for reading a list, not making one.",
    verdict: "Breaks the rule",
  },
  {
    key: "shipped",
    label: "After the rule",
    src: "ex/r1-after",
    alt: "My lists with Add list in the middle of the floating bar, Sort to its left and More to its right",
    createNote: "Add list is the middle of the floating bar, the label everyone can read.",
    barNote: "Sort sits to its left and More to its right, each as its own round button.",
    verdict: "Follows the rule",
  },
];

// the other tabs, each with its own main action in the middle of its bar
const TABS = [
  { key: "lists", label: "My Lists", col: 1 },
  { key: "orders", label: "Orders", col: 2, src: "ex/r1-fab-orders", alt: "Open orders with Cancel in the middle of the floating bar, Filter to its left and More to its right", main: ["Cancel orders.", "Cancel is the middle of the floating bar."], bar: "Filter sits to its left and More to its right." },
  { key: "positions", label: "Positions", col: 3, src: "ex/r1-fab-positions", alt: "Positions with Square off in the middle of the floating bar, Filter to its left and More to its right", main: ["Square off.", "Square off is the middle of the floating bar."], bar: "Filter sits to its left and More to its right." },
  { key: "holdings", label: "Holdings", col: 4, src: "ex/r1-fab-holdings", alt: "Holdings with Filter as the labelled button of the floating bar and More to its right", main: ["Filter holdings.", "Filter is the labelled button of the floating bar."], bar: "More sits to its right as its own round button." },
] as const;

export function FabRule() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0);
  const s = STATES[i];
  const tab = TABS[t];
  const after = i === 1;
  const other = after && tab.key !== "lists" ? tab : null;
  return (
    <div className="grid items-center gap-10 rounded-[1.5rem] bg-white shadow-[0_0_0_1px_rgba(42,27,61,0.07)] p-6 md:grid-cols-[auto_1fr] md:p-10">
      <div className="mx-auto w-[min(250px,70vw)]">
        <WlPhone key={s.key} src={s.src} alt={other ? other.alt : s.alt}>
          {/* the other tabs sit loaded on top of My Lists and crossfade in, so a tap never waits on an image */}
          {after
            ? TABS.map((x) =>
                "src" in x ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img key={x.key} src={`${WL_IMG}/${x.src}.jpg${SHOT_V}`} alt="" aria-hidden width={720} height={1600} loading="eager" decoding="async"
                    className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-300 ease-out ${tab.key === x.key ? "opacity-100" : "opacity-0"}`} />
                ) : null,
              )
            : null}
          {after ? (
            // tap targets over the phone's own tab bar; Home has no screen here
            <div className="absolute inset-x-0 top-[87%] flex h-[7%]">
              <span className="flex-1" />
              {TABS.map((x, k) => (
                <button key={x.key} type="button" onClick={() => setT(k)} aria-label={`Show ${x.label}`} aria-pressed={t === k}
                  className="flex-1 cursor-pointer rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-[#542087]/40" />
              ))}
            </div>
          ) : null}
        </WlPhone>
        {after ? <p className="mt-4 text-center font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Tap a tab on the phone</p> : null}
      </div>
      <div>
        <div role="tablist" className="inline-flex rounded-[10px] bg-[#F4F2F7] p-1 text-sm">
          {STATES.map((x, k) => (
            <button
              key={x.key}
              role="tab"
              aria-selected={i === k}
              onClick={() => { setI(k); setT(0); }}
              className={`px-4 py-1.5 font-medium transition-all ${i === k ? "rounded-[7px] bg-white text-ink shadow-[0_0_0_1px_rgba(42,27,61,0.08)]" : "rounded-[7px] text-muted hover:text-ink"}`}
            >
              {x.label}
            </button>
          ))}
        </div>
        <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-muted">The rule</p>
        <p className="mt-2 max-w-md text-2xl font-semibold leading-tight tracking-[-0.03em]">
          Each tab’s main action lives in its floating bar. On My lists, the main action is making a list.
        </p>
        {after ? (
          <div className="mt-6 flex flex-wrap gap-2 text-[13px]">
            {TABS.map((x, k) => (
              <button key={x.key} type="button" onClick={() => setT(k)}
                className={`rounded-full border px-3 py-1 transition-colors ${t === k ? "border-[#542087] bg-[#F6F0FD] text-[#542087]" : "border-line text-muted hover:text-ink"}`}>
                {x.label}
              </button>
            ))}
          </div>
        ) : null}
        <ul className="mt-6 grid max-w-md gap-4 text-[15px] leading-snug">
          {other ? (
            <>
              <li><span><b className="font-semibold">{other.main[0]}</b> {other.main[1]}</span></li>
              <li><span><b className="font-semibold">Floating bar.</b> {other.bar}</span></li>
            </>
          ) : (
            <>
              <li><span><b className="font-semibold">Create a list.</b> {s.createNote}</span></li>
              <li><span><b className="font-semibold">Floating bar.</b> {s.barNote}</span></li>
            </>
          )}
        </ul>
        <span className={`mt-8 inline-block rounded px-2 py-1 text-[11px] font-semibold uppercase tracking-[0.06em] ${after ? "bg-[#E7F6EE] text-[#0E7A48]" : "bg-[#FDECEA] text-[#B4321F]"}`}>{s.verdict}</span>
      </div>
    </div>
  );
}
