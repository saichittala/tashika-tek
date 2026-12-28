import type { SVGProps } from 'react';

export function LogoMark({ width = 38, height = 36, className }: SVGProps<SVGSVGElement> & { width?: number; height?: number }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 34 32"
      width={width}
      height={height}
      fill="none"
      className={className}
    >
      <path d="M32.5852 0.00585938L32.6777 0.127228C32.7528 0.808417 32.3907 2.13903 32.0565 2.74719C29.6055 7.21065 26.1259 5.14117 22.2378 6.44857C20.6271 6.98946 19.1866 7.94611 18.0636 9.22202C15.631 12.0371 15.6476 14.8874 15.6921 18.3325L15.7401 23.1089C15.7549 26.9251 15.1345 30.4802 10.9918 31.8461L10.992 22.2288C10.9936 18.4293 10.6479 13.6885 11.8956 10.2017C13.9238 4.53362 18.9152 1.20821 24.8511 0.851346C27.4111 0.697431 30.2704 1.10805 32.5852 0.00585938Z" fill="#F0F7F7" />
      <path d="M23.9096 7.60254L24.1207 7.64049C21.49 9.71495 21.6977 10.9363 21.7021 14.0905L21.7134 19.863C21.7221 23.2724 22.0485 26.1667 19.6795 28.9676C18.0418 30.9041 15.8002 31.7734 13.3201 31.9854C13.1106 32.0088 13.0449 32.0007 12.833 31.9832C13.0164 31.7029 14.0333 31.3071 14.3605 31.0342C21.8129 24.8156 11.5809 10.5934 23.9096 7.60254Z" fill="#1C828D" />
      <path d="M7.8158 0.0310909C8.99511 -0.0319934 10.7788 0.0207083 12.0229 0.0191377L20.8031 0.0285613C17.7475 0.859564 15.6953 2.04412 13.5522 4.36314L9.3005 4.36052C5.61151 4.34525 1.94826 4.4627 0.0498047 8.22804C0.318458 3.5023 3.02593 0.445371 7.8158 0.0310909Z" fill="#F0F7F7" />
      <path d="M5.67156 6.0472C6.21471 5.97809 7.48041 6.00165 8.06266 6.00296L12.2406 6.0184C11.3304 7.34937 10.6351 8.81514 10.1802 10.3621C8.63067 10.3837 7.04101 10.3656 5.48824 10.3659C3.31354 10.3378 1.84384 10.3032 0 11.6562C0.31132 8.26239 2.44685 6.47779 5.67156 6.0472Z" fill="#1C828D" />
    </svg>
  );
}

export function ArrowLeft({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19 12H5M11 6l-6 6 6 6" />
    </svg>
  );
}

