import * as React from 'react';
import { NewsViewMode } from '../../../models/INewsTypes';

export interface IIconProps {
  size?: number;
  className?: string;
}

const BaseSvg: React.FC<IIconProps & { children: React.ReactNode }> = ({
  size = 16,
  className,
  children
}): React.ReactElement => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    {children}
  </svg>
);

export const SearchIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </BaseSvg>
);

export const BookmarkIcon: React.FC<IIconProps & { filled?: boolean }> = ({
  filled,
  size = 16,
  className
}): React.ReactElement => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? 'currentColor' : 'none'}
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    className={className}
  >
    <path d="M6 4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18l-6-4-6 4V4z" />
  </svg>
);

export const ClockIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </BaseSvg>
);

export const ExternalLinkIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="M14 4h6v6" />
    <path d="M10 14 20 4" />
    <path d="M20 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h5" />
  </BaseSvg>
);

export const CopyIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <rect x="9" y="9" width="11" height="11" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </BaseSvg>
);

export const CheckIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="m5 12 5 5L20 7" />
  </BaseSvg>
);

export const CloseIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="M18 6 6 18" />
    <path d="m6 6 12 12" />
  </BaseSvg>
);

export const ChevronLeftIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="m15 18-6-6 6-6" />
  </BaseSvg>
);

export const ChevronRightIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="m9 18 6-6-6-6" />
  </BaseSvg>
);

export const RefreshIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="M21 12a9 9 0 1 1-2.64-6.36" />
    <path d="M21 3v6h-6" />
  </BaseSvg>
);

export const DatabaseSetupIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <ellipse cx="12" cy="6" rx="8" ry="3" />
    <path d="M4 6v6c0 1.66 3.58 3 8 3s8-1.34 8-3V6" />
    <path d="M4 12v6c0 1.66 3.58 3 8 3s8-1.34 8-3v-6" />
  </BaseSvg>
);

export const PinIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
  </BaseSvg>
);

export const AlertSignalIcon: React.FC<IIconProps> = (props): React.ReactElement => (
  <BaseSvg {...props}>
    <path d="M13 2 4 14h7l-1 8 10-12h-7z" />
  </BaseSvg>
);

export const ViewModeIcon: React.FC<IIconProps & { mode: NewsViewMode }> = ({
  mode,
  size = 15,
  className
}): React.ReactElement => {
  switch (mode) {
    case 'frontpage':
      return (
        <BaseSvg size={size} className={className}>
          <rect x="3" y="4" width="11" height="16" rx="1.5" />
          <path d="M17 5h4" />
          <path d="M17 10h4" />
          <path d="M17 15h4" />
          <path d="M17 19h4" />
        </BaseSvg>
      );
    case 'bento':
      return (
        <BaseSvg size={size} className={className}>
          <rect x="3" y="4" width="10" height="10" rx="1.5" />
          <rect x="15" y="4" width="6" height="5" rx="1" />
          <rect x="15" y="11" width="6" height="9" rx="1" />
          <rect x="3" y="16" width="10" height="4" rx="1" />
        </BaseSvg>
      );
    case 'cards':
      return (
        <BaseSvg size={size} className={className}>
          <rect x="3" y="4" width="8" height="7" rx="1" />
          <rect x="13" y="4" width="8" height="7" rx="1" />
          <rect x="3" y="13" width="8" height="7" rx="1" />
          <rect x="13" y="13" width="8" height="7" rx="1" />
        </BaseSvg>
      );
    case 'wire':
      return (
        <BaseSvg size={size} className={className}>
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </BaseSvg>
      );
    case 'carousel':
      return (
        <BaseSvg size={size} className={className}>
          <rect x="6" y="5" width="12" height="14" rx="1.5" />
          <path d="M3 8v8" />
          <path d="M21 8v8" />
        </BaseSvg>
      );
    case 'chronicle':
      return (
        <BaseSvg size={size} className={className}>
          <path d="M7 4v16" />
          <circle cx="7" cy="7" r="2" />
          <circle cx="7" cy="15" r="2" />
          <path d="M12 7h9" />
          <path d="M12 15h9" />
        </BaseSvg>
      );
  }
};
