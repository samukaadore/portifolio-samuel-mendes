type EasypanelIconProps = {
  size?: number;
};

/** Logo oficial do Easypanel — https://easypanel.io/img/logo_light.svg */
export default function EasypanelIcon({ size = 36 }: EasypanelIconProps) {
  const gradientId = "easypanel-gradient-icon";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 180 175"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Easypanel"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M178.496 81.1659C181.176 76.5248 181.176 70.8069 178.496 66.1659L144.944 8.05073C142.264 3.40971 137.312 0.550727 131.953 0.550727L64.8477 0.550727C59.4887 0.550727 54.5368 3.40971 51.8573 8.05073L29.8958 46.0891V46.0891C29.8919 46.0891 29.8882 46.0913 29.8862 46.0947L2.27732 93.9147C-0.402176 98.5557 -0.40217 104.274 2.27732 108.915L35.8301 167.03C38.5096 171.671 43.4615 174.53 48.8205 174.53L115.926 174.53C121.285 174.53 126.237 171.671 128.916 167.03L150.878 128.991V128.991C150.882 128.991 150.886 128.989 150.888 128.986L178.496 81.1659ZM150.878 128.991L152.198 126.704C154.878 122.063 154.878 116.345 152.198 111.704L118.646 53.5891C115.966 48.9481 111.014 46.0891 105.655 46.0891L29.8958 46.0891L28.5753 48.3763C25.8958 53.0173 25.8958 58.7353 28.5753 63.3763L62.1281 121.491C64.8076 126.132 69.7595 128.991 75.1185 128.991L150.878 128.991Z"
        fill={`url(#${gradientId})`}
      />
      <defs>
        <linearGradient
          id={gradientId}
          x1="139.451"
          y1="2.55896"
          x2="41.3229"
          y2="172.522"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#12CD87" />
          <stop offset="1" stopColor="#12ABCD" />
        </linearGradient>
      </defs>
    </svg>
  );
}
