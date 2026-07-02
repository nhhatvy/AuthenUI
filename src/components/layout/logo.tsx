import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logo SATA ROBO - dùng đúng file ảnh gốc đặt tại `public/logo.png`.
 * Cỡ điều khiển qua `className` (đặt chiều cao, vd "h-10" / "h-16").
 */
export function LogoLockup({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo.png"
      alt="SATA ROBO"
      className={cn("w-auto object-contain", className)}
    />
  );
}

/** Logo có link về Dashboard - dùng ở sidebar. */
export function Logo({ className }: { className?: string }) {
  return (
    <Link
      href="/dashboard"
      aria-label="SATA ROBO"
      className={cn("inline-flex items-center", className)}
    >
      <LogoLockup className="h-10" />
    </Link>
  );
}
