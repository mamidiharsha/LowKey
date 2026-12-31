import Image from "next/image";
import { cn } from "@/lib/format";

interface BrandLogoProps {
  variant?: "ivory" | "maroon" | "white" | "black";
  className?: string;
  priority?: boolean;
}

const SRC_MAP = {
  ivory: "/images/logo-ivory.png",
  maroon: "/images/logo-maroon.png",
  white: "/images/logo-white.png",
  black: "/images/logo-black.png",
} as const;

export function BrandLogo({
  variant = "maroon",
  className,
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src={SRC_MAP[variant]}
      alt="LOWKEY"
      width={1206}
      height={392}
      priority={priority}
      className={cn("h-7 w-auto object-contain select-none", className)}
    />
  );
}
