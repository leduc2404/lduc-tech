import React from 'react';
import { ArrowRight, BookOpen, Download, ShieldCheck } from 'lucide-react';
import type { Lang } from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import { useKeepframeRelease } from '@/lib/useKeepframeRelease';
import { AppleIcon, LinuxIcon, WindowsIcon } from './PlatformIcons';

/**
 * Download Center (/download) — currently lists Keepframe only until more apps ship.
 */
export default function DownloadCenterPage({ lang }: { lang: Lang }) {
  const release = useKeepframeRelease();

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-amber">
          {lang === 'vi' ? 'Trung tâm tải về · lduc.tech' : 'Downloads · lduc.tech'}
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ink sm:text-5xl">
          {lang === 'vi' ? 'Tải ứng dụng miễn phí' : 'Free Apps'}
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
          {lang === 'vi'
            ? 'Hiện tại lduc.tech đang phát hành Keepframe — các ứng dụng tiếp theo sẽ sớm cập nhật tại đây.'
            : 'Currently featuring Keepframe — more apps will be added here soon.'}
        </p>
      </div>

      <section className="mt-10">
        <div className="rounded-[32px] border border-amber/40 bg-gradient-to-br from-amber-soft via-surface to-peach/70 p-6 shadow-[var(--shadow-card)] sm:p-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div className="flex items-start gap-4">
              <img
                src="/keepframe/icon-256.png"
                alt="Keepframe"
                className="h-16 w-16 shrink-0 rounded-2xl shadow-md ring-1 ring-black/10"
                width="64"
                height="64"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="text-2xl font-bold text-ink sm:text-3xl">Keepframe</h2>
                  <span className="rounded-full bg-cta px-2.5 py-0.5 text-xs font-bold text-cta-ink">
                    v{release.version}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-ok-soft px-2.5 py-0.5 text-xs font-semibold text-ok">
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {lang === 'vi' ? 'An toàn' : 'Safe'}
                  </span>
                </div>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-secondary">
                  {lang === 'vi'
                    ? 'Ngắm ảnh Locket của bạn bè ngay trên màn hình nền máy tính. Nhẹ chỉ 3.9 MB, không quảng cáo và miễn phí 100%.'
                    : 'Pin friends’ Locket photos onto your desktop wallpaper. Tiny 3.9 MB download, ad-free, and 100% free.'}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium text-ink-secondary">
                  <span className="inline-flex items-center gap-1.5">
                    <AppleIcon className="h-3.5 w-3.5 text-ink" />
                    MacBook M1–M4 & Intel
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <WindowsIcon className="h-3.5 w-3.5 text-sky-500" />
                    Windows 10 / 11
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <LinuxIcon className="h-3.5 w-3.5 text-orange-500" />
                    Ubuntu
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row lg:flex-col">
              <a
                href={localizePath('/download/keepframe', lang)}
                className="btn-primary inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
              >
                <Download className="h-4 w-4" />
                <span>{lang === 'vi' ? 'Tải Keepframe' : 'Get Keepframe'}</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={localizePath('/docs/keepframe', lang)}
                className="btn-secondary inline-flex h-10 items-center justify-center gap-1.5 rounded-full px-4 text-xs font-semibold"
              >
                <BookOpen className="h-3.5 w-3.5 text-amber" />
                {lang === 'vi' ? 'Hướng dẫn cài máy Mac' : 'macOS Install Guide'}
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
