import Image from "next/image";

// Brand logo on a white chip so the dark navy artwork stays legible on the near-black UI.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center rounded-md bg-white px-2 py-1 ${className}`}>
      <Image
        src="/logo.png"
        alt="AL-Fursan"
        width={260}
        height={206}
        priority
        className="h-7 w-auto"
      />
    </span>
  );
}
