"use client";

import { Icon } from "@/components/ui/Icon";
import { navItems } from "@/lib/nav";

type MobileNavProps = {
  open: boolean;
  onToggle: () => void;
};

export function MobileNav({ open, onToggle }: MobileNavProps) {
  return (
    <>
      <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#e8ecff]/80 bg-white/70 px-4 py-3 xl:hidden">
        <div className="flex items-center gap-3">
          <Icon src="/icons/logo.svg" size={24} alt="Tennis" />
          <span className="text-lg font-semibold text-[#2c2745]">Tennis</span>
        </div>
        <button
          type="button"
          className="flex size-10 items-center justify-center rounded-xl bg-page text-primary"
          aria-label="Menu"
          onClick={onToggle}
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {open ? (
        <nav className="flex shrink-0 flex-col gap-4 border-b border-[#e8ecff] bg-white px-4 py-4 xl:hidden">
          {navItems.map((item) => (
            <div key={item.label} className="flex items-center gap-2.5">
              <Icon src={item.icon} size={20} alt="" />
              <span
                className={`text-sm tracking-wider ${
                  item.active ? "text-blue" : "text-[#b9c0de]"
                }`}
              >
                {item.label}
              </span>
              {"live" in item && item.live ? (
                <span className="flex h-4 w-7 items-center justify-center rounded bg-[#ff1010] text-[8px] font-semibold text-white">
                  LIVE
                </span>
              ) : null}
            </div>
          ))}
        </nav>
      ) : null}
    </>
  );
}
