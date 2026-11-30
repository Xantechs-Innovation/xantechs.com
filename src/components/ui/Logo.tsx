import { cn } from "@/lib/utils";

/**
 * XANTECHS brand mark.
 *
 * Two overlapping rounded bars form an X; the back-bar is split so the front-bar
 * appears to weave over it — gives the mark a "knot" / dimensional feel without
 * losing legibility at small sizes (16px favicon → 64px hero).
 *
 * Variants:
 *  - gradient (default): gradient-filled tile, white X — works on any background
 *  - solid: solid primary tile, white X
 *  - inverted: white tile, primary X — for dark hero contexts
 *  - mono: just the X glyph in currentColor, no tile — for watermarks
 */

type Variant = "gradient" | "solid" | "inverted" | "mono";

interface LogoMarkProps {
  size?: number;
  variant?: Variant;
  className?: string;
}

const useGradientId = () =>
  `xg-${Math.random().toString(36).slice(2, 9)}`;

const XGlyph = ({ color }: { color: string }) => (
  <g transform="translate(50 50)">
    {/* Front bar — top-left to bottom-right */}
    <rect
      x="-32"
      y="-7"
      width="64"
      height="14"
      rx="7"
      transform="rotate(45)"
      fill={color}
    />
    {/* Back bar — split so the front bar appears to weave over it */}
    <rect
      x="-32"
      y="-7"
      width="22"
      height="14"
      rx="7"
      transform="rotate(-45)"
      fill={color}
    />
    <rect
      x="10"
      y="-7"
      width="22"
      height="14"
      rx="7"
      transform="rotate(-45)"
      fill={color}
    />
  </g>
);

export const LogoMark = ({
  size = 40,
  variant = "gradient",
  className,
}: LogoMarkProps) => {
  const gid = useGradientId();

  if (variant === "mono") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={className}
        aria-label="XANTECHS logo"
      >
        <XGlyph color="currentColor" />
      </svg>
    );
  }

  if (variant === "inverted") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={className}
        aria-label="XANTECHS logo"
      >
        <rect width="100" height="100" rx="22" fill="white" />
        <XGlyph color="hsl(217 91% 55%)" />
      </svg>
    );
  }

  if (variant === "solid") {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        className={className}
        aria-label="XANTECHS logo"
      >
        <rect width="100" height="100" rx="22" fill="hsl(217 91% 55%)" />
        <XGlyph color="white" />
      </svg>
    );
  }

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      className={className}
      aria-label="XANTECHS logo"
    >
      <defs>
        <linearGradient id={gid} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="hsl(217 91% 60%)" />
          <stop offset="100%" stopColor="hsl(230 80% 50%)" />
        </linearGradient>
      </defs>
      <rect width="100" height="100" rx="22" fill={`url(#${gid})`} />
      <XGlyph color="white" />
    </svg>
  );
};

interface LogoProps extends LogoMarkProps {
  withWordmark?: boolean;
  wordmarkClassName?: string;
}

export const Logo = ({
  size = 36,
  variant = "gradient",
  className,
  withWordmark = true,
  wordmarkClassName,
}: LogoProps) => (
  <div className={cn("flex items-center gap-2.5", className)}>
    <LogoMark size={size} variant={variant} className="flex-shrink-0 shadow-soft rounded-[22%]" />
    {withWordmark && (
      <span
        className={cn(
          "font-bold text-xl tracking-tight leading-none",
          wordmarkClassName,
        )}
      >
        XANTECHS
      </span>
    )}
  </div>
);

export default Logo;
