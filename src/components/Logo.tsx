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
      width={512}
      height={512}
      priority
    />
  );
}
