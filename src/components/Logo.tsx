import Image from "next/image";

export function Logo({
  className,
  variant = "default",
}: {
  className?: string;
  variant?: "default" | "nav";
}) {
  if (variant === "nav") {
    return (
      <Image
        className={className}
        src="/logo-nav.svg"
        alt="Cleveland Home Roofing"
        width={435}
        height={382}
        unoptimized
        priority
      />
    );
  }

  return (
    <Image
      className={className}
      src="/logo.png"
      alt="Cleveland Home Roofing"
      width={512}
      height={512}
      // Twice the 112px display size, so the small lettering stays sharp.
      sizes="224px"
    />
  );
}
