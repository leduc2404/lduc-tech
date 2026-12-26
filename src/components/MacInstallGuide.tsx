import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  Cpu,
  Download,
  HelpCircle,
  Lock,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-react';
import type { Lang } from '@/data/keepframe';
import { formatBytes } from '@/lib/platform';
import { useKeepframeRelease } from '@/lib/useKeepframeRelease';
import CopyButton from './CopyButton';
import { AppleIcon } from './PlatformIcons';

type MacVersionTab = 'sequoia' | 'sonoma' | 'ventura' | 'terminal';

const MAC_TROUBLESHOOT = [
  {
    q: {
      vi: 'Máy báo “Keepframe is damaged and can’t be opened” (bị hỏng)?',
      en: 'Mac says “Keepframe is damaged and can’t be opened”?',
    },
    a: {
      vi: 'Đừng lo nha, file không bị hỏng và cũng không có virus đâu! Đó chỉ là cơ chế bảo mật của macOS khi tải app miễn phí từ ngoài App Store. Bạn chuyển sang tab “1 dòng lệnh” ở trên, sao chép và dán dòng xattr -cr /Applications/Keepframe.app vào Terminal rồi nhấn Enter là mở được ngay.',
      en: 'Don’t worry — the file isn’t broken or unsafe! That message happens with free apps downloaded outside the App Store. Switch to the “1-line Terminal” tab above, paste xattr -cr /Applications/Keepframe.app into Terminal, press Enter, and Keepframe opens right up.',
    },
  },
  {
    q: {
      vi: 'Lỡ tay bấm nhầm “Move to Trash (Chuyển vào Thùng rác)” mất rồi!',
      en: 'I accidentally clicked “Move to Trash”!',
    },
    a: {
      vi: 'Rất dễ lấy lại: bạn mở thư mục Downloads (Tải về) → nhấn đúp lại file Keepframe_*.dmg → kéo biểu tượng Keepframe thả vào thư mục Applications (Ứng dụng) một lần nữa là xong. Rồi làm theo đúng bước bấm Done (Xong) nhé!',
      en: 'Easy fix! Open your Downloads folder → double-click Keepframe_*.dmg again → drag Keepframe back into Applications. Next time, be sure to click Done instead of Move to Trash.',
    },
  },
  {
    q: {
      vi: 'Sao máy Mac lại cảnh báo? Có an toàn để dùng không?',
      en: 'Why does macOS show a warning? Is it safe?',
    },
    a: {
      vi: 'Keepframe là ứng dụng cộng đồng miễn phí 100%, không quảng cáo, nên chưa đăng ký gói chứng chỉ trả phí của Apple ($99/năm). Vì vậy lần mở đầu tiên macOS luôn hỏi xác nhận 1 lần cho cẩn thận. Từ các lần sau (kể cả khi app tự cập nhật), máy sẽ không hỏi lại nữa.',
      en: 'Keepframe is a 100% free community project without a paid Apple Developer subscription ($99/year). That’s why macOS asks you to approve it once on first launch. Future launches and in-app updates open normally.',
    },
  },
  {
    q: {
      vi: 'Làm sao kéo hoặc ghim Widget ảnh xuống màn hình nền Mac?',
      en: 'How do I move or pin the photo Widget on my Mac desktop?',
    },
    a: {
      vi: 'Nhìn lên thanh trên cùng của màn hình Mac (gần biểu tượng Wi-Fi / pin), bấm vào biểu tượng Keepframe nhỏ → chọn tầng hiển thị (Dưới icon để bấm thư mục thoải mái, Dưới cửa sổ, hoặc Luôn nổi lên trên), chọn nhanh 1 trong 5 góc, hoặc bấm “Chỉnh vị trí Widget” để kéo đến nơi bạn thích rồi bấm Xong.',
      en: 'Click the small Keepframe icon in your Mac Menu Bar (near Wi-Fi / battery) → pick a layer (Below Icons, Desktop, or Floating), snap to any of 5 corners, or click “Edit Widget Position” to drag it freely and tap Done.',
    },
  },
  {
    q: {
      vi: 'Muốn chọn video dài/nặng hơn 6 MB để đăng thì cần gì thêm?',
      en: 'What if I want to upload videos larger than 6 MB?',
    },
    a: {
      vi: 'Ảnh và video dưới 6 MB dùng ngay không cần cài thêm gì. Nếu muốn app tự nén video dài hơn cho mượt, bạn chỉ cần cài thêm FFmpeg bằng Homebrew (brew install ffmpeg) — hoàn toàn tuỳ chọn.',
      en: 'Photos and videos under 6 MB work right out of the box. For larger video compression (optional), install FFmpeg via Homebrew: brew install ffmpeg.',
    },
  },
];

