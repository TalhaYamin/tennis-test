import Image from "next/image";
import { Icon } from "@/components/ui/Icon";

type HeaderProps = {
  scrolled?: boolean;
};

export function Header({ scrolled = false }: HeaderProps) {
  return (
    <header
      className={`z-30 flex shrink-0 items-center justify-between gap-3 px-4 py-4 transition-all duration-200 sm:px-6 lg:px-8 ${
        scrolled
          ? "border-b border-[#dde3ff]/80 bg-white/85 shadow-[0_8px_24px_rgba(53,62,108,0.08)] backdrop-blur-xl"
          : "bg-page/80 backdrop-blur-md"
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Icon src="/icons/arrow-left.svg" size={28} alt="" />
        <h1 className="truncate text-2xl font-bold tracking-wide text-primary sm:text-3xl">
          Live Scores
        </h1>
      </div>
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">
        <Icon src="/icons/search.svg" size={22} alt="Search" />
        <span className="hidden sm:inline-flex">
          <Icon src="/icons/settings.svg" size={22} alt="Settings" />
        </span>
        <Icon src="/icons/notification.svg" size={22} alt="Notifications" />
        <Image
          src="/images/header-avatar.png"
          alt="Profile"
          width={30}
          height={30}
          className="size-7 rounded-full object-cover sm:size-8"
        />
      </div>
    </header>
  );
}
