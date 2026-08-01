import Image from "next/image";
import { Icon } from "@/components/ui/Icon";

/** Figma profile frame is 400×505 — own height, not tied to other cards. */
export function ProfileCard() {
  return (
    <div className="relative aspect-[400/505] w-full overflow-visible">
      <div className="absolute inset-0 z-10 overflow-hidden rounded-3xl bg-white shadow-[var(--shadow-profile)]">
        <div className="relative h-[38%] w-full">
          <Image
            src="/images/profile-wave.svg"
            alt=""
            fill
            className="object-cover object-top"
            unoptimized
            priority
          />
          <div className="relative z-10 max-w-[48%] px-5 pt-6 sm:px-6 sm:pt-7">
            <h2 className="text-xl font-bold leading-snug tracking-wide text-white sm:text-2xl">
              Anindita Rahmawati
            </h2>
            <div className="mt-1 flex items-center gap-2">
              <Icon src="/icons/flag.svg" size={20} alt="Indonesia" />
              <span className="text-sm font-semibold tracking-wide text-white">
                Indonesia
              </span>
            </div>
          </div>
        </div>

        <div className="relative px-5 pt-2.5 sm:px-6">
          <h3 className="text-sm font-semibold tracking-wide text-[#121212]">
            Biography
          </h3>
          <Image
            src="/images/avatar-bio.png"
            alt="Anindita avatar"
            width={50}
            height={60}
            className="mt-2 h-11 w-9 rounded-tl-2xl rounded-tr-lg rounded-br-2xl rounded-bl-lg object-cover sm:h-12 sm:w-10"
          />
          <div className="mt-2 flex flex-col gap-1.5 text-xs font-semibold tracking-wide text-[#121212]">
            <p>Age : 27</p>
            <p>Birth : 24 - 02 - 1993</p>
            <p>Sex : Women</p>
            <p>WTA : 10.</p>
          </div>
        </div>

        <div className="absolute bottom-3 left-5 z-10 sm:left-6">
          <p className="text-xs font-semibold tracking-wide text-[#121212]">
            Social Media
          </p>
          <div className="mt-1.5 flex items-center gap-1.5">
            <Icon src="/icons/twitter.svg" size={18} alt="Twitter" />
            <Icon src="/icons/facebook.svg" size={18} alt="Facebook" />
          </div>
        </div>
      </div>

      <Image
        src="/images/player-illustration.png"
        alt=""
        width={416}
        height={737}
        priority
        unoptimized
        className="pointer-events-none absolute bottom-[-2%] left-[20%] z-20 h-[106%] w-auto max-w-[84%] select-none object-contain object-right-bottom"
      />
    </div>
  );
}
