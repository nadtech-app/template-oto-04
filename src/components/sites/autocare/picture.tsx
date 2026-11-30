import Image from "next/image";

export function Picture({ src, alt = "", className = "", sizes = "100vw", eager = false }: {
  src?: string;
  alt?: string;
  className?: string;
  sizes?: string;
  eager?: boolean;
}) {
  return src ? (
    <Image src={src} alt={alt} className={className} fill sizes={sizes} unoptimized loading={eager ? "eager" : "lazy"} />
  ) : null;
}
