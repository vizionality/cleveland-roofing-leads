import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/logo.png"
      alt="Cleveland Roofing Pros"
      width={512}
      height={512}
      priority
    />
  );
}
