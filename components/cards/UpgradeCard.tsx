import Image from "next/image";

export function UpgradeCard() {
  return (
    <div className="relative mx-auto w-full max-w-[220px] pt-10">
      <div className="relative rounded-3xl bg-[#ebeeff] px-2 pb-2 pt-20">
        <div className="absolute left-1/2 top-0 size-36 -translate-x-1/2 -translate-y-8">
          <Image
            src="/images/upgrade-illustration.svg"
            alt="Upgrade illustration"
            width={160}
            height={160}
            className="size-full object-contain"
            unoptimized
          />
        </div>
        <p className="mx-auto max-w-[9.5rem] text-center text-xs font-light tracking-wider text-[#1b0031]">
          Upgrade to <span className="font-bold text-[#1c4eff]">PRO</span> for
          more features.
        </p>
        <button
          type="button"
          className="mt-3 flex h-11 w-full items-center justify-center rounded-2xl bg-[#1657ff] text-sm font-medium text-white"
        >
          Upgrade
        </button>
      </div>
    </div>
  );
}
