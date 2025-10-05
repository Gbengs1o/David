import { cn } from "@/lib/utils";

export const Logo = ({ className, ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg
    width="48"
    height="42"
    viewBox="0 0 4919 4389"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={cn("text-primary", className)}
    {...props}
  >
    <rect width="4919" height="4389" rx="10" fill="hsl(var(--background))" />
    <rect x="585.42" y="368.295" width="595.058" height="3628.83" rx="7" transform="rotate(-0.491985 585.42 368.295)" fill="currentColor" />
    <rect width="604.676" height="2904.61" rx="7" transform="matrix(-0.0005494 -1 1 -0.000287467 1181.09 967.859)" fill="currentColor" />
    <rect width="604.676" height="2904.61" rx="7" transform="matrix(-0.0005494 -1 1 -0.000287467 1202.44 3984.99)" fill="currentColor" />
    <rect width="595.058" height="1644.96" rx="7" transform="matrix(0.999956 -0.0093489 0.00932484 0.999956 3507.15 2327.15)" fill="currentColor" />
    <rect width="604.677" height="2005.39" rx="7" transform="matrix(0.00628944 0.99998 -0.999981 0.00621457 4812.35 2013)" fill="currentColor" />
  </svg>
);
