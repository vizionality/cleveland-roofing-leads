import Image from "next/image";

export function Logo({ className }: { className?: string }) {
  return (
    <Image
      className={className}
      src="/logo.svg"
      alt="Cleveland Roofing Pros"
      width={280}
      height={78}
      priority
    />
  );
}
