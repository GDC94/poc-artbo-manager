"use client";

import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

import { NOMINEE_SLOTS, type NomineeKind, nomineesPath, slotLabel } from "@/lib/nominees/fields";
import { type Nominee, readNominees } from "@/lib/nominees/storage";
import { cn } from "@/lib/utils";

/** The three nominee slots of `kind`, side by side from `md`, each linking to its form. */
export function NomineeSlotList({ kind }: { kind: NomineeKind }) {
  // null until localStorage is read after mount, so the server markup stays stable.
  const [nominees, setNominees] = useState<Nominee[] | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNominees(readNominees().filter((n) => n.kind === kind));
  }, [kind]);

  return (
    <ul className="grid grid-cols-1 gap-4 md:grid-cols-3" aria-busy={nominees === null || undefined}>
      {NOMINEE_SLOTS.map((slot) => {
        const nominee = nominees?.find((n) => n.slot === slot);
        return (
          <li key={slot}>
            <Link
              href={nomineesPath(kind, slot)}
              className="group flex h-full min-h-[148px] flex-col justify-between gap-6 rounded-xl border border-white/10 bg-[#0f0f10] p-4 outline-none transition-colors hover:border-white/25 focus-visible:ring-2 focus-visible:ring-[#0071e3] sm:p-5"
            >
              <div className="flex items-start justify-between gap-3">
                <h3 className="text-lg font-medium leading-snug text-white">{slotLabel(slot)}</h3>
                {nominees === null ? null : (
                  <span
                    className={cn(
                      "shrink-0 rounded-full border px-2 py-0.5 text-xs",
                      nominee ? "border-white/30 text-white" : "border-white/15 text-white/55",
                    )}
                  >
                    {nominee ? "Inscrito" : "Sin inscribir"}
                  </span>
                )}
              </div>
              <div className="flex items-end justify-between gap-3">
                {/* nbsp keeps the row height while the slot is free or still loading. */}
                <p className="min-w-0 truncate text-[13px] text-white/85">{nominee?.values.fullName ?? " "}</p>
                <ChevronRight
                  aria-hidden
                  className="size-4 shrink-0 text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:text-white"
                />
              </div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
