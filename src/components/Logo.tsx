import { useId } from "react";

const FORK =
  "M536.23 653.21 C543.86 649.45 548.98 644.15 552.87 636.00 L555.50 630.50 L556.05 585.50 C556.58 542.40 556.69 540.23 558.82 534.06 C563.25 521.20 567.37 515.39 582.96 500.00 C602.51 480.71 607.38 473.21 612.24 454.96 L614.50 446.50 L614.50 222.84 A17.00 17.00 0 0 0 580.50 222.84 L580.00 329.17 L579.50 452.50 L576.96 459.02 C573.23 468.58 567.96 475.89 556.55 487.32 C542.07 501.82 535.75 511.71 530.76 527.73 C528.79 534.04 528.61 537.48 528.08 578.50 C527.47 624.92 527.54 624.30 522.53 628.98 C520.29 631.08 518.68 631.53 512.30 631.85 C503.00 632.32 497.94 630.91 494.57 626.91 L492.00 623.85 L492.00 585.36 C492.00 545.79 491.46 538.01 487.81 525.50 C483.04 509.12 474.58 497.12 457.71 482.81 C444.63 471.71 439.67 465.80 434.91 455.62 C429.20 443.41 429.07 441.83 429.04 379.75 L429.00 335.55 A12.55 12.55 0 0 0 403.90 335.55 L404.23 384.75 C404.61 454.48 404.46 453.02 412.85 469.70 C418.44 480.82 422.26 485.59 437.95 501.00 C453.29 516.08 457.40 522.42 461.03 536.61 C462.82 543.63 463.00 547.78 463.00 582.98 C463.00 631.48 463.48 634.47 472.93 645.19 C481.20 654.57 489.46 656.94 513.03 656.68 C529.54 656.50 529.56 656.50 536.23 653.21 Z";

const TINES = [
  "M448.00 309.00 L448.00 422.00 A12.00 12.00 0 0 0 472.00 422.00 L472.00 309.00 A12.00 12.00 0 0 0 448.00 309.00 Z",
  "M492.00 283.00 L492.00 422.00 A12.00 12.00 0 0 0 516.00 422.00 L516.00 283.00 A12.00 12.00 0 0 0 492.00 283.00 Z",
  "M535.00 252.50 L535.00 421.50 A12.50 12.50 0 0 0 560.00 421.50 L560.00 252.50 A12.50 12.50 0 0 0 535.00 252.50 Z",
];

export function LogoMark({ className }: { className?: string }) {
  const raw = useId().replace(/:/g, "");
  const id = `mm-${raw}`;

  return (
    <svg
      viewBox="396 196 226 470"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={id}
          x1="548"
          y1="420"
          x2="616"
          y2="420"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#06b6d4" />
          <stop offset="46%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#10b981" />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`}>
        <path d={FORK} />
        {TINES.map((d) => (
          <path key={d.slice(0, 12)} d={d} />
        ))}
      </g>
    </svg>
  );
}

export function LogoLockup({
  className,
  markClassName = "h-8 w-auto",
  wordClassName = "text-[0.78rem]",
}: {
  className?: string;
  markClassName?: string;
  wordClassName?: string;
}) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className ?? ""}`}>
      <LogoMark className={markClassName} />
      <span
        className={`font-display font-medium uppercase leading-none tracking-[0.22em] text-white ${wordClassName}`}
      >
        Menu Metrix
      </span>
    </span>
  );
}
