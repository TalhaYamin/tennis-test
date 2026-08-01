import Image from "next/image";

type IconProps = {
  src: string;
  alt?: string;
  size?: number;
  className?: string;
};

export function Icon({ src, alt = "", size = 20, className = "" }: IconProps) {
  return (
    <Image
      src={src}
      alt={alt}
      width={size}
      height={size}
      className={`shrink-0 object-contain ${className}`}
      style={{ width: size, height: size }}
      unoptimized={src.endsWith(".svg")}
    />
  );
}
