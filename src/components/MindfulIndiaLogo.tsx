interface MindfulIndiaLogoProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function MindfulIndiaLogo({
  size = "md",
  className = "",
}: MindfulIndiaLogoProps) {
  const iconSize =
    size === "sm" ? "w-7 h-7" : size === "lg" ? "w-10 h-10" : "w-8 h-8";
  const textSize =
    size === "sm"
      ? "text-[17px]"
      : size === "lg"
        ? "text-2xl"
        : "text-xl";

  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSize} shrink-0`}
        aria-hidden="true"
      >
        {/* Soft botanical badge backdrop */}
        <rect width="40" height="40" rx="12" fill="#ECF3EE" />

        {/* Subtle horizon arc */}
        <path
          d="M9 28.5C12.2 26.8 16 26 20 26C24 26 27.8 26.8 31 28.5"
          stroke="#1F4E3D"
          strokeOpacity="0.28"
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Left & right unfolding lotus petals */}
        <path
          d="M20 25.5C15.2 24.8 11.2 21.4 10.5 16.5C14.8 16.9 18.2 19.8 20 25.5Z"
          fill="#3D7A62"
          fillOpacity="0.72"
        />
        <path
          d="M20 25.5C24.8 24.8 28.8 21.4 29.5 16.5C25.2 16.9 21.8 19.8 20 25.5Z"
          fill="#3D7A62"
          fillOpacity="0.72"
        />

        {/* Center lotus / breath petal */}
        <path
          d="M20 10C17.2 14 16.5 20.2 20 25.5C23.5 20.2 22.8 14 20 10Z"
          fill="#1F4E3D"
        />

        {/* Crown mindfulness halo */}
        <circle cx="20" cy="7.5" r="1.4" fill="#B88B4A" />
      </svg>

      <span
        className={`font-display font-medium tracking-tight text-[#18211D] ${textSize}`}
      >
        Mindful India
      </span>
    </span>
  );
}
