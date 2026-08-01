import { Icon } from "@/components/ui/Icon";

type RankingCardProps = {
  title: string;
  value: string;
  trend: "up" | "down";
  color: string;
};

export function RankingCard({ title, value, trend, color }: RankingCardProps) {
  return (
    <article
      className="relative h-24 w-full overflow-hidden rounded-3xl shadow-[var(--shadow-card)] sm:h-28"
      style={{ backgroundColor: color }}
    >
      <span className="pointer-events-none absolute -right-6 -top-8 size-28 rounded-full bg-white/15" />
      <span className="pointer-events-none absolute -bottom-10 right-2 size-24 rounded-full bg-white/10" />
      <span className="pointer-events-none absolute right-8 top-[-1.5rem] size-20 rounded-full border border-white/25" />

      <div className="relative z-10 flex h-full flex-col justify-between px-5 py-4">
        <p className="text-sm font-medium tracking-wide text-white sm:text-base">
          {title}
        </p>
        <div className="flex items-center gap-2">
          <p className="text-2xl font-bold leading-none tracking-wide text-white sm:text-3xl">
            {value}
          </p>
          <Icon
            src={trend === "up" ? "/icons/up.svg" : "/icons/down.svg"}
            size={16}
            alt=""
            className="brightness-0 invert"
          />
        </div>
      </div>
    </article>
  );
}
