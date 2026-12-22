import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  sizes?: string;
};

export function SiteImage({ src, alt, className, priority, sizes = "(max-width: 960px) 100vw, 560px" }: Props) {
  return (
    <Image
      src={src}
      alt={alt}
      width={1200}
      height={800}
      className={className}
      priority={priority}
      sizes={sizes}
      style={{ width: "100%", height: "auto" }}
    />
  );
}
