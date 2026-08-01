"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import { MobileNav } from "@/components/layout/MobileNav";
import { NextMatchCard } from "@/components/cards/NextMatchCard";
import { StatisticSection } from "@/components/cards/StatisticSection";
import { RankingsSection } from "@/components/cards/RankingsSection";
import { ProfileCard } from "@/components/cards/ProfileCard";
import { LatestScoresCard } from "@/components/cards/LatestScoresCard";
import { UpgradeCard } from "@/components/cards/UpgradeCard";

export function Dashboard() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden bg-page font-[family-name:var(--font-poppins)]">
      <Sidebar />

      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <MobileNav open={open} onToggle={() => setOpen((v) => !v)} />
        <Header scrolled={scrolled} />

        <main
          className="min-h-0 flex-1 overflow-y-auto px-4 pb-5 sm:px-6 sm:pb-6 lg:px-8 lg:pb-7"
          onScroll={(e) => {
            setScrolled(e.currentTarget.scrollTop > 8);
          }}
        >
          <div className="grid grid-cols-1 items-start gap-5 pt-14 lg:grid-cols-[minmax(0,1.4fr)_minmax(280px,0.95fr)] lg:gap-6 xl:gap-7">
            <div className="flex min-w-0 flex-col gap-5">
              <NextMatchCard />
              <StatisticSection />
              <RankingsSection />
            </div>

            <div className="relative z-10 flex min-w-0 flex-col gap-5 overflow-visible">
              <ProfileCard />
              <LatestScoresCard />
            </div>
          </div>

          <div className="mt-8 flex justify-center pb-4 xl:hidden">
            <UpgradeCard />
          </div>
        </main>
      </div>
    </div>
  );
}
