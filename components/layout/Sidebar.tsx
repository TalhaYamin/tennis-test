import { Icon } from "@/components/ui/Icon";
import { UpgradeCard } from "@/components/cards/UpgradeCard";
import { navItems } from "@/lib/nav";

export function Sidebar() {
  return (
    <aside className="hidden h-screen w-[18%] min-w-[200px] max-w-[280px] shrink-0 flex-col overflow-hidden bg-white/90 backdrop-blur-xl xl:flex">
      <div className="shrink-0 px-6 pt-7">
        <div className="flex items-center gap-3">
          <Icon src="/icons/logo.svg" size={28} alt="Tennis" />
          <span className="text-xl font-semibold text-[#2c2745]">Tennis</span>
        </div>
      </div>

      <nav className="mt-8 flex shrink-0 flex-col gap-5 px-6">
        {navItems.map((item) => (
          <div key={item.label} className="relative flex items-center gap-2.5">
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
            {item.active ? (
              <span className="absolute -right-6 h-7 w-1 rounded-full bg-blue shadow-[-2px_0_10px_2px_rgba(0,56,255,0.15)]" />
            ) : null}
          </div>
        ))}
      </nav>

      <div className="mt-4 flex min-h-0 flex-1 items-end px-3 pb-4">
        <UpgradeCard />
      </div>
    </aside>
  );
}