export function ArrowRight({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export function ChevronLeft({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 6l-6 6 6 6" />
    </svg>
  );
}

export function ChevronRight({ size = 18 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}

export function CheckIcon({ size = 15 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12l5 5L20 7" />
    </svg>
  );
}

export function AlertIcon({ size = 22 }: { size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 4l9 16H3z M12 10v4 M12 17h.01" />
    </svg>
  );
}

export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  switch (name) {
    case 'rocket':
      return <svg aria-hidden="true" {...props}><path d="M5 12h14M13 6l6 6-6 6" /></svg>;
    case 'wrench':
      return <svg aria-hidden="true" {...props}><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L4 17l3 3 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.3 2.3-2-2z" /></svg>;
    case 'compass':
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /><path d="M16 8l-2 6-6 2 2-6z" /></svg>;
    case 'flow':
      return <svg aria-hidden="true" {...props}><path d="M4 6h5v5H4z M15 13h5v5h-5z M9 8.5h3a2 2 0 0 1 2 2V15.5h1" /></svg>;
    case 'cloud':
      return <svg aria-hidden="true" {...props}><path d="M7 18h10a4 4 0 0 0 .5-8 5.5 5.5 0 0 0-10.7-1.4A3.5 3.5 0 0 0 7 18z" /></svg>;
    case 'chart':
      return <svg aria-hidden="true" {...props}><path d="M4 20h16 M7 16v-5 M12 16V7 M17 16v-8" /></svg>;
    case 'spark':
      return <svg aria-hidden="true" {...props}><path d="M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" /></svg>;
    case 'shield':
      return <svg aria-hidden="true" {...props}><path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-0.7-8-4.5-8-9V6z M9 12l2 2 4-4" /></svg>;
    case 'users':
      return <svg aria-hidden="true" {...props}><path d="M16 19v-1a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v1 M9 10a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M22 19v-1a4 4 0 0 0-3-3.8 M16 3.3a3.5 3.5 0 0 1 0 6.4" /></svg>;
    case 'target':
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.5" fill="currentColor" /></svg>;
    case 'layers':
      return <svg aria-hidden="true" {...props}><path d="M12 3l9 4.5-9 4.5-9-4.5z M3 12l9 4.5 9-4.5 M3 16.5l9 4.5 9-4.5" /></svg>;
    case 'db':
      return <svg aria-hidden="true" {...props}><ellipse cx="12" cy="6" rx="8" ry="3" /><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6 M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" /></svg>;
    case 'clock':
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
    case 'mail':
      return <svg aria-hidden="true" {...props}><path d="M4 6h16v12H4z M4 7l8 6 8-6" /></svg>;
    case 'phone':
      return <svg aria-hidden="true" {...props}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
    case 'pin':
      return <svg aria-hidden="true" {...props}><path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z M12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" /></svg>;
    case 'link':
      return <svg aria-hidden="true" {...props}><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" /></svg>;
    case 'pause':
      return <svg aria-hidden="true" {...props}><path d="M9 6v12M15 6v12" /></svg>;
    case 'play':
      return <svg aria-hidden="true" {...props}><path d="M8 5l11 7-11 7z" fill="currentColor" stroke="none" /></svg>;
    case 'alert':
      return <svg aria-hidden="true" {...props}><path d="M9 11l3 3L22 4" /><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" /></svg>;
    default:
      return <svg aria-hidden="true" {...props}><circle cx="12" cy="12" r="9" /></svg>;
  }
}

export function PlatformLogo({
  platform,
  size = 'md',
  iconOnly = false,
}: {
  platform: 'sap' | 'databricks' | 'azure' | 'fabric';
  size?: 'md' | 'lg';
  iconOnly?: boolean;
}) {
  const isLg = size === 'lg';
  const iconSize = isLg ? 30 : 22;
  const cls = `${isLg ? ' is-lg' : ''}${iconOnly ? ' is-icon-only' : ''}`;

  switch (platform) {
    case 'sap':
      return (
        <div className={`plat-emblem plat-sap${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <path d="M2 5h14l6 7-6 7H2V5z" fill="#0F3D44" />
            <text x="5" y="15.5" fill="#F0F7F7" fontSize="8.5" fontWeight="600" fontFamily="'Public Sans', sans-serif">SAP</text>
          </svg>
          {!iconOnly && <span>SAP</span>}
        </div>
      );
    case 'databricks':
      return (
        <div className={`plat-emblem plat-databricks${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="#C8572E" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3l8 4.5-8 4.5-8-4.5z" />
            <path d="M4 12l8 4.5 8-4.5" />
            <path d="M4 16.5l8 4.5 8-4.5" />
          </svg>
          {!iconOnly && <span>Databricks</span>}
        </div>
      );
    case 'azure':
      return (
        <div className={`plat-emblem plat-azure${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none" stroke="#2F6FB0" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6.5 18h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 8.6 3.5 3.5 0 0 0 6.5 18z" />
          </svg>
          {!iconOnly && <span>Microsoft Azure</span>}
        </div>
      );
    case 'fabric':
      return (
        <div className={`plat-emblem plat-fabric${cls}`}>
          <svg aria-hidden="true" width={iconSize} height={iconSize} viewBox="0 0 24 24" fill="none">
            <rect x="4" y="12" width="4" height="8" rx="1" fill="#8C5A2B" />
            <rect x="10" y="8" width="4" height="12" rx="1" fill="#D9A03A" />
            <rect x="16" y="4" width="4" height="16" rx="1" fill="#1C3A2A" />
          </svg>
          {!iconOnly && <span>Power BI + Fabric</span>}
        </div>
      );
  }
}
