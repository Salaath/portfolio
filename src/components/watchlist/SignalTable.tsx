// Research findings as one table, the way the interview deck lays them out:
// the signal, what we saw, what it told us and what we did. No cards, just rules.
// Below md each row stacks.

const PURPLE = "#5B2EBD";

export type Signal = { stat: string; saw: string; told: string; did: string };

export function SignalTable({ items }: { items: Signal[] }) {
  return (
    <div>
      <div className="hidden grid-cols-[9rem_1.35fr_1fr_1fr] gap-8 border-b border-ink pb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-muted md:grid">
        <span>Signal</span>
        <span>What we saw</span>
        <span>What it told us</span>
        <span>What we did</span>
      </div>
      <ol>
        {items.map((f, i) => (
          <li key={f.told} data-fade data-delay={String(i * 0.04)}
            className="grid gap-3 border-b border-line py-7 md:grid-cols-[9rem_1.35fr_1fr_1fr] md:gap-8">
            <b className="text-[2.5rem] font-semibold leading-none tracking-[-0.05em] md:text-[2.75rem]" style={{ color: PURPLE }}>{f.stat}</b>
            <p className="text-[15px] leading-relaxed text-muted md:pt-1">{f.saw}</p>
            <h4 className="text-xl font-semibold leading-[1.2] tracking-[-0.02em] md:pt-0.5">{f.told}</h4>
            <p className="text-[15px] leading-relaxed text-muted md:pt-1">
              <span aria-hidden className="mr-1.5 md:hidden" style={{ color: PURPLE }}>→</span>
              {f.did}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
