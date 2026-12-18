import type { SVGProps } from 'react';

export type MovementElementId = 'word' | 'gospel' | 'prayer' | 'unity' | 'worship';

export function MovementEmblem({
  id,
  className = 'w-8 h-8',
  ...props
}: { id: MovementElementId } & SVGProps<SVGSVGElement>) {
  switch (id) {
    // Bold Solid Open Bible — Word of Life (Kale Heywet)
    case 'word':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...props}
        >
          <path d="M2.5 5.2C2.5 4.1 3.4 3.2 4.5 3.2H10.2C10.9 3.2 11.4 3.7 11.4 4.4V19.6C10.6 18.8 9.6 18.4 8.5 18.4H4.5C3.4 18.4 2.5 17.5 2.5 16.4V5.2Z" />
          <path d="M21.5 5.2C21.5 4.1 20.6 3.2 19.5 3.2H13.8C13.1 3.2 12.6 3.7 12.6 4.4V19.6C13.4 18.8 14.4 18.4 15.5 18.4H19.5C20.6 18.4 21.5 17.5 21.5 16.4V5.2Z" />
        </svg>
      );

    // Bold Solid Cross — Gospel Outreach
    case 'gospel':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...props}
        >
          <rect x="10.1" y="2.5" width="3.8" height="19" rx="1.4" />
          <rect x="5" y="7.4" width="14" height="3.8" rx="1.4" />
        </svg>
      );

    // Bold Solid Flame — Prayer & Revival
    case 'prayer':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...props}
        >
          <path d="M12.6 2.2C12.2 2.2 11.8 2.5 11.7 2.9C11.1 5.1 10.6 6.8 9.2 8.2C8.9 7.3 8.8 6.4 9.0 5.5C9.1 5.0 8.5 4.7 8.1 5.0C6.1 6.7 5.0 9.3 5.0 12.2C5.0 16.5 8.1 20.0 12.0 20.0C15.9 20.0 19.0 16.5 19.0 12.2C19.0 7.7 15.7 4.9 13.3 2.5C13.1 2.3 12.9 2.2 12.6 2.2ZM12.0 17.4C10.5 17.4 9.4 16.2 9.4 14.7C9.4 13.4 10.3 12.2 12.0 10.9C13.7 12.2 14.6 13.4 14.6 14.7C14.6 16.2 13.5 17.4 12.0 17.4Z" />
        </svg>
      );

    // Bold Solid Fellowship Community — Unity (matches video's solid people silhouette style)
    case 'unity':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...props}
        >
          <circle cx="12" cy="7.2" r="3" />
          <path d="M7.2 17.8C7.2 14.7 9.3 12.5 12 12.5C14.7 12.5 16.8 14.7 16.8 17.8V19.2C16.8 19.6 16.5 20 16 20H8C7.5 20 7.2 19.6 7.2 19.2V17.8Z" />
          <circle cx="5.5" cy="9.5" r="2.2" />
          <path d="M2 17.8C2 15.5 3.5 13.8 5.6 13.8C6.1 13.8 6.5 13.9 6.9 14.1C6.1 15.1 5.7 16.4 5.7 17.8V19.2C5.7 19.5 5.8 19.8 5.9 20H2.8C2.3 20 2 19.6 2 19.2V17.8Z" />
          <circle cx="18.5" cy="9.5" r="2.2" />
          <path d="M22 17.8C22 15.5 20.5 13.8 18.4 13.8C17.9 13.8 17.5 13.9 17.1 14.1C17.9 15.1 18.3 16.4 18.3 17.8V19.2C18.3 19.5 18.2 19.8 18.1 20H21.2C21.7 20 22 19.6 22 19.2V17.8Z" />
        </svg>
      );

    // Bold Solid Worship Note — Choir & Praise
    case 'worship':
      return (
        <svg
          className={className}
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          {...props}
        >
          <path d="M18.8 3.2L9.4 5.1C8.8 5.2 8.4 5.7 8.4 6.3V15.2C7.8 14.8 7.0 14.6 6.2 14.6C4.4 14.6 3.0 15.9 3.0 17.6C3.0 19.3 4.4 20.6 6.2 20.6C8.0 20.6 9.4 19.3 9.4 17.6V9.2L17.4 7.6V13.4C16.8 13.0 16.0 12.8 15.2 12.8C13.4 12.8 12.0 14.1 12.0 15.8C12.0 17.5 13.4 18.8 15.2 18.8C17.0 18.8 18.4 17.5 18.4 15.8V4.2C18.4 3.6 18.9 3.2 18.8 3.2Z" />
        </svg>
      );
  }
}
