import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  BatteryCharging,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Coffee,
  Download,
  ExternalLink,
  Heart,
  History,
  KeyRound,
  Lock,
  MessageCircleHeart,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  KEEPFRAME_LATEST_URL,
  KEEPFRAME_REPO_URL,
  PLATFORM_SPECS,
  type Lang,
} from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import {
  detectPlatformHighEntropy,
  detectPlatformSync,
  formatBytes,
  formatRelativeDate,
  type PlatformDetection,
  type PlatformFamily,
} from '@/lib/platform';
import { useKeepframeRelease } from '@/lib/useKeepframeRelease';
import CopyButton from './CopyButton';
import KeepframeAppPreview from './keepframe-widget/KeepframeAppPreview';
import KeepframeWidget from './keepframe-widget/KeepframeWidget';
import MacInstallGuide from './MacInstallGuide';
import { AppleIcon, LinuxIcon, WindowsIcon } from './PlatformIcons';
import SmartDownloadButton from './SmartDownloadButton';

const PLATFORM_ORDER: PlatformFamily[] = ['macos', 'windows', 'linux'];

export default function KeepframeDownloadPage({ lang }: { lang: Lang }) {
  const release = useKeepframeRelease();
  const [selectedOs, setSelectedOs] = useState<PlatformFamily>('macos');
  const [detected, setDetected] = useState<PlatformDetection | null>(null);
  const [showTech, setShowTech] = useState(false);
  const [showAllVersions, setShowAllVersions] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const osParam = params.get('os');
    if (osParam === 'windows' || osParam === 'macos' || osParam === 'linux') {
      setSelectedOs(osParam);
      setDetected(detectPlatformSync());
      return;
    }

    const sync = detectPlatformSync();
    setDetected(sync);
    setSelectedOs(sync.family);
    detectPlatformHighEntropy().then((res) => {
      setDetected(res);
      setSelectedOs(res.family);
    });
  }, []);

  const osSpec = PLATFORM_SPECS[selectedOs];
  const osAssets = release.installers.filter((a) => a.platform === selectedOs);

  const recommendedAsset =
    release.installers.find((a) => {
      if (detected?.target === 'macos-arm64') return a.id === 'macos-arm64';
      if (detected?.target === 'macos-x64') return a.id === 'macos-x64';
      if (detected?.target === 'linux-deb') return a.id === 'linux-deb';
      return a.id === 'windows-exe';
    }) ?? release.installers[0];

  const getOsIcon = (os: PlatformFamily, className = 'h-4 w-4') => {
    if (os === 'macos') return <AppleIcon className={className} />;
    if (os === 'linux') return <LinuxIcon className={`${className} text-orange-500`} />;
    return <WindowsIcon className={`${className} text-sky-500`} />;
  };

  const features = [
    {
      icon: <Heart className="h-5 w-5 text-amber" />,
      well: 'bg-amber-soft',
      title: { vi: 'Ảnh bạn thân ngay trên màn hình nền', en: 'Friends’ photos on your desktop' },
      desc: {
        vi: 'Ba kiểu khung Obsidian, Polaroid, Ambient cùng giao diện Noel ấm áp.',
        en: 'Obsidian, Polaroid, or Ambient frames plus a cozy Noel theme.',
      },
    },
    {
      icon: <BatteryCharging className="h-5 w-5 text-ok" />,
      well: 'bg-ok-soft',
      title: { vi: 'Nhẹ chỉ 3.9 MB, chạy êm suốt ngày', en: 'Tiny 3.9 MB, cool all day' },
      desc: {
        vi: 'Khi thu gọn xuống góc máy, ứng dụng nghỉ hẳn nên máy luôn mát và ít hao pin.',
        en: 'Rests quietly in the background so your laptop stays cool and quiet.',
      },
    },
    {
      icon: <MessageCircleHeart className="h-5 w-5 text-rose-500" />,
      well: 'bg-peach',
      title: { vi: 'Thả cảm xúc & trả lời ngay trên ảnh', en: 'React & reply right on the photo' },
      desc: {
        vi: 'Gửi emoji hoặc nhắn nhanh ngay dưới Widget, khỏi mất công mở điện thoại.',
        en: 'Tap an emoji or send a quick reply without reaching for your phone.',
      },
    },
    {
      icon: <Lock className="h-5 w-5 text-sky-600 dark:text-sky-300" />,
      well: 'bg-sky-soft',
      title: { vi: 'Riêng tư, sạch quảng cáo, miễn phí', en: 'Private, ad-free & always free' },
      desc: {
        vi: 'Không theo dõi, không quảng cáo, kết nối thẳng từ máy tính của bạn.',
        en: 'No tracking, no ads — direct connection from your own machine.',
      },
    },
  ];

  return (
    <div className="relative">
      {/* ── HERO: KEEPFRAME DOWNLOAD + REAL WIDGET 2.0 ───────────────── */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16">
        <div className="pointer-events-none absolute inset-0 ambient-hero" aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <a
            href={localizePath('/', lang)}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>{lang === 'vi' ? 'Về trang chủ lduc.tech' : 'Back to lduc.tech'}</span>
          </a>

          <div className="mt-6 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy & Smart Download CTA */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-3.5">
                <img
                  src="/keepframe/icon-256.png"
                  alt="Keepframe"
                  className="h-14 w-14 rounded-2xl shadow-md ring-1 ring-black/10"
                  width="56"
                  height="56"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-ink">Keepframe</span>
                    <span className="rounded-full bg-cta px-2.5 py-0.5 text-[11px] font-bold text-cta-ink">
                      v{release.version}
                    </span>
                    <span className="text-xs text-muted">
                      {formatRelativeDate(release.publishedAt, lang)} · {release.totalDownloads}{' '}
                      {lang === 'vi' ? 'lượt tải' : 'downloads'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-xs text-muted">
                    {lang === 'vi'
                      ? 'Ứng dụng Locket cho máy tính · Miễn phí 100%'
                      : 'Locket for desktop · 100% Free'}
                  </p>
                </div>
              </div>

              <h1 className="text-balance text-[2.25rem] font-bold leading-[1.08] tracking-tight text-ink sm:text-[3.15rem] lg:text-[3.5rem]">
                {lang === 'vi' ? (
                  <>
                    Tải <span className="text-amber">Keepframe</span> về máy tính của bạn.
                  </>
                ) : (
                  <>
                    Download <span className="text-amber">Keepframe</span> for your desktop.
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-xl text-pretty text-[15.5px] leading-relaxed text-ink-secondary sm:text-[17px]">
                {lang === 'vi'
                  ? 'Ngắm khoảnh khắc Locket xinh xắn ngay trên màn hình nền MacBook, Windows và Ubuntu. Nhẹ chỉ 3.9 MB, không quảng cáo và kèm hướng dẫn từng bước siêu dễ hiểu.'
                  : 'Pin friends’ Locket moments onto your Mac, Windows, or Ubuntu desktop. Tiny 3.9 MB download, ad-free, with gentle step-by-step setup guides.'}
              </p>

              <div className="mt-7">
                <SmartDownloadButton lang={lang} />
              </div>

              {/* Jump links to installer section */}
              <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-ink-secondary">
                {(['macos', 'windows', 'linux'] as PlatformFamily[]).map((os) => (
                  <a
                    key={os}
                    href="#installers"
                    onClick={() => setSelectedOs(os)}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 shadow-sm transition-all ${
                      selectedOs === os
                        ? 'border-amber/60 bg-amber-soft font-semibold text-amber'
                        : 'border-line bg-surface hover:border-amber/60 hover:text-ink'
                    }`}
                  >
                    {getOsIcon(os, 'h-3.5 w-3.5')}
                    <span>
                      {os === 'macos' ? 'MacBook (macOS 13+)' : os === 'windows' ? 'Windows 10 / 11' : 'Ubuntu'}
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Authentic Keepframe Widget 2.0 */}
            <div className="lg:col-span-5">
              <KeepframeWidget lang={lang} />
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* ── PLATFORM TABS & ALL INSTALLERS ─────────────────────────── */}
        <section id="installers" className="scroll-mt-24 pt-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold text-ink sm:text-3xl">
                {lang === 'vi' ? 'Chọn loại máy bạn đang dùng' : 'Choose your computer'}
              </h2>
              <p className="mt-1 text-xs text-muted">
                {detected
                  ? lang === 'vi'
                    ? `Gợi ý cho máy của bạn: ${detected.labelVi} (${recommendedAsset.fileName})`
                    : `Detected: ${detected.labelEn} (${recommendedAsset.fileName})`
                  : ''}
              </p>
            </div>

            <div
              className="inline-flex w-full gap-1 rounded-full border border-line bg-surface p-1.5 shadow-sm sm:w-auto"
              role="tablist"
            >
              {PLATFORM_ORDER.map((os) => {
                const active = selectedOs === os;
                return (
                  <button
                    key={os}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => {
                      setSelectedOs(os);
                      const url = new URL(window.location.href);
                      url.searchParams.set('os', os);
                      window.history.replaceState({}, '', url.toString());
                    }}
                    className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all sm:flex-none ${
                      active ? 'bg-cta text-cta-ink shadow-sm' : 'text-muted hover:text-ink'
                    }`}
                  >
                    {getOsIcon(os, 'h-4 w-4')}
                    <span>
                      {os === 'macos' ? 'MacBook' : os === 'windows' ? 'Windows' : 'Ubuntu'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={selectedOs}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-6 space-y-6"
            >
              {/* Friendly Installer Cards */}
              <div className="grid gap-4 md:grid-cols-2">
                {osAssets.map((asset) => {
                  const friendlyTitle =
                    asset.id === 'windows-exe'
                      ? lang === 'vi'
                        ? 'Bản cài thường cho Windows (.exe)'
                        : 'Windows Standard Setup (.exe)'
                      : asset.id === 'windows-msi'
                        ? lang === 'vi'
                          ? 'Bản gói dự phòng (.msi)'
                          : 'Windows Alternative (.msi)'
                        : asset.id === 'macos-arm64'
                          ? lang === 'vi'
                            ? 'MacBook chip Apple M1 / M2 / M3 / M4'
                            : 'Mac with Apple Silicon (M1–M4)'
                          : asset.id === 'macos-x64'
                            ? lang === 'vi'
                              ? 'MacBook chip Intel (đời cũ)'
                              : 'Mac with Intel Processor'
                            : asset.id === 'linux-deb'
                              ? lang === 'vi'
                                ? 'Bản cài Ubuntu / Debian (.deb)'
                                : 'Ubuntu / Debian (.deb)'
                              : lang === 'vi'
                                ? 'Bản chạy ngay không cần cài (AppImage)'
                                : 'Portable AppImage';

                  return (
                    <div
                      key={asset.id}
                      className={`bento-tile flex flex-col justify-between p-6 ${
                        asset.recommended ? 'border-amber/45 bg-gradient-to-b from-amber-soft/45 to-surface' : ''
                      }`}
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-lg font-bold text-ink">{friendlyTitle}</h3>
                              {asset.recommended && (
                                <span className="rounded-full bg-ok-soft px-2.5 py-0.5 text-[11px] font-bold text-ok">
                                  {lang === 'vi' ? 'Nên chọn bản này' : 'Recommended'}
                                </span>
                              )}
                            </div>
                            <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                              {asset.description[lang]}
                            </p>
                          </div>
                          <span className="shrink-0 rounded-full bg-elevated px-3 py-1 text-xs font-bold text-ink">
                            {formatBytes(asset.sizeBytes)}
                          </span>
                        </div>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-line pt-4">
                        <a
                          href={asset.url}
                          rel="noopener noreferrer"
                          className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-bold ${
                            asset.recommended ? 'btn-primary' : 'btn-secondary'
                          }`}
                        >
                          <Download className="h-4 w-4" />
                          <span>{lang === 'vi' ? 'Tải về máy' : 'Download'}</span>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Platform-specific easy help */}
              {selectedOs === 'macos' ? (
                <MacInstallGuide lang={lang} />
              ) : selectedOs === 'windows' ? (
                <div className="surface-card space-y-5 rounded-[28px] p-6 sm:p-8">
                  <div className="flex items-start gap-3 rounded-2xl border border-amber/30 bg-peach p-4">
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                    <div className="text-sm leading-relaxed text-ink-secondary">
                      <p className="font-bold text-ink">
                        {lang === 'vi'
                          ? 'Nếu Windows hiện bảng xanh “Windows protected your PC”'
                          : 'If Windows shows “Windows protected your PC”'}
                      </p>
                      <p className="mt-1">
                        {lang === 'vi' ? (
                          <>
                            Đừng lo nha! Vì Keepframe là app cộng đồng miễn phí chưa mua chữ ký số trả phí. Bạn chỉ cần bấm chữ nhỏ{' '}
                            <span className="mac-btn-pill">More info</span> rồi bấm nút{' '}
                            <span className="mac-btn-pill mac-btn-primary">Run anyway</span> là cài đặt xong ngay trong vài giây.
                          </>
                        ) : (
                          <>
                            That’s normal for free open-source apps. Simply click{' '}
                            <span className="mac-btn-pill">More info</span> →{' '}
                            <span className="mac-btn-pill mac-btn-primary">Run anyway</span> to install cleanly.
                          </>
                        )}
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3 text-sm text-ink-secondary sm:grid-cols-3">
                    {[
                      { n: '1', t: lang === 'vi' ? 'Mở file .exe vừa tải' : 'Run the .exe file' },
                      { n: '2', t: lang === 'vi' ? 'Bấm Next vài lần là xong' : 'Click Next to install' },
                      { n: '3', t: lang === 'vi' ? 'Đăng nhập & mở Widget!' : 'Sign in & launch Widget!' },
                    ].map((s) => (
                      <div key={s.n} className="flex items-center gap-3 rounded-2xl bg-elevated/60 p-4">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-cta text-sm font-bold text-cta-ink">
                          {s.n}
                        </span>
                        <span className="font-medium text-ink">{s.t}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="surface-card space-y-4 rounded-[28px] p-6 sm:p-8">
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {osSpec.noteBody[lang]}
                  </p>
                  {osSpec.commands.map((cmd) => (
                    <div key={cmd.code} className="rounded-2xl bg-elevated/70 p-4">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                          <Terminal className="h-3.5 w-3.5 text-amber" />
                          {cmd.label[lang]}
                        </span>
                        <CopyButton value={cmd.code} label={lang === 'vi' ? 'Sao chép' : 'Copy'} />
                      </div>
                      <pre className="overflow-x-auto rounded-xl bg-surface px-3 py-2 font-mono text-xs text-ink ring-1 ring-line">
                        <code>{cmd.code}</code>
                      </pre>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </section>

        {/* ── 4 HIGHLIGHTS + REAL DESKTOP APP PREVIEW ────────────────── */}
        <section className="mt-16">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f) => (
              <div key={f.title.en} className="bento-tile p-6">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${f.well}`}>
                  {f.icon}
                </span>
                <h3 className="mt-4 text-base font-bold text-ink">{f.title[lang]}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">{f.desc[lang]}</p>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <div className="mb-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-amber">
                  {lang === 'vi' ? 'Cửa sổ chính · Giao diện Noel Ấm Áp' : 'Full Desktop App · Noel Theme'}
                </p>
                <h2 className="mt-1 text-xl font-bold text-ink sm:text-2xl">
                  {lang === 'vi'
                    ? 'Xem lại kỷ niệm theo ngày, lọc theo bạn thân & nhắn tin.'
                    : 'Browse moments by day, filter by friend & reply inline.'}
                </h2>
              </div>
              <a
                href={localizePath('/docs/keepframe', lang)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber hover:underline"
              >
                <BookOpen className="h-3.5 w-3.5" />
                {lang === 'vi' ? 'Hướng dẫn sử dụng →' : 'Full guide →'}
              </a>
            </div>

            <KeepframeAppPreview lang={lang} />
          </div>
        </section>

        {/* ── SIMPLE 3-STEP FIRST-RUN GUIDE ──────────────────────────── */}
        <section className="mt-14">
          <h2 className="text-xl font-bold text-ink sm:text-2xl">
            {lang === 'vi' ? 'Cài xong rồi làm gì tiếp?' : 'After installing: 3 quick steps'}
          </h2>
          <div className="mt-5 grid gap-4 md:grid-cols-3">
            {[
              {
                step: '1',
                icon: <Download className="h-4 w-4 text-amber" />,
                well: 'bg-amber-soft',
                title: { vi: 'Mở Keepframe lần đầu', en: 'Open Keepframe' },
                body: {
                  vi: 'Làm đúng theo hướng dẫn Windows hoặc Mac ở trên để mở ứng dụng.',
                  en: 'Follow the gentle Windows or Mac steps above to open Keepframe.',
                },
              },
              {
                step: '2',
                icon: <KeyRound className="h-4 w-4 text-ok" />,
                well: 'bg-ok-soft',
                title: { vi: 'Kết nối khoá Locket (1 lần thôi)', en: 'Connect Locket key (once)' },
                body: {
                  vi: 'Chọn 1 file Locket gốc (.ipa hoặc .apk) ngay trên máy — app tự đọc và lưu riêng trên máy bạn, không gửi đi đâu cả.',
                  en: 'Select an official Locket package (.ipa or .apk) once — Keepframe checks it privately on your device.',
                },
              },
              {
                step: '3',
                icon: <Sparkles className="h-4 w-4 text-sky-600 dark:text-sky-300" />,
                well: 'bg-sky-soft',
                title: { vi: 'Đăng nhập & bật Widget xinh', en: 'Sign in & pin your Widget' },
                body: {
                  vi: 'Đăng nhập bằng số điện thoại hoặc email, sau đó bấm “Mở Desktop Widget” ở góc dưới trái là xong!',
                  en: 'Sign in with phone or email, then tap “Open Desktop Widget” in the bottom-left corner.',
                },
              },
            ].map((item) => (
              <div key={item.step} className="surface-card rounded-[28px] p-6">
                <div className="flex items-center justify-between">
                  <span className={`flex h-10 w-10 items-center justify-center rounded-2xl ${item.well}`}>
                    {item.icon}
                  </span>
                  <span className="font-display text-2xl font-bold text-line-strong">{item.step}</span>
                </div>
                <h3 className="mt-4 text-base font-bold text-ink">{item.title[lang]}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.body[lang]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── WARM SPONSOR STRIP ─────────────────────────────────────── */}
        <section className="mt-10">
          <div className="flex flex-col items-start justify-between gap-4 rounded-[28px] border border-amber/30 bg-gradient-to-r from-amber-soft/80 via-surface to-peach/65 p-6 shadow-[var(--shadow-card)] sm:flex-row sm:items-center">
            <div className="flex items-start gap-3.5">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-surface text-amber shadow-sm ring-1 ring-amber/20">
                <Coffee className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-ink">
                  {lang === 'vi'
                    ? 'Thấy Keepframe hữu ích? Mời mình ly cà phê nhé!'
                    : 'Enjoying Keepframe? Buy me a coffee!'}
                </h2>
                <p className="mt-0.5 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  {lang === 'vi'
                    ? 'Hỗ trợ VietQR (Techcombank) và Crypto (BSC BEP20). Hoàn toàn tự nguyện — Keepframe vẫn luôn miễn phí!'
                    : 'Supports Vietnam VietQR (Techcombank) & Crypto (BSC BEP20). Always optional — Keepframe stays free!'}
                </p>
              </div>
            </div>
            <a
              href={localizePath('/sponsor', lang)}
              className="btn-primary inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-bold"
            >
              <Coffee className="h-4 w-4" />
              <span>{lang === 'vi' ? 'Ủng hộ ngay' : 'Sponsor'}</span>
            </a>
          </div>
        </section>

        {/* ── COLLAPSIBLE TECHNICAL DETAILS ──────────────────────────── */}
        <section id="checksums" className="mt-10 scroll-mt-24 space-y-3 pb-4">
          <button
            type="button"
            onClick={() => setShowTech((prev) => !prev)}
            className="surface-card flex w-full cursor-pointer items-center justify-between rounded-2xl px-6 py-4 text-left transition-colors hover:border-line-strong"
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold text-ink-secondary">
              <ShieldCheck className="h-4 w-4 text-ok" />
              <span>
                {lang === 'vi'
                  ? 'Dành cho bạn rành kỹ thuật (Kiểm tra mã SHA-256 & mã nguồn)'
                  : 'For advanced users (SHA-256 checksums & source verification)'}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-muted transition-transform duration-200 ${
                showTech ? 'rotate-180 text-amber' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {showTech && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="surface-card overflow-hidden rounded-3xl">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-5">
                    <p className="text-xs text-ink-secondary">
                      SHA-256 checksums matched directly with GitHub Releases (v{release.version}).
                    </p>
                    <div className="flex gap-2">
                      <a
                        href={release.shaSumsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex h-8 items-center gap-1 rounded-full px-3 font-mono text-[11px]"
                      >
                        SHA256SUMS.txt <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={KEEPFRAME_REPO_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-secondary inline-flex h-8 items-center gap-1 rounded-full px-3 font-mono text-[11px]"
                      >
                        GitHub <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[640px] text-left text-xs">
                      <thead className="bg-elevated/60 font-mono text-[11px] uppercase text-muted">
                        <tr>
                          <th className="px-5 py-2.5">File</th>
                          <th className="px-4 py-2.5">Size</th>
                          <th className="px-4 py-2.5">SHA-256</th>
                          <th className="px-5 py-2.5 text-right">Copy</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {release.installers.map((asset) => (
                          <tr key={asset.id}>
                            <td className="px-5 py-3 font-mono text-ink">{asset.fileName}</td>
                            <td className="px-4 py-3 font-mono text-muted">{formatBytes(asset.sizeBytes)}</td>
                            <td className="px-4 py-3 font-mono text-[11px] text-muted">
                              {asset.sha256 ? `${asset.sha256.slice(0, 18)}…${asset.sha256.slice(-10)}` : 'See raw'}
                            </td>
                            <td className="px-5 py-3 text-right">
                              {asset.sha256 && <CopyButton value={asset.sha256} label="Copy" />}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setShowAllVersions((prev) => !prev)}
            className="surface-card flex w-full cursor-pointer items-center justify-between rounded-2xl px-6 py-4 text-left transition-colors hover:border-line-strong"
          >
            <span className="flex items-center gap-2.5 text-sm font-semibold text-ink-secondary">
              <History className="h-4 w-4 text-amber" />
              <span>
                {lang === 'vi'
                  ? `Xem các phiên bản cũ hơn (${release.releases.length - 1} bản)`
                  : `Older versions (${release.releases.length - 1} releases)`}
              </span>
            </span>
            <ChevronDown
              className={`h-4 w-4 text-muted transition-transform duration-200 ${
                showAllVersions ? 'rotate-180 text-amber' : ''
              }`}
            />
          </button>

          <AnimatePresence>
            {showAllVersions && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="space-y-2.5 pt-1">
                  {release.releases.slice(1).map((rel) => (
                    <div
                      key={rel.tag}
                      className="flex flex-col justify-between gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-display text-sm font-bold text-ink">{rel.tag}</span>
                          <span className="text-xs text-muted">{formatRelativeDate(rel.publishedAt, lang)}</span>
                        </div>
                        <p className="mt-0.5 text-xs text-ink-secondary">{rel.title[lang]}</p>
                      </div>
                      <a
                        href={`${KEEPFRAME_REPO_URL}/releases/tag/${rel.tag}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-amber hover:underline"
                      >
                        {lang === 'vi' ? 'Mở bản này ↗' : 'View release ↗'}
                      </a>
                    </div>
                  ))}
                  <div className="text-right">
                    <a
                      href={KEEPFRAME_LATEST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-muted hover:text-amber"
                    >
                      GitHub Releases ↗
                    </a>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      </div>
    </div>
  );
}
