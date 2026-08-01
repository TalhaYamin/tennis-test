import { Icon } from "@/components/ui/Icon";
import { yearBars } from "@/lib/chart-data";

export function YearStatisticCard() {
  return (
    <section className="relative w-full overflow-hidden rounded-3xl bg-white pb-6 shadow-[var(--shadow-card)]">
      <div className="flex items-center justify-between px-6 pt-8 sm:px-8 sm:pt-10">
        <button type="button" aria-label="Previous year" className="size-5">
          <Icon src="/icons/arrow-left.svg" size={20} alt="" />
        </button>
        <p className="text-center text-lg font-medium tracking-wide text-primary sm:text-xl">
          2019
        </p>
        <button type="button" aria-label="Next year" className="size-5">
          <Icon src="/icons/arrow-right.svg" size={20} alt="" />
        </button>
      </div>

      <div className="mx-auto mt-5 flex h-40 max-w-[90%] items-end justify-between gap-1 px-2 sm:h-44">
        {yearBars.map((bar) => (
          <div key={bar.label} className="flex flex-1 flex-col items-center">
            <div className="relative h-32 w-full max-w-[13px] sm:h-36">
              <span className="absolute left-1/2 top-0 h-full w-0.5 -translate-x-1/2 rounded-full bg-[#eff3fe]" />
              <span
                className="absolute bottom-0 left-1/2 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#f44771] to-[#fd29b5]"
                style={{ height: `${(bar.pink / 130) * 100}%` }}
              />
              <span
                className="absolute left-1/2 w-1 -translate-x-1/2 rounded-full bg-gradient-to-b from-[#4262fe] to-[#c059ff]"
                style={{
                  height: `${(bar.blue / 130) * 100}%`,
                  bottom: `calc(${(bar.pink / 130) * 100}% + 6px)`,
                }}
              />
            </div>
            <p className="mt-2 text-center text-[10px] tracking-wide text-soft">
              {bar.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
