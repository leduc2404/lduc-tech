import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronDown,
  Download,
  ExternalLink,
  HelpCircle,
  KeyRound,
  ShieldCheck,
  Terminal,
} from 'lucide-react';
import { KEEPFRAME_REPO_URL, type Lang } from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import CopyButton from './CopyButton';
import MacInstallGuide from './MacInstallGuide';
import { AppleIcon, LinuxIcon, WindowsIcon } from './PlatformIcons';

type GuideTab = 'macos' | 'windows' | 'linux';
type MacTab = 'sequoia' | 'sonoma' | 'ventura' | 'terminal';

const BUILD_COMMANDS = `git clone ${KEEPFRAME_REPO_URL}.git
cd keepframe
bun install
bun run verify
bun run --cwd apps/desktop tauri:build`;

export default function DocsPage({ lang }: { lang: Lang }) {
  const [tab, setTab] = useState<GuideTab>('macos');
  const [forcedMacTab, setForcedMacTab] = useState<MacTab | null>(null);
  const [showDev, setShowDev] = useState(false);

  const jumpToMacScenario = (target: MacTab) => {
    setTab('macos');
    setForcedMacTab(target);
    const el = document.getElementById('guide-main');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const jumpToConnect = () => {
    const el = document.getElementById('first-connect');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber">
            {lang === 'vi' ? 'Hướng dẫn sử dụng · Keepframe' : 'Friendly Guide · Keepframe'}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-5xl">
            {lang === 'vi' ? 'Cài đặt thật dễ dàng' : 'Easy Setup Guide'}
          </h1>
          <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-ink-secondary sm:text-base">
            {lang === 'vi'
              ? 'Từng bước rõ ràng, có hình minh hoạ đúng nút bấm trên màn hình — chọn đúng tình huống của bạn bên dưới nhé!'
              : 'Clear visual steps matching the exact buttons on your screen — pick your situation below!'}
          </p>
        </div>

        <a
          href={localizePath('/download/keepframe', lang)}
          className="btn-primary inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-bold"
        >
          <Download className="h-4 w-4" />
          <span>{lang === 'vi' ? 'Tải Keepframe' : 'Download'}</span>
        </a>
      </div>

      {/* Quick Situation Picker for Non-Tech Users */}
      <div className="mt-7 rounded-[26px] border border-line bg-surface p-5 shadow-[var(--shadow-card)]">
        <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-muted">
          <HelpCircle className="h-4 w-4 text-amber" />
          {lang === 'vi' ? 'Bạn đang ở bước nào? Bấm chọn nhanh:' : 'Pick your current situation:'}
        </p>
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
          <button
            type="button"
            onClick={() => jumpToMacScenario('sequoia')}
            className="cursor-pointer rounded-2xl border border-line bg-elevated/60 px-3.5 py-2.5 text-left text-xs font-semibold text-ink transition-all hover:border-amber hover:bg-amber-soft"
          >
            {lang === 'vi' ? '🍏 Mới tải cho MacBook' : '🍏 Fresh Mac install'}
          </button>
          <button
            type="button"
            onClick={() => jumpToMacScenario('sequoia')}
            className="cursor-pointer rounded-2xl border border-line bg-elevated/60 px-3.5 py-2.5 text-left text-xs font-semibold text-ink transition-all hover:border-amber hover:bg-amber-soft"
          >
            {lang === 'vi' ? '🔒 Mac báo “Not Opened”' : '🔒 Mac says “Not Opened”'}
          </button>
          <button
            type="button"
            onClick={() => jumpToMacScenario('terminal')}
            className="cursor-pointer rounded-2xl border border-line bg-elevated/60 px-3.5 py-2.5 text-left text-xs font-semibold text-ink transition-all hover:border-amber hover:bg-amber-soft"
          >
            {lang === 'vi' ? '⚡ Báo “Damaged / bị hỏng”' : '⚡ Says “Damaged” (5s fix)'}
          </button>
          <button
            type="button"
            onClick={jumpToConnect}
            className="cursor-pointer rounded-2xl border border-line bg-elevated/60 px-3.5 py-2.5 text-left text-xs font-semibold text-ink transition-all hover:border-amber hover:bg-amber-soft"
          >
            {lang === 'vi' ? '🔑 Cách kết nối Locket lần đầu' : '🔑 First-time Locket key'}
          </button>
        </div>
      </div>

      {/* Device Tabs */}
      <div
        id="guide-main"
        className="mt-8 inline-flex w-full scroll-mt-24 gap-1 rounded-full border border-line bg-surface p-1.5 shadow-sm sm:w-auto"
        role="tablist"
      >
        {(
          [
            { id: 'macos', label: 'MacBook / macOS', icon: <AppleIcon className="h-4 w-4" /> },
            { id: 'windows', label: 'Windows', icon: <WindowsIcon className="h-4 w-4 text-sky-500" /> },
            { id: 'linux', label: 'Ubuntu', icon: <LinuxIcon className="h-4 w-4 text-orange-500" /> },
          ] as Array<{ id: GuideTab; label: string; icon: React.ReactNode }>
        ).map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-all sm:flex-none ${
                active ? 'bg-cta text-cta-ink shadow-sm' : 'text-muted hover:text-ink'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-7">
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
          >
            {tab === 'macos' && <MacInstallGuide lang={lang} forcedTab={forcedMacTab} />}

            {tab === 'windows' && (
              <div className="surface-card space-y-5 rounded-[28px] p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-ink">
                  {lang === 'vi' ? 'Cài Keepframe trên Windows 10 / 11' : 'Install on Windows 10 / 11'}
                </h2>
                <ol className="space-y-3.5 text-sm leading-relaxed text-ink-secondary">
                  <li className="flex gap-3.5 rounded-2xl bg-elevated/55 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta text-xs font-bold text-cta-ink">
                      1
                    </span>
                    <span>
                      {lang === 'vi'
                        ? 'Tải file Keepframe_2.2.0_x64-setup.exe (chỉ 3.9 MB) từ trang Tải về rồi nhấn đúp để mở.'
                        : 'Download Keepframe_2.2.0_x64-setup.exe (3.9 MB) and double-click to launch.'}
                    </span>
                  </li>
                  <li className="flex gap-3.5 rounded-2xl bg-elevated/55 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta text-xs font-bold text-cta-ink">
                      2
                    </span>
                    <span>
                      {lang === 'vi' ? (
                        <>
                          Nếu hiện màn hình xanh <em>“Windows protected your PC”</em>: bấm dòng chữ{' '}
                          <span className="mac-btn-pill">More info</span> rồi chọn{' '}
                          <span className="mac-btn-pill mac-btn-primary">Run anyway</span>. (Chỉ hỏi 1 lần đầu thôi!)
                        </>
                      ) : (
                        <>
                          If Windows shows <em>“Windows protected your PC”</em>, click{' '}
                          <span className="mac-btn-pill">More info</span> →{' '}
                          <span className="mac-btn-pill mac-btn-primary">Run anyway</span>.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex gap-3.5 rounded-2xl bg-elevated/55 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-cta text-xs font-bold text-cta-ink">
                      3
                    </span>
                    <span>
                      {lang === 'vi'
                        ? 'Bấm Next → Install → Finish là Keepframe tự mở lên luôn!'
                        : 'Click Next → Install → Finish and Keepframe launches automatically!'}
                    </span>
                  </li>
                </ol>
              </div>
            )}

            {tab === 'linux' && (
              <div className="surface-card space-y-5 rounded-[28px] p-6 sm:p-8">
                <h2 className="text-2xl font-bold text-ink">
                  {lang === 'vi' ? 'Cài Keepframe trên Ubuntu 22.04 / 24.04+' : 'Install on Ubuntu 22.04 / 24.04+'}
                </h2>
                <div className="space-y-3">
                  <div className="rounded-2xl bg-elevated/70 p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">
                        {lang === 'vi' ? 'Cách dễ nhất (file .deb)' : 'Recommended (.deb)'}
                      </span>
                      <CopyButton value="sudo apt install ./Keepframe_2.2.0_amd64.deb" label={lang === 'vi' ? 'Sao chép' : 'Copy'} />
                    </div>
                    <pre className="overflow-x-auto rounded-xl bg-surface px-3 py-2 font-mono text-xs text-ink ring-1 ring-line">
                      <code>sudo apt install ./Keepframe_2.2.0_amd64.deb</code>
                    </pre>
                  </div>
                  <div className="rounded-2xl bg-elevated/70 p-4">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-ink">
                        {lang === 'vi' ? 'Nếu dùng GNOME Wayland muốn ghim cố định Widget' : 'GNOME Wayland pinning mode'}
                      </span>
                      <CopyButton value="KEEPFRAME_FORCE_X11=1 keepframe-desktop" label={lang === 'vi' ? 'Sao chép' : 'Copy'} />
                    </div>
                    <pre className="overflow-x-auto rounded-xl bg-surface px-3 py-2 font-mono text-xs text-ink ring-1 ring-line">
                      <code>KEEPFRAME_FORCE_X11=1 keepframe-desktop</code>
                    </pre>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Super Clear First-Run Locket Connection Guide (even for iPhone/Mac users!) */}
      <section id="first-connect" className="surface-card mt-10 scroll-mt-24 rounded-[28px] p-6 sm:p-8">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-ok-soft text-ok">
            <KeyRound className="h-5 w-5" />
          </span>
          <div>
            <h2 className="text-xl font-bold text-ink">
              {lang === 'vi'
                ? 'Cách kết nối Locket lần đầu (làm 1 lần dùng mãi mãi)'
                : 'Connecting Locket on first launch (one-time setup)'}
            </h2>
            <p className="text-xs text-muted">
              {lang === 'vi'
                ? 'Kể cả bạn đang dùng iPhone & MacBook vẫn làm cực nhanh trong 30 giây!'
                : 'Super easy even if you use an iPhone & MacBook — takes 30 seconds!'}
            </p>
          </div>
        </div>

        <ol className="mt-5 space-y-3 text-sm leading-relaxed text-ink-secondary">
          <li className="flex gap-3 rounded-2xl bg-elevated/55 p-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cta text-xs font-bold text-cta-ink">
              1
            </span>
            <div>
              <p className="font-semibold text-ink">
                {lang === 'vi'
                  ? 'Tải 1 file cài đặt Locket gốc về máy tính (kể cả khi bạn dùng iPhone)'
                  : 'Download an unmodified official Locket package to your computer'}
              </p>
              <p className="mt-1">
                {lang === 'vi'
                  ? 'Vào trang uy tín bên dưới, tìm chữ “Locket Widget” rồi tải 1 file gốc (.apk hoặc .xapk — không dùng bản mod nhé):'
                  : 'Visit one of these trusted archives, search for “Locket Widget”, and download an unmodified .apk / .xapk (avoid modded files):'}
              </p>
              <div className="mt-2.5 flex flex-wrap gap-2">
                <a
                  href="https://www.apkmirror.com/?post_type=app_release&searchtype=apk&s=Locket+Widget"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold"
                >
                  <span>APKMirror</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href="https://apkpure.com/search?q=Locket+Widget"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-semibold"
                >
                  <span>APKPure</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          </li>

          <li className="flex gap-3 rounded-2xl bg-elevated/55 p-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-cta text-xs font-bold text-cta-ink">
              2
            </span>
            <span>
              {lang === 'vi' ? (
                <>
                  Mở <strong>Keepframe</strong> → bấm nút{' '}
                  <span className="mac-btn-pill">Trích xuất tự động từ file cài đặt</span> và chọn file vừa tải. App sẽ đọc khoá trực tiếp trên máy bạn (không gửi file đi đâu cả!).
                </>
              ) : (
                <>
                  Open <strong>Keepframe</strong> → click{' '}
                  <span className="mac-btn-pill">Extract automatically from package</span> and select the file. It scans 100% locally with zero uploads.
                </>
              )}
            </span>
          </li>

          <li className="flex gap-3 rounded-2xl bg-elevated/55 p-4">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ok text-xs font-bold text-white">
              3
            </span>
            <span>
              {lang === 'vi'
                ? 'Xong rồi! Bạn có thể xoá file .apk vừa tải cho nhẹ máy, rồi đăng nhập bằng số điện thoại (OTP / mật khẩu) hoặc Email như trên điện thoại.'
                : 'All set! You can delete the downloaded package and sign in with your phone (OTP/password) or email.'}
            </span>
          </li>
        </ol>
      </section>

      {/* Collapsible Developer Section */}
      <section className="mt-6">
        <button
          type="button"
          onClick={() => setShowDev((v) => !v)}
          className="surface-card flex w-full cursor-pointer items-center justify-between rounded-2xl px-6 py-4 text-left text-sm font-semibold text-ink-secondary hover:border-line-strong"
        >
          <span className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-muted" />
            {lang === 'vi' ? 'Dành cho lập trình viên (Tự build từ mã nguồn)' : 'For developers (Build from source)'}
          </span>
          <ChevronDown className={`h-4 w-4 text-muted transition-transform ${showDev ? 'rotate-180 text-amber' : ''}`} />
        </button>

        <AnimatePresence>
          {showDev && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="surface-card mt-2 rounded-3xl p-6">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                    <ShieldCheck className="h-4 w-4 text-ok" />
                    Bun 1.2+ · Rust stable · MIT License
                  </span>
                  <CopyButton value={BUILD_COMMANDS} label={lang === 'vi' ? 'Sao chép' : 'Copy'} />
                </div>
                <pre className="overflow-x-auto rounded-2xl bg-elevated p-4 font-mono text-xs leading-relaxed text-ink">
                  <code>{BUILD_COMMANDS}</code>
                </pre>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>
    </div>
  );
}
