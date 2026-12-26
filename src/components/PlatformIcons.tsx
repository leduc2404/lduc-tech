import React from 'react';

export function WindowsIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2 4.5 10.5 3.3v8.2H2V4.5Zm9.8-1.4L22 1.7v9.8H11.8V3.1ZM2 12.6h8.5v8.2L2 19.6v-7Zm9.8 0H22v9.7l-10.2-1.4v-8.3Z" />
    </svg>
  );
}

export function AppleIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.36 12.56c-.02-2.22 1.81-3.29 1.89-3.34-1.03-1.51-2.64-1.71-3.21-1.74-1.36-.14-2.67.81-3.36.81-.7 0-1.77-.79-2.91-.77-1.5.02-2.88.87-3.65 2.22-1.56 2.7-.4 6.7 1.12 8.89.74 1.07 1.62 2.27 2.78 2.23 1.12-.05 1.54-.72 2.89-.72 1.35 0 1.73.72 2.91.7 1.2-.02 1.96-1.09 2.7-2.16.85-1.24 1.2-2.44 1.22-2.5-.03-.01-2.36-.91-2.38-3.62ZM14.15 5.99c.62-.75 1.03-1.79.92-2.83-.89.04-1.97.59-2.6 1.34-.57.66-1.07 1.72-.94 2.74.99.08 2.01-.51 2.62-1.25Z" />
    </svg>
  );
}

export function LinuxIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <circle cx="12" cy="12" r="4" />
      <path d="M12 3v2M19.8 16.5l-1.7-1M4.2 16.5l1.7-1" />
      <circle cx="12" cy="3" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="19.8" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="4.2" cy="16.5" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-.88-.01-1.72-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.38-2.22-.26-4.55-1.14-4.55-5.08 0-1.12.39-2.04 1.03-2.76-.1-.26-.45-1.3.1-2.72 0 0 .84-.28 2.75 1.05A9.34 9.34 0 0 1 12 6.88c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.46.1 2.72.64.72 1.03 1.64 1.03 2.76 0 3.95-2.34 4.82-4.57 5.07.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.49A10.21 10.21 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
    </svg>
  );
}

/** GitHub avatar of leduc2404 used as the primary site brand icon */
export function BrandMark({ className = 'w-8 h-8' }: { className?: string }) {
  return (
    <img
      src="/avatar.png"
      alt="lduc.tech — Lê Đức"
      width="460"
      height="460"
      className={`${className} rounded-full object-cover ring-2 ring-line-strong`}
    />
  );
}
