import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className, showText = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-10 w-10"
        aria-hidden="true"
      >
        <path
          d="M8 20C8 14.4772 12.4772 10 18 10H30C35.5228 10 40 14.4772 40 20V28C40 33.5228 35.5228 38 30 38H18C12.4772 38 8 33.5228 8 28V20Z"
          fill="#D4A574"
        />
        <path
          d="M40 22H44C45.1046 22 46 22.8954 46 24V26C46 27.1046 45.1046 28 44 28H40"
          stroke="#8B6B4D"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M16 6C16 6 18 2 24 2C30 2 32 6 32 6"
          stroke="#F5EDE3"
          strokeWidth="2"
          strokeLinecap="round"
          opacity="0.8"
        />
        <path
          d="M20 4C20 4 21 1 24 1C27 1 28 4 28 4"
          stroke="#F5EDE3"
          strokeWidth="1.5"
          strokeLinecap="round"
          opacity="0.6"
        />
        <ellipse cx="24" cy="24" rx="8" ry="3" fill="#2C1810" opacity="0.3" />
      </svg>
      {showText && (
        <span className="font-heading text-xl font-bold text-espresso dark:text-cream">
          Brew<span className="text-latte">&</span>Story
        </span>
      )}
    </div>
  );
}
