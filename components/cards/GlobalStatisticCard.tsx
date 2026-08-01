import Image from "next/image";

export function GlobalStatisticCard() {
  return (
    <section className="relative w-full overflow-hidden rounded-3xl bg-white pb-5 shadow-[var(--shadow-card)]">
      <h2 className="pt-6 text-center text-lg font-medium tracking-wide text-primary sm:pt-7 sm:text-xl">
        Global Statistic
      </h2>

      <div className="relative mx-auto mt-4 aspect-square w-[55%] max-w-[200px]">
        <Image
          src="/images/donut-chart.svg"
          alt="Global statistic chart"
          width={200}
          height={200}
          className="size-full"
          unoptimized
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-lg font-bold tracking-wide text-primary sm:text-xl">
            23 Wins
          </p>
          <p className="text-sm tracking-wide text-soft">(75% )</p>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-center gap-8 pb-2">
        <span
          className="size-2.5"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgb(206, 159, 252) 0%, rgb(115, 103, 240) 100%)",
          }}
        />
        <span
          className="size-2.5"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgb(255, 246, 183) 0%, rgb(246, 65, 108) 100%)",
          }}
        />
        <span
          className="size-2.5"
          style={{
            backgroundImage:
              "linear-gradient(135deg, rgb(255, 233, 133) 0%, rgb(250, 116, 43) 100%)",
          }}
        />
      </div>
    </section>
  );
}
