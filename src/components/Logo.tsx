import Image from "next/image";

export function Logo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "nav";
}) {
  return (
    <Image
      className={className}
      src={variant === "nav" ? "/logo-nav.png" : "/logo.png"}
      alt="Cleveland Home Roofing"
      width={variant === "nav" ? 435 : 512}
      height={variant === "nav" ? 382 : 512}
      sizes={variant === "nav" ? "93px" : "112px"}
      priority={variant === "nav"}
    />
  );
}
