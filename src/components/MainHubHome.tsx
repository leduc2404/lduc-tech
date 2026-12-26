import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, Download, ShieldCheck, Sparkles } from 'lucide-react';
import type { Lang } from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import { useKeepframeRelease } from '@/lib/useKeepframeRelease';
import { AppleIcon, LinuxIcon, WindowsIcon } from './PlatformIcons';

/**
 * Main Hub Page for lduc.tech (/)
 * Focused, warm, ultra-clear landing page that introduces lduc.tech and routes visitors
 * directly to the dedicated Keepframe showcase & download page.
 * (Temporarily featuring Keepframe only; new apps can be added to the grid later.)
 */
export default function MainHubHome({ lang }: { lang: Lang }) {
  const release = useKeepframeRelease();

  return (
    <div className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 ambient-hero" aria-hidden="true" />

      <div className="relative mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-20">
        {/* Clean Brand Hero */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <div className="mx-auto mb-5 inline-flex items-center gap-3 rounded-full border border-line bg-surface/90 py-1.5 pr-4 pl-1.5 shadow-sm backdrop-blur-sm">
            <img
              src="/avatar.png"
              alt="Lê Đức — lduc.tech"
              width="32"
              height="32"
              className="h-8 w-8 rounded-full object-cover ring-1 ring-line-strong"
            />
            <span className="text-xs font-semibold text-ink-secondary">
              {lang === 'vi' ? 'Góc ứng dụng nhỏ của Lê Đức' : 'Apps crafted by Lê Đức'}
            </span>
          </div>

          <h1 className="font-display text-[2.6rem] font-bold leading-[1.06] tracking-tight text-ink sm:text-[3.75rem]">
            lduc<span className="text-amber">.tech</span>
          </h1>

          <p className="mx-auto mt-4 max-w-lg text-pretty text-[16px] leading-relaxed text-ink-secondary sm:text-[17.5px]">
            {lang === 'vi'
              ? 'Những ứng dụng nhỏ mình làm cho cuộc sống hằng ngày — nhẹ máy, tôn trọng riêng tư và miễn phí hoàn toàn.'
              : 'Thoughtful little apps built for everyday life — lightweight, private, and completely free.'}
          </p>
        </motion.div>

        {/* Single Spotlight Entry: Keepframe */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <div className="relative overflow-hidden rounded-[34px] border border-amber/40 bg-gradient-to-br from-amber-soft/85 via-surface to-peach/70 p-7 shadow-[var(--shadow-float)] sm:p-10">
            <div className="flex flex-col gap-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                <img
                  src="/keepframe/icon-256.png"
                  alt="Keepframe"
                  width="76"
                  height="76"
                  className="h-18 w-18 shrink-0 rounded-[22px] shadow-lg ring-1 ring-black/10 sm:h-20 sm:w-20"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-bold text-amber shadow-sm">
                      <Sparkles className="h-3 w-3" />
                      {lang === 'vi' ? 'Dự án đang phát hành' : 'Featured Release'}
                    </span>
                    <span className="rounded-full bg-cta px-2.5 py-0.5 text-[11px] font-bold text-cta-ink">
                      v{release.version}
                    </span>
                  </div>

                  <h2 className="mt-2.5 text-2xl font-bold text-ink sm:text-3xl">Keepframe</h2>
                  <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-secondary sm:text-[15.5px]">
                    {lang === 'vi'
                      ? 'Đưa khoảnh khắc Locket của người thân và bạn bè lên thẳng màn hình nền máy tính. Gọn nhẹ chỉ 3.9 MB, không quảng cáo, cài trong vài phút.'
                      : 'Bring friends’ Locket moments straight onto your desktop. Tiny 3.9 MB download, ad-free, and ready in minutes.'}
                  </p>

                  {/* Platform pills */}
                  <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-secondary">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/85 px-3 py-1 ring-1 ring-line">
                      <AppleIcon className="h-3.5 w-3.5 text-ink" />
                      MacBook (M1–M4 & Intel)
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/85 px-3 py-1 ring-1 ring-line">
                      <WindowsIcon className="h-3.5 w-3.5 text-sky-500" />
                      Windows 10 / 11
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-surface/85 px-3 py-1 ring-1 ring-line">
                      <LinuxIcon className="h-3.5 w-3.5 text-orange-500" />
                      Ubuntu
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Clean Action Row */}
            <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={localizePath('/download/keepframe', lang)}
                  className="btn-primary group inline-flex h-12 items-center justify-center gap-2.5 rounded-full px-7 text-[15px] font-bold"
                >
                  <Download className="h-4 w-4" />
                  <span>
                    {lang === 'vi' ? 'Đi tới trang tải Keepframe' : 'Go to Keepframe Download'}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={localizePath('/docs/keepframe', lang)}
                  className="btn-secondary inline-flex h-12 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold"
                >
                  <BookOpen className="h-4 w-4 text-amber" />
                  <span>{lang === 'vi' ? 'Hướng dẫn cài Mac' : 'Mac Install Guide'}</span>
                </a>
              </div>

              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ok">
                <ShieldCheck className="h-4 w-4" />
                {lang === 'vi' ? 'Miễn phí · An toàn' : 'Free · Verified'}
              </span>
            </div>
          </div>

          {/* Tasteful future placeholder */}
          <div className="mt-5 rounded-[26px] border border-dashed border-line-strong bg-surface/55 px-6 py-5 text-center text-sm text-muted">
            {lang === 'vi'
              ? 'Mở đầu với Keepframe — những ứng dụng mới sẽ lần lượt lên kệ tại đây.'
              : 'Starting with Keepframe — more apps will arrive here over time.'}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

