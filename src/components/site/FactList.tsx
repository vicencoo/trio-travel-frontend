import type { ReactNode } from "react";

export type Fact = { icon: ReactNode; label: string; value: ReactNode };

type FactListProps = {
  facts: Fact[];
  columns?: 2 | 3 | 4;
};

const COLUMNS = {
  2: "grid-cols-2",
  3: "grid-cols-2 md:grid-cols-3",
  4: "grid-cols-2 md:grid-cols-4",
};

// Key figures of a property, package or apartment
export const FactList = ({ facts, columns = 4 }: FactListProps) => (
  <dl
    className={`grid gap-px overflow-hidden rounded-[1.5rem] bg-ink-100 ring-1 ring-ink/[0.06] ${COLUMNS[columns]}`}
  >
    {facts.map((fact) => (
      <div key={fact.label} className="flex flex-col gap-3 bg-white p-5">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-50 text-brand">
          {fact.icon}
        </span>
        <div className="flex flex-col gap-0.5">
          <dd className="font-display text-xl font-medium text-ink first-letter:uppercase">
            {fact.value}
          </dd>
          <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-ink-500">
            {fact.label}
          </dt>
        </div>
      </div>
    ))}
  </dl>
);
