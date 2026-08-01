import { RankingCard } from "@/components/cards/RankingCard";

export function RankingsSection() {
  return (
    <section>
      <h2 className="mb-3 text-lg font-medium tracking-wide text-primary sm:text-xl">
        Rankings
      </h2>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <RankingCard title="Singles" value="18" trend="up" color="#f44771" />
        <RankingCard title="Doubles" value="20" trend="up" color="#fa742b" />
        <RankingCard title="Mixed Doubles" value="16" trend="down" color="#3f3d9b" />
      </div>
    </section>
  );
}
