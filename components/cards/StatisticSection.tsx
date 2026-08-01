import { YearStatisticCard } from "@/components/cards/YearStatisticCard";
import { GlobalStatisticCard } from "@/components/cards/GlobalStatisticCard";

export function StatisticSection() {
  return (
    <section>
      <h2 className="mb-3 text-lg font-medium tracking-wide text-primary sm:text-xl">
        Statistic
      </h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <YearStatisticCard />
        <GlobalStatisticCard />
      </div>
    </section>
  );
}
