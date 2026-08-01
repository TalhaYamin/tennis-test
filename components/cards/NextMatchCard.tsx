"use client";

import Image from "next/image";
import { Icon } from "@/components/ui/Icon";
import { useLiveScore } from "@/lib/use-live-score";

export function NextMatchCard() {
  const { data, error, loading } = useLiveScore();
  const playerOne = data?.playerOne ?? "Naomi O.";
  const playerTwo = data?.playerTwo ?? "Anindita R.";
  const countryOne = data?.playerOneCountry ?? "Japan";
  const countryTwo = data?.playerTwoCountry ?? "Indonesia";
  const date = data?.date ?? "18 January 2020";

  return (
    <section className="w-full rounded-3xl bg-white p-5 shadow-[var(--shadow-card)]">
      <div className="flex items-start justify-between gap-3">
        <h2 className="text-lg font-bold tracking-wide text-primary sm:text-xl">
          Your Next Match
        </h2>
        <div className="flex shrink-0 items-center gap-2">
          <span className="text-xs tracking-wide text-soft">{date}</span>
          <Icon src="/icons/calendar.svg" size={15} alt="" />
        </div>
      </div>

      {loading ? (
        <p className="py-10 h-35 text-center text-sm text-soft">Loading live score…</p>
      ) : null}

      {error ? (
        <div className="py-6 text-center">
          <p className="text-sm text-[#f44771]">{error}</p>
          <button
            type="button"
            className="mt-2 text-xs font-medium text-blue"
            onClick={() => window.location.reload()}
          >
            Retry
          </button>
        </div>
      ) : null}

      {!loading && !error ? (
        <div className="mt-5 flex h-35 flex-col items-center gap-4 pb-1 md:mt-5 md:flex-row md:justify-between md:gap-4">
          <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-end md:gap-4">
            <div className="md:text-right">
              <p className="text-xl font-bold tracking-wide text-[#121212] lg:text-2xl">
                {playerOne}
              </p>
              <p className="text-[10px] font-light tracking-wide text-soft">
                {countryOne}
              </p>
            </div>
            <Image
              src="/images/avatar-naomi.png"
              alt={playerOne}
              width={85}
              height={100}
              className="h-20 w-16 rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md object-cover md:h-24 md:w-20"
            />
          </div>

          <div className="flex h-8 w-8 flex-col items-center justify-center gap-2">
            <span className="size-1.5 rounded-full bg-blue" />
            <span className="size-1.5 rounded-full bg-blue" />
          </div>

          <div className="flex w-full items-center justify-between gap-3 md:w-auto md:justify-start md:gap-4">
            <Image
              src="/images/avatar-anindita.png"
              alt={playerTwo}
              width={85}
              height={100}
              className="h-20 w-16 rounded-tl-2xl rounded-tr-md rounded-br-2xl rounded-bl-md object-cover md:h-24 md:w-20"
            />
            <div>
              <p className="text-xl font-bold tracking-wide text-[#121212] lg:text-2xl">
                {playerTwo}
              </p>
              <p className="text-[10px] font-light tracking-wide text-soft">
                {countryTwo}
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
