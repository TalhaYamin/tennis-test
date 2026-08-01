"use client";

import { useState } from "react";
import { Icon } from "@/components/ui/Icon";

const tabs = ["Singles", "Doubles", "Mixed Doubles"] as const;

export function LatestScoresCard() {
  const [active, setActive] = useState<(typeof tabs)[number]>("Singles");

  return (
    <section className="w-full rounded-3xl bg-white px-5 py-4 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-medium tracking-wide text-primary sm:text-xl">
          Latest Scores
        </h2>
        <button
          type="button"
          className="shrink-0 text-sm font-semibold tracking-wide text-[#276bf0]"
        >
          View All
        </button>
      </div>

      <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2">
        {tabs.map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActive(tab)}
            className={
              active === tab
                ? "rounded-md bg-[#dcfaf8] px-1.5 py-1 text-sm font-medium tracking-wide text-[#16dbcc]"
                : "text-sm tracking-wide text-soft"
            }
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2.5">
          <Icon src="/icons/account.svg" size={20} alt="" />
          <p className="truncate text-sm tracking-wide text-[#121212]">
            WTA - SINGLES: Australia Open, hard
          </p>
        </div>
        <Icon src="/icons/star.svg" size={20} alt="" />
      </div>

      <div className="mt-3 grid grid-cols-[minmax(0,1fr)_auto_auto_auto_auto] items-center gap-x-4 gap-y-2.5 text-sm tracking-wide sm:gap-x-8">
        <p className="truncate font-semibold text-[#121212]">Anindita R. (IDN)</p>
        <p className="text-center font-semibold text-[#121212]">2</p>
        <p className="text-center text-[#121212]">6</p>
        <p className="text-center text-[#121212]">6</p>
        <span className="flex h-6 min-w-[2.75rem] items-center justify-center rounded-md bg-[#fff5d9] px-2 text-sm font-semibold tracking-wide text-[#ffbb38]">
          WIN
        </span>

        <p className="truncate text-[#121212]">Naomi O. (JPN)</p>
        <p className="text-center font-semibold text-[#121212]">0</p>
        <p className="text-center text-[#121212]">3</p>
        <p className="text-center text-[#121212]">1</p>
        <span />
      </div>
    </section>
  );
}