export default function MacInstallGuide({
  lang,
  compact = false,
  forcedTab,
}: {
  lang: Lang;
  compact?: boolean;
  forcedTab?: MacVersionTab | null;
}) {
  const release = useKeepframeRelease();
  const [versionTab, setVersionTab] = useState<MacVersionTab>('sequoia');
  const [showChipHelper, setShowChipHelper] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const macParam = params.get('mac');
    if (
      macParam === 'sequoia' ||
      macParam === 'sonoma' ||
      macParam === 'ventura' ||
      macParam === 'terminal'
    ) {
      setVersionTab(macParam);
    }
  }, []);

  useEffect(() => {
    if (forcedTab) setVersionTab(forcedTab);
  }, [forcedTab]);

  const armAsset = release.installers.find((a) => a.id === 'macos-arm64');
  const intelAsset = release.installers.find((a) => a.id === 'macos-x64');

  const terminalCmd = 'xattr -cr /Applications/Keepframe.app';

  return (
    <div className="space-y-6">
      {/* Header banner */}
      {!compact && (
        <div className="rounded-[28px] border border-amber/30 bg-gradient-to-br from-amber-soft via-surface to-peach/70 p-6 sm:p-8 shadow-[var(--shadow-card)]">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-amber">
            <AppleIcon className="h-4 w-4 text-ink" />
            <span>
              {lang === 'vi'
                ? 'HƯỚNG DẪN TỪNG BƯỚC CHO MÁY MAC'
                : 'STEP-BY-STEP MACOS GUIDE'}
            </span>
          </div>
          <h2 className="mt-2 text-2xl font-bold text-ink sm:text-3xl">
            {lang === 'vi'
              ? 'Cài Keepframe trên MacBook siêu dễ — chọn đúng phiên bản của bạn'
              : 'Installing Keepframe on Mac — tailored to your macOS version'}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {lang === 'vi'
              ? 'Vì các phiên bản macOS mới (Sequoia 15 & Tahoe 26) có cách mở ứng dụng khác hẳn các bản cũ, mình đã tách riêng hướng dẫn và vẽ minh hoạ đúng tên nút bấm để bạn cứ thế làm theo thôi!'
              : 'Newer macOS versions (Sequoia 15 & Tahoe 26) changed how unsigned apps open. Follow the exact button names for your version below — you only need to do this once!'}
          </p>
        </div>
      )}

      {/* Step 0: Chip finder (Apple Silicon vs Intel) */}
      <div className="surface-card overflow-hidden rounded-[28px]">
        <button
          type="button"
          onClick={() => setShowChipHelper((v) => !v)}
          className="flex w-full cursor-pointer items-center justify-between gap-3 px-6 py-4 text-left transition-colors hover:bg-elevated/45"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-2xl bg-sky-soft text-sky-700 dark:text-sky-300">
              <Cpu className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-bold text-ink sm:text-base">
                {lang === 'vi'
                  ? 'Bước đầu tiên: Kiểm tra Mac của bạn dùng chip Apple hay Intel'
                  : 'First check: Apple Silicon (M1–M4) or Intel Mac?'}
              </p>
              <p className="text-xs text-muted">
                {lang === 'vi'
                  ? 'Chỉ mất 5 giây để chọn đúng file tải và biết mình đang dùng macOS mấy!'
                  : 'Takes 5 seconds to pick the right download and check your macOS version.'}
              </p>
            </div>
          </div>
          <ChevronDown
            className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
              showChipHelper ? 'rotate-180 text-amber' : ''
            }`}
          />
        </button>

        <AnimatePresence initial={false}>
          {showChipHelper && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="grid gap-6 border-t border-line p-6 lg:grid-cols-12 lg:items-center">
                <div className="space-y-4 lg:col-span-7">
                  <ol className="space-y-2.5 text-sm text-ink-secondary">
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-soft text-xs font-bold text-amber">
                        1
                      </span>
                      <span>
                        {lang === 'vi' ? (
                          <>
                            Nhìn lên <strong>góc trên cùng bên trái</strong> màn hình Mac, bấm vào biểu tượng{' '}
                            <span className="mac-btn-pill"><AppleIcon className="h-3 w-3" /> Apple</span>.
                          </>
                        ) : (
                          <>
                            Click the <span className="mac-btn-pill"><AppleIcon className="h-3 w-3" /> Apple</span> icon in the <strong>top-left corner</strong> of your screen.
                          </>
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-soft text-xs font-bold text-amber">
                        2
                      </span>
                      <span>
                        {lang === 'vi' ? (
                          <>
                            Chọn dòng đầu tiên:{' '}
                            <span className="mac-btn-pill">Giới thiệu về máy Mac này</span> (hoặc{' '}
                            <span className="mac-btn-pill">About This Mac</span>).
                          </>
                        ) : (
                          <>
                            Click <span className="mac-btn-pill">About This Mac</span>.
                          </>
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-soft text-xs font-bold text-amber">
                        3
                      </span>
                      <span>
                        {lang === 'vi'
                          ? 'Xem dòng Chip/Bộ xử lý để chọn đúng nút tải bên dưới, và xem dòng macOS (13, 14, 15 hay 26) để bấm đúng tab hướng dẫn.'
                          : 'Look at Chip/Processor to pick the matching installer, and macOS version (13, 14, 15, or 26) to pick the right guide tab.'}
                      </span>
                    </li>
                  </ol>

                  <div className="grid gap-3 sm:grid-cols-2">
                    {armAsset && (
                      <a
                        href={armAsset.url}
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-amber/40 bg-amber-soft/65 p-3.5 transition-all hover:border-amber hover:shadow-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-amber">
                            {lang === 'vi' ? 'Nếu thấy “Apple M1 / M2 / M3 / M4”' : 'If it says “Apple M1–M4”'}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-bold text-ink">
                            Apple Silicon (.dmg)
                          </p>
                          <p className="text-[11px] text-muted">{formatBytes(armAsset.sizeBytes)} · Phổ biến nhất</p>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-cta text-cta-ink transition-transform group-hover:translate-y-0.5">
                          <Download className="h-4 w-4" />
                        </span>
                      </a>
                    )}

                    {intelAsset && (
                      <a
                        href={intelAsset.url}
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-3 rounded-2xl border border-line-strong bg-elevated/60 p-3.5 transition-all hover:border-amber/60 hover:shadow-sm"
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-muted">
                            {lang === 'vi' ? 'Nếu thấy “Intel Core i5 / i7 / i9”' : 'If it says “Intel Core”'}
                          </p>
                          <p className="mt-0.5 truncate text-sm font-bold text-ink">
                            Intel Mac (.dmg)
                          </p>
                          <p className="text-[11px] text-muted">{formatBytes(intelAsset.sizeBytes)} · Máy đời cũ</p>
                        </div>
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-ink transition-transform group-hover:translate-y-0.5">
                          <Download className="h-4 w-4" />
                        </span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Mini visual mockup of macOS About This Mac */}
                <div className="lg:col-span-5">
                  <div className="rounded-2xl border border-line-strong bg-elevated/80 p-4 shadow-sm">
                    <div className="mb-3 flex items-center gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]"></span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]"></span>
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]"></span>
                      <span className="ml-2 text-[11px] font-medium text-muted">
                        About This Mac (Minh hoạ)
                      </span>
                    </div>
                    <div className="rounded-xl bg-surface p-4 text-center">
                      <div className="mx-auto mb-2 flex h-11 w-16 items-center justify-center rounded-md border-2 border-ink/25 bg-elevated">
                        <AppleIcon className="h-5 w-5 text-ink/70" />
                      </div>
                      <p className="font-display text-sm font-bold text-ink">MacBook Air</p>
                      <div className="mt-3 space-y-2 text-left text-xs">
                        <div className="flex items-center justify-between rounded-lg bg-amber-soft px-2.5 py-1.5 ring-1 ring-amber/35">
                          <span className="text-muted">Chip</span>
                          <span className="font-bold text-amber">Apple M2 ← Xem dòng này</span>
                        </div>
                        <div className="flex items-center justify-between rounded-lg bg-ok-soft px-2.5 py-1.5 ring-1 ring-ok/30">
                          <span className="text-muted">macOS</span>
                          <span className="font-bold text-ok">Sequoia 15.x ← Phiên bản</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* macOS Version Selector Tabs */}
      <div className="surface-card overflow-hidden rounded-[28px] p-5 sm:p-7">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-ink sm:text-xl">
              {lang === 'vi'
                ? 'Chọn phiên bản macOS máy bạn đang dùng:'
                : 'Pick your macOS version:'}
            </h3>
            <p className="text-xs text-muted">
              {lang === 'vi'
                ? 'Chưa rõ phiên bản? Cứ xem hướng dẫn macOS 15 Sequoia & Tahoe 26 là chuẩn nhất.'
                : 'Not sure which one? Start with macOS 15 Sequoia & Tahoe 26.'}
            </p>
          </div>
        </div>

        {/* Version pill tabs */}
        <div className="mt-5 grid grid-cols-2 gap-2 sm:flex sm:flex-wrap" role="tablist">
          {(
            [
              {
                id: 'sequoia',
                title: 'macOS 15 & 26',
                sub: 'Sequoia / Tahoe',
                badge: lang === 'vi' ? 'Mới nhất' : 'Latest',
              },
              {
                id: 'sonoma',
                title: 'macOS 14',
                sub: 'Sonoma',
              },
              {
                id: 'ventura',
                title: 'macOS 13',
                sub: 'Ventura',
              },
              {
                id: 'terminal',
                title: lang === 'vi' ? 'Cách siêu nhanh' : '1-Line Quick',
                sub: 'Terminal',
                badge: '5 giây',
              },
            ] as Array<{ id: MacVersionTab; title: string; sub: string; badge?: string }>
          ).map((tab) => {
            const active = versionTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setVersionTab(tab.id)}
                className={`relative flex cursor-pointer flex-col items-start rounded-2xl border px-4 py-2.5 text-left transition-all ${
                  active
                    ? 'border-amber bg-amber-soft shadow-sm'
                    : 'border-line bg-elevated/55 hover:border-line-strong hover:bg-elevated'
                }`}
              >
                <div className="flex items-center gap-1.5">
                  <span className={`text-sm font-bold ${active ? 'text-ink' : 'text-ink-secondary'}`}>
                    {tab.title}
                  </span>
                  {tab.badge && (
                    <span
                      className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                        active ? 'bg-cta text-cta-ink' : 'bg-ok-soft text-ok'
                      }`}
                    >
                      {tab.badge}
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-muted">{tab.sub}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic version content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={versionTab}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="mt-6"
          >
            {versionTab === 'sequoia' && (
              <div className="space-y-5">
                {/* Friendly heads-up */}
                <div className="flex items-start gap-3 rounded-2xl border border-amber/35 bg-peach p-4">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {lang === 'vi' ? (
                      <>
                        <strong>Lưu ý quan trọng trên macOS 15 Sequoia & macOS 26 Tahoe:</strong>{' '}
                        Apple đã <strong>bỏ cách chuột phải → Mở (Open)</strong> như đời cũ. Bạn chỉ cần làm đúng 5 bước nhẹ nhàng dưới đây{' '}
                        <strong>(chỉ làm 1 lần đầu duy nhất thôi!)</strong>.
                      </>
                    ) : (
                      <>
                        <strong>Important on macOS 15 Sequoia & macOS 26 Tahoe:</strong>{' '}
                        Apple removed the old right-click → Open shortcut. Follow these 5 gentle steps{' '}
                        <strong>(only once on first launch!)</strong>.
                      </>
                    )}
                  </p>
                </div>

                {/* 5 visual steps */}
                <div className="space-y-3.5">
                  {/* Step 1 */}
                  <div className="flex gap-4 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-sm font-bold text-[#1f1404]">
                      1
                    </span>
                    <div className="text-sm leading-relaxed text-ink-secondary">
                      <p className="font-bold text-ink">
                        {lang === 'vi' ? 'Mở file tải về & kéo vào thư mục Applications' : 'Open the .dmg and drag Keepframe to Applications'}
                      </p>
                      <p className="mt-1">
                        {lang === 'vi'
                          ? 'Nhấn đúp vào file Keepframe_2.2.0_*.dmg vừa tải → kéo biểu tượng Keepframe thả vào biểu tượng thư mục Applications (Ứng dụng) ở ngay bên cạnh.'
                          : 'Double-click the downloaded Keepframe_2.2.0_*.dmg file and drag Keepframe into the Applications folder shortcut.'}
                      </p>
                    </div>
                  </div>

                  {/* Step 2 */}
                  <div className="flex gap-4 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-sm font-bold text-[#1f1404]">
                      2
                    </span>
                    <div className="text-sm leading-relaxed text-ink-secondary">
                      <p className="font-bold text-ink">
                        {lang === 'vi' ? 'Thử mở Keepframe 1 lần đầu' : 'Try opening Keepframe once'}
                      </p>
                      <p className="mt-1">
                        {lang === 'vi'
                          ? 'Vào Launchpad hoặc thư mục Applications → bấm mở Keepframe để máy Mac ghi nhớ ứng dụng vừa được mở.'
                          : 'Open Launchpad or Applications and click Keepframe once so macOS registers it in your Security settings.'}
                      </p>
                    </div>
                  </div>

                  {/* Step 3 + visual dialog mockup */}
                  <div className="flex flex-col gap-4 rounded-2xl border border-line bg-elevated/45 p-4 sm:flex-row sm:items-start">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-sm font-bold text-[#1f1404]">
                      3
                    </span>
                    <div className="flex-1 space-y-3 text-sm leading-relaxed text-ink-secondary">
                      <div>
                        <p className="font-bold text-ink">
                          {lang === 'vi' ? (
                            <>
                              Bấm nút <span className="mac-btn-pill">Done / Xong</span> — đừng bấm Thùng rác!
                            </>
                          ) : (
                            <>
                              Click <span className="mac-btn-pill">Done</span> — do NOT click Move to Trash!
                            </>
                          )}
                        </p>
                        <p className="mt-1">
                          {lang === 'vi'
                            ? 'Khi thấy hộp thông báo nhỏ giống hình minh hoạ bên cạnh, chỉ cần bấm nút Xong (Done) để đóng lại thôi nha.'
                            : 'When this alert pops up, just click Done to close it safely.'}
                        </p>
                      </div>

                      {/* Mock macOS Sequoia dialog */}
                      <div className="max-w-xs rounded-2xl border border-line-strong bg-surface p-4 text-center shadow-md">
                        <img
                          src="/keepframe/icon-256.png"
                          alt=""
                          className="mx-auto h-10 w-10 rounded-xl shadow-sm"
                          width="40"
                          height="40"
                        />
                        <p className="mt-2 text-xs font-bold text-ink">“Keepframe” Not Opened</p>
                        <p className="mt-1 text-[11px] text-muted">
                          Apple could not verify “Keepframe”...
                        </p>
                        <div className="mt-3 flex flex-col gap-1.5">
                          <div className="rounded-lg bg-ok py-1.5 text-xs font-bold text-white ring-2 ring-ok/35">
                            ✓ Done (Xong) ← {lang === 'vi' ? 'Bấm nút này' : 'Click here'}
                          </div>
                          <div className="rounded-lg bg-elevated py-1.5 text-xs text-muted line-through">
                            Move to Trash (Đừng bấm)
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 4 + visual Privacy & Security mockup */}
                  <div className="flex flex-col gap-4 rounded-2xl border border-line bg-elevated/45 p-4 sm:flex-row sm:items-start">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber text-sm font-bold text-[#1f1404]">
                      4
                    </span>
                    <div className="flex-1 space-y-3 text-sm leading-relaxed text-ink-secondary">
                      <div>
                        <p className="font-bold text-ink">
                          {lang === 'vi'
                            ? 'Vào Cài đặt hệ thống → Quyền riêng tư & Bảo mật → Vẫn mở'
                            : 'Go to System Settings → Privacy & Security → Open Anyway'}
                        </p>
                        <p className="mt-1">
                          {lang === 'vi' ? (
                            <>
                              Bấm hình <strong>quả táo</strong> góc trên trái →{' '}
                              <span className="mac-btn-pill">Cài đặt hệ thống</span> (<em>System Settings</em>) → chọn{' '}
                              <span className="mac-btn-pill">Quyền riêng tư & Bảo mật</span> (<em>Privacy & Security</em>) ở cột trái → kéo xuống dưới cùng phần <strong>Bảo mật (Security)</strong> → bấm{' '}
                              <span className="mac-btn-pill mac-btn-primary">Vẫn mở / Open Anyway</span>.
                            </>
                          ) : (
                            <>
                              Open <strong>Apple menu (<AppleIcon className="-mt-0.5 inline h-3 w-3" />) → System Settings → Privacy & Security</strong>, scroll down to <strong>Security</strong>, and click{' '}
                              <span className="mac-btn-pill mac-btn-primary">Open Anyway</span> within 1 hour of step 3.
                            </>
                          )}
                        </p>
                      </div>

                      {/* Mock System Settings row */}
                      <div className="max-w-md rounded-2xl border border-line-strong bg-surface p-3.5 shadow-md">
                        <p className="mb-2 text-[11px] font-semibold text-muted">
                          System Settings → Privacy & Security → Security
                        </p>
                        <div className="flex items-center justify-between gap-3 rounded-xl bg-elevated p-3">
                          <span className="text-xs leading-snug text-ink-secondary">
                            “Keepframe” was blocked to protect your Mac.
                          </span>
                          <span className="shrink-0 rounded-lg bg-[#2563eb] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                            Open Anyway
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Step 5 */}
                  <div className="flex gap-4 rounded-2xl border border-ok/35 bg-ok-soft/65 p-4">
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ok text-sm font-bold text-white">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div className="text-sm leading-relaxed text-ink-secondary">
                      <p className="font-bold text-ink">
                        {lang === 'vi'
                          ? 'Xác nhận mật khẩu máy / Touch ID → Hoàn tất!'
                          : 'Confirm with password or Touch ID → Done!'}
                      </p>
                      <p className="mt-1">
                        {lang === 'vi'
                          ? 'Nhập mật khẩu mở máy (hoặc chạm Touch ID), sau đó bấm Vẫn mở (Open Anyway) thêm 1 lần nữa. Từ bây giờ Keepframe sẽ mở bình thường mãi mãi, kể cả khi tự cập nhật phiên bản mới!'
                          : 'Enter your Mac password (or use Touch ID) and click Open Anyway once more. From now on, Keepframe opens instantly every time — including after updates!'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {versionTab === 'sonoma' && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-ok/30 bg-ok-soft/60 p-4 text-sm text-ink-secondary">
                  {lang === 'vi'
                    ? 'Tin vui! Trên macOS 14 Sonoma bạn vẫn dùng được cách giữ phím Control + bấm (hoặc chuột phải) siêu nhanh dưới đây:'
                    : 'Good news! On macOS 14 Sonoma, the classic Control-click / right-click shortcut still works:'}
                </div>

                <ol className="space-y-3 text-sm text-ink-secondary">
                  <li className="flex gap-3.5 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber text-xs font-bold text-[#1f1404]">
                      1
                    </span>
                    <span>
                      {lang === 'vi'
                        ? 'Nhấn đúp file Keepframe_2.2.0_*.dmg vừa tải và kéo biểu tượng Keepframe vào thư mục Applications (Ứng dụng).'
                        : 'Double-click the downloaded .dmg file and drag Keepframe into Applications.'}
                    </span>
                  </li>
                  <li className="flex gap-3.5 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber text-xs font-bold text-[#1f1404]">
                      2
                    </span>
                    <span>
                      {lang === 'vi' ? (
                        <>
                          Mở thư mục <strong>Applications (Ứng dụng)</strong> → <strong>giữ phím Control + bấm chuột</strong> (hoặc bấm 2 ngón trên trackpad) vào biểu tượng <strong>Keepframe</strong> → chọn <span className="mac-btn-pill">Mở (Open)</span>.
                        </>
                      ) : (
                        <>
                          Open <strong>Applications</strong> → <strong>Control-click</strong> (or right-click) <strong>Keepframe</strong> → choose <span className="mac-btn-pill">Open</span>.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex gap-3.5 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber text-xs font-bold text-[#1f1404]">
                      3
                    </span>
                    <span>
                      {lang === 'vi' ? (
                        <>
                          Ở hộp thoại hiện ra, bấm nút <span className="mac-btn-pill mac-btn-primary">Mở (Open)</span> thêm 1 lần nữa là xong! Những lần sau chỉ cần mở bình thường từ Launchpad/Dock.
                        </>
                      ) : (
                        <>
                          Click <span className="mac-btn-pill mac-btn-primary">Open</span> in the dialog. Next time it opens normally!
                        </>
                      )}
                    </span>
                  </li>
                </ol>

                <div className="flex items-start gap-3 rounded-2xl border border-line bg-sky-soft/70 p-4 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                  <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-sky-600 dark:text-sky-300" />
                  <span>
                    {lang === 'vi'
                      ? 'Mẹo nhỏ cho Sonoma: Khi bạn ghim Widget ở chế độ hình nền (Wallpaper), bấm ra khoảng trống desktop sẽ không làm mất Widget. Muốn kéo sang góc khác, bấm biểu tượng Keepframe trên thanh menu góc trên phải → Chỉnh vị trí Widget!'
                      : 'Sonoma tip: In Wallpaper mode, clicking your desktop keeps the Widget anchored nicely. Click Keepframe’s Menu Bar icon → Edit Widget Position whenever you want to move it.'}
                  </span>
                </div>
              </div>
            )}

            {versionTab === 'ventura' && (
              <div className="space-y-4">
                <p className="text-sm text-ink-secondary">
                  {lang === 'vi'
                    ? 'Keepframe hỗ trợ macOS Ventura từ bản 13.3 trở lên. Cách mở cực kỳ đơn giản:'
                    : 'Keepframe supports macOS Ventura 13.3+. Opening it takes just 3 taps:'}
                </p>

                <ol className="space-y-3 text-sm text-ink-secondary">
                  <li className="flex gap-3.5 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber text-xs font-bold text-[#1f1404]">
                      1
                    </span>
                    <span>
                      {lang === 'vi'
                        ? 'Mở file .dmg đã tải về → kéo biểu tượng Keepframe vào thư mục Applications (Ứng dụng).'
                        : 'Open the .dmg file and drag Keepframe into Applications.'}
                    </span>
                  </li>
                  <li className="flex gap-3.5 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber text-xs font-bold text-[#1f1404]">
                      2
                    </span>
                    <span>
                      {lang === 'vi' ? (
                        <>
                          Vào <strong>Applications</strong> → bấm chuột phải (hoặc giữ <strong>Control</strong> + click) vào <strong>Keepframe</strong> → bấm <span className="mac-btn-pill">Open / Mở</span>.
                        </>
                      ) : (
                        <>
                          In <strong>Applications</strong>, right-click (or Control-click) <strong>Keepframe</strong> → click <span className="mac-btn-pill">Open</span>.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex gap-3.5 rounded-2xl border border-line bg-elevated/45 p-4">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-amber text-xs font-bold text-[#1f1404]">
                      3
                    </span>
                    <span>
                      {lang === 'vi' ? (
                        <>
                          Nếu máy vẫn chưa mở, vào <span className="mac-btn-pill">Cài đặt hệ thống</span> → <span className="mac-btn-pill">Quyền riêng tư & Bảo mật</span> → cuộn xuống bấm <span className="mac-btn-pill mac-btn-primary">Vẫn mở (Open Anyway)</span>.
                        </>
                      ) : (
                        <>
                          If blocked, go to <strong>System Settings → Privacy & Security</strong> → scroll down and click <span className="mac-btn-pill mac-btn-primary">Open Anyway</span>.
                        </>
                      )}
                    </span>
                  </li>
                </ol>
              </div>
            )}

            {versionTab === 'terminal' && (
              <div className="space-y-4">
                <div className="rounded-2xl border border-ok/35 bg-ok-soft/60 p-4 text-sm text-ink-secondary">
                  {lang === 'vi'
                    ? 'Cách này dùng được cho MỌI phiên bản macOS (13, 14, 15 Sequoia, 26 Tahoe) và cũng sửa luôn lỗi báo “ứng dụng bị hỏng”. Chỉ mất đúng 5 giây, không cần nhập mật khẩu!'
                    : 'Works on EVERY macOS version (13, 14, 15 Sequoia, 26 Tahoe) and fixes “app is damaged” too. Takes 5 seconds, no password required!'}
                </div>

                <ol className="space-y-3 text-sm text-ink-secondary">
                  <li className="flex gap-3">
                    <span className="font-bold text-amber">1.</span>
                    <span>
                      {lang === 'vi'
                        ? 'Nhớ kéo Keepframe vào thư mục Applications (Ứng dụng) trước nhé.'
                        : 'Make sure Keepframe is already dragged into your Applications folder.'}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-amber">2.</span>
                    <span>
                      {lang === 'vi' ? (
                        <>
                          Nhấn tổ hợp <kbd className="kbd">⌘ Command</kbd> + <kbd className="kbd">Space</kbd> → gõ <strong>Terminal</strong> → nhấn <strong>Enter</strong>.
                        </>
                      ) : (
                        <>
                          Press <kbd className="kbd">⌘ Command</kbd> + <kbd className="kbd">Space</kbd> → type <strong>Terminal</strong> → hit <strong>Enter</strong>.
                        </>
                      )}
                    </span>
                  </li>
                  <li className="flex gap-3">
                    <span className="font-bold text-amber">3.</span>
                    <span>
                      {lang === 'vi'
                        ? 'Bấm nút “Sao chép lệnh” bên dưới, dán vào cửa sổ đen/trắng Terminal rồi nhấn Enter:'
                        : 'Click Copy below, paste into Terminal, and hit Enter:'}
                    </span>
                  </li>
                </ol>

                <div className="rounded-2xl border border-line-strong bg-elevated p-4">
                  <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink">
                      <Terminal className="h-4 w-4 text-amber" />
                      {lang === 'vi' ? 'Lệnh mở khoá 1 dòng' : '1-line unlock command'}
                    </span>
                    <CopyButton
                      value={terminalCmd}
                      label={lang === 'vi' ? 'Sao chép lệnh' : 'Copy command'}
                      copiedLabel={lang === 'vi' ? 'Đã sao chép ✓' : 'Copied ✓'}
                    />
                  </div>
                  <pre className="overflow-x-auto rounded-xl bg-surface px-4 py-3 font-mono text-xs text-ink ring-1 ring-line">
                    <code>{terminalCmd}</code>
                  </pre>
                </div>

                <p className="flex items-center gap-2 text-xs text-muted">
                  <ShieldCheck className="h-4 w-4 shrink-0 text-ok" />
                  <span>
                    {lang === 'vi'
                      ? 'Lệnh này chỉ gỡ nhãn “tải từ Internet” trên riêng app Keepframe, không ảnh hưởng bất kỳ cài đặt bảo mật nào khác của máy Mac.'
                      : 'This only removes the download quarantine flag on Keepframe itself — it never weakens macOS system security.'}
                  </span>
                </p>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Friendly Mac FAQ */}
      <div className="space-y-2.5">
        <h3 className="mb-3 flex items-center gap-2 px-1 text-base font-bold text-ink">
          <HelpCircle className="h-5 w-5 text-amber" />
          <span>
            {lang === 'vi'
              ? 'Gặp khó khi cài trên Mac? Xem nhanh ở đây:'
              : 'Running into trouble on Mac? Quick answers:'}
          </span>
        </h3>
        {MAC_TROUBLESHOOT.map((item, idx) => {
          const isOpen = openFaq === idx;
          return (
            <div key={item.q.en} className="surface-card overflow-hidden rounded-2xl">
              <button
                type="button"
                onClick={() => setOpenFaq(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink transition-colors hover:bg-elevated/45"
              >
                <span>{item.q[lang]}</span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-muted transition-transform duration-200 ${
                    isOpen ? 'rotate-180 text-amber' : ''
                  }`}
                />
              </button>
              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-line bg-elevated/30 px-5 py-4 text-sm leading-relaxed text-ink-secondary">
                      {item.a[lang]}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Warm privacy assurance strip */}
      <div className="flex items-center gap-3 rounded-2xl border border-ok/25 bg-ok-soft/60 px-5 py-3.5 text-xs text-ink-secondary sm:text-sm">
        <Lock className="h-4 w-4 shrink-0 text-ok" />
        <span>
          {lang === 'vi'
            ? 'Yên tâm sử dụng: Keepframe kết nối trực tiếp từ máy bạn, không lưu mật khẩu hay ảnh của bạn ở bất kỳ máy chủ nào.'
            : 'Private by design: Keepframe connects directly from your Mac and never stores your photos or password on any relay server.'}
        </span>
      </div>
    </div>
  );
}
