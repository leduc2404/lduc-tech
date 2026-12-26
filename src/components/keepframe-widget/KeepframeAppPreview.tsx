import {
  Camera,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Keyboard,
  LayoutGrid,
  MessageCircle,
  PanelLeftClose,
  PanelLeftOpen,
  PictureInPicture2,
  RefreshCw,
  Search,
  Settings,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PREVIEW_FRIENDS, PREVIEW_MOMENTS, type PreviewMoment } from '@/data/feed-samples';
import type { Lang } from '@/data/keepframe';
import { KeepframeLogo } from './KeepframeLogo';
import {
  NoelCardSnowDrift,
  NoelCornerFrost,
  NoelHeaderSnow,
  NoelSantaHat,
  NoelSidebarSnow,
  NoelSnowflakeMark,
  NoelStringLights,
} from './NoelDecorations';

type AppTab = 'feed' | 'rollcall' | 'studio' | 'chat' | 'friends' | 'settings';
type AppTheme = 'noel' | 'obsidian';

const NAV_ITEMS: Array<{ id: AppTab; label: { vi: string; en: string }; icon: typeof LayoutGrid }> = [
  { id: 'feed', label: { vi: 'Bảng tin', en: 'Feed' }, icon: LayoutGrid },
  { id: 'rollcall', label: { vi: 'Rollcall', en: 'Rollcall' }, icon: Sparkles },
  { id: 'studio', label: { vi: 'Đăng Locket', en: 'Studio' }, icon: Camera },
  { id: 'chat', label: { vi: 'Tin nhắn', en: 'Chat' }, icon: MessageCircle },
  { id: 'friends', label: { vi: 'Bạn bè', en: 'Friends' }, icon: Users },
  { id: 'settings', label: { vi: 'Cài đặt', en: 'Settings' }, icon: Settings },
];

const QUICK_EMOJIS = ['💛', '🔥', '😍', '💕', '😂'] as const;

/**
 * Full 1:1 HTML/CSS/JS port of Keepframe's Main Desktop Window (AppShell + FeedView),
 * defaulting to the cozy Noel Ấm Áp theme with fresh sample photography.
 */
export default function KeepframeAppPreview({ lang }: { lang: Lang }) {
  const [activeTab, setActiveTab] = useState<AppTab>('feed');
  const [appTheme, setAppTheme] = useState<AppTheme>('noel');
  const [collapsed, setCollapsed] = useState(false);
  const [selectedFriendUid, setSelectedFriendUid] = useState<string | null>(null);
  const [selectedMomentId, setSelectedMomentId] = useState<string>('p1');
  const [lightboxMomentId, setLightboxMomentId] = useState<string | null>(null);
  const [burstEmoji, setBurstEmoji] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [syncing, setSyncing] = useState(false);
  const [syncLabel, setSyncLabel] = useState(lang === 'vi' ? 'Đồng bộ Vừa xong' : 'Synced just now');
  const [toast, setToast] = useState<string | null>(null);

  const railRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const burstTimerRef = useRef<number | null>(null);

  const isNoel = appTheme === 'noel';

  useEffect(() => {
    setSyncLabel(lang === 'vi' ? 'Đồng bộ Vừa xong' : 'Synced just now');
  }, [lang]);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    };
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2000);
  };

  const triggerSync = () => {
    if (syncing) return;
    setSyncing(true);
    setSyncLabel(lang === 'vi' ? 'Đang đồng bộ...' : 'Syncing...');
    window.setTimeout(() => {
      setSyncing(false);
      setSyncLabel(lang === 'vi' ? 'Đã đồng bộ mới nhất' : 'All caught up');
      showToast(lang === 'vi' ? 'Đã đồng bộ dữ liệu mới nhất ✓' : 'Synced latest moments ✓');
    }, 520);
  };

  const triggerBurst = (emoji: string) => {
    setBurstEmoji(null);
    requestAnimationFrame(() => setBurstEmoji(emoji));
    if (burstTimerRef.current) window.clearTimeout(burstTimerRef.current);
    burstTimerRef.current = window.setTimeout(() => setBurstEmoji(null), 980);
  };

  const filteredMoments = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PREVIEW_MOMENTS.filter((m) => {
      if (selectedFriendUid && m.authorUid !== selectedFriendUid) return false;
      if (q) {
        return (
          m.authorName.toLowerCase().includes(q) ||
          m.caption.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [selectedFriendUid, searchQuery]);

  const buckets = useMemo(() => {
    const groups: Array<{ id: 'today' | 'yesterday' | 'week'; label: { vi: string; en: string }; items: PreviewMoment[] }> = [
      { id: 'today', label: { vi: 'Hôm nay', en: 'Today' }, items: filteredMoments.filter((m) => m.bucket === 'today') },
      { id: 'yesterday', label: { vi: 'Hôm qua', en: 'Yesterday' }, items: filteredMoments.filter((m) => m.bucket === 'yesterday') },
      { id: 'week', label: { vi: 'Tuần này', en: 'This week' }, items: filteredMoments.filter((m) => m.bucket === 'week') },
    ];
    return groups.filter((g) => g.items.length > 0);
  }, [filteredMoments]);

  const lightboxIndex = lightboxMomentId
    ? filteredMoments.findIndex((m) => m.id === lightboxMomentId)
    : -1;
  const lightboxMoment = lightboxIndex >= 0 ? filteredMoments[lightboxIndex] : null;

  useEffect(() => {
    if (!lightboxMoment) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxMomentId(null);
      else if (e.key === 'ArrowRight' && lightboxIndex < filteredMoments.length - 1) {
        setLightboxMomentId(filteredMoments[lightboxIndex + 1].id);
      } else if (e.key === 'ArrowLeft' && lightboxIndex > 0) {
        setLightboxMomentId(filteredMoments[lightboxIndex - 1].id);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxMoment, lightboxIndex, filteredMoments]);

  const scrollRail = (dir: -1 | 1) => {
    railRef.current?.scrollBy({ left: dir * 240, behavior: 'smooth' });
  };

  return (
    <div
      data-kf-theme={isNoel ? 'noel' : undefined}
      className="kf-widget-scope relative overflow-hidden rounded-[26px] border border-line-strong shadow-[var(--shadow-float)]"
    >
      <div className="relative flex min-h-[540px] w-full flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)] md:flex-row">
        {/* ── LEFT NAVIGATION RAIL (1:1 AppShell.tsx) ───────────────── */}
        <aside
          className={`relative hidden shrink-0 flex-col justify-between border-r border-[var(--border-hairline)] bg-[var(--bg-surface)] transition-[width,padding] duration-200 ease-out md:flex ${
            collapsed ? 'w-[70px] px-2 py-3.5' : 'w-[208px] p-3.5'
          }`}
        >
          {isNoel ? (
            <>
              <NoelSidebarSnow />
              <NoelStringLights collapsed={collapsed} />
            </>
          ) : null}

          <div className={`relative z-10 space-y-5 ${isNoel ? 'pt-3' : ''}`}>
            {/* Brand + Collapse Toggle */}
            <div
              className={`flex items-center ${
                collapsed ? 'flex-col gap-2.5' : 'justify-between gap-2 px-1 pt-0.5'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="relative shrink-0">
                  <KeepframeLogo className="h-9 w-9 drop-shadow-sm" />
                  {isNoel ? (
                    <NoelSantaHat className="absolute -right-[6px] -top-[9px] h-[22px] w-[26px] rotate-[14deg]" />
                  ) : null}
                </div>
                {!collapsed ? (
                  <div className="min-w-0">
                    <div className="truncate font-display text-[15px] font-bold tracking-tight text-white">
                      Keepframe
                    </div>
                    <div
                      className={`truncate text-[10.5px] ${
                        isNoel ? 'font-medium text-[var(--accent-amber)]' : 'text-[var(--text-muted)]'
                      }`}
                    >
                      {isNoel ? (lang === 'vi' ? 'Giáng Sinh An Lành!' : 'Happy Holidays!') : 'Desktop v2.2'}
                    </div>
                  </div>
                ) : null}
              </div>
              <button
                type="button"
                onClick={() => setCollapsed((v) => !v)}
                aria-label={collapsed ? 'Mở rộng thanh điều hướng' : 'Thu gọn thanh điều hướng'}
                className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[var(--text-muted)] transition hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                {collapsed ? <PanelLeftOpen className="h-3.5 w-3.5" /> : <PanelLeftClose className="h-3.5 w-3.5" />}
              </button>
            </div>

            {/* 6 Nav Items */}
            <nav className="space-y-1" aria-label="Điều hướng xem trước">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveTab(item.id)}
                    className={`relative flex w-full cursor-pointer items-center rounded-xl text-[13px] font-medium transition ${
                      collapsed ? 'justify-center py-2.5' : 'gap-2.5 px-3 py-2'
                    } ${
                      active
                        ? 'border border-[var(--border-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                        : 'border border-transparent text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed ? <span className="truncate">{item.label[lang]}</span> : null}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom CTA & Account Switcher */}
          <div className="relative z-10 space-y-2.5 border-t border-[var(--border-hairline)] pt-3">
            <div className="relative">
              {isNoel ? (
                <NoelCardSnowDrift
                  insetClass={collapsed ? 'inset-x-2 w-[calc(100%-16px)]' : 'inset-x-3 w-[calc(100%-24px)]'}
                  maxHeight={4.2}
                  opacity={0.94}
                />
              ) : null}
              <button
                type="button"
                onClick={() => showToast(lang === 'vi' ? 'Widget nằm ngay ở phần đầu trang ↑' : 'Scroll up to try Widget 2.0 ↑')}
                className={`relative flex w-full cursor-pointer items-center justify-center gap-2 overflow-hidden rounded-xl border bg-[var(--bg-elevated)] text-[11.5px] font-semibold text-[var(--text-primary)] transition hover:border-[var(--border-amber)] hover:text-[var(--accent-amber)] ${
                  isNoel ? 'kf-app-snow-btn' : 'border-[var(--border-strong)]'
                } ${collapsed ? 'p-2.5' : 'px-2.5 py-2'}`}
              >
                {isNoel ? <NoelCornerFrost /> : null}
                <PictureInPicture2 className="relative z-10 h-3.5 w-3.5 shrink-0" />
                {!collapsed ? <span className="relative z-10 truncate">Mở Desktop Widget</span> : null}
              </button>
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('settings')}
              className={`flex w-full cursor-pointer items-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-panel)] transition hover:border-[var(--border-strong)] ${
                collapsed ? 'justify-center p-1.5' : 'justify-between gap-2 px-2.5 py-2'
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <img
                  src="/avatar.png"
                  alt="Lê Đức"
                  className="h-7 w-7 shrink-0 rounded-full object-cover ring-1 ring-white/20"
                  width="28"
                  height="28"
                />
                {!collapsed ? (
                  <div className="min-w-0 text-left leading-tight">
                    <div className="truncate text-[11.5px] font-bold text-white">Lê Đức</div>
                    <div className="truncate text-[10px] text-[var(--text-muted)]">@leduc2404</div>
                  </div>
                ) : null}
              </div>
              {!collapsed ? <ChevronDown className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)]" /> : null}
            </button>
          </div>
        </aside>

        {/* ── MAIN CONTENT AREA ──────────────────────────────────────── */}
        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          {/* Seamless Top Utility Strip */}
          <header className="relative flex h-12 shrink-0 items-center justify-between gap-2 bg-[var(--bg-canvas)] px-4">
            {isNoel ? <NoelHeaderSnow /> : null}
            <div className="relative z-10 flex min-w-0 items-center gap-2.5">
              <div className="flex items-center gap-2 md:hidden">
                <KeepframeLogo className="h-6 w-6" />
                <span className="font-display text-sm font-bold text-white">Keepframe</span>
              </div>
              <span className="hidden items-center gap-1.5 text-[11.5px] text-[var(--text-muted)] sm:inline-flex">
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    syncing ? 'animate-pulse bg-[var(--accent-amber)]' : 'bg-[var(--success)]'
                  }`}
                />
                <span>{syncLabel}</span>
              </span>
            </div>

            <div className="relative z-10 flex shrink-0 items-center gap-1.5">
              {searchOpen ? (
                <div className="flex items-center gap-1.5 rounded-xl border border-[var(--border-amber)] bg-[var(--bg-panel)] px-2.5 py-1">
                  <Search className="h-3.5 w-3.5 text-[var(--accent-amber)]" />
                  <input
                    ref={searchInputRef}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setActiveTab('feed');
                    }}
                    placeholder={lang === 'vi' ? 'Tìm tên, caption...' : 'Filter name, caption...'}
                    className="w-28 bg-transparent text-[11.5px] text-white placeholder:text-[var(--text-muted)] focus:outline-none sm:w-40"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSearchOpen(false);
                    }}
                    className="cursor-pointer text-[var(--text-muted)] hover:text-white"
                    aria-label="Đóng tìm kiếm"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-panel)] px-2.5 py-1.5 text-[11.5px] text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-white"
                >
                  <Search className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <span className="hidden sm:inline">{lang === 'vi' ? 'Tìm nhanh...' : 'Quick find...'}</span>
                  <kbd className="hidden rounded border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-1.5 py-0.5 font-mono-code text-[9.5px] text-[var(--text-muted)] sm:inline">
                    Ctrl K
                  </kbd>
                </button>
              )}

              <button
                type="button"
                onClick={() => showToast(lang === 'vi' ? 'Phím mũi tên ← → xem ảnh, Esc để đóng' : 'Arrows to browse, Esc to close')}
                aria-label="Phím tắt"
                className="hidden h-7 w-7 cursor-pointer items-center justify-center rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-panel)] text-[var(--text-secondary)] hover:text-white sm:inline-flex"
              >
                <Keyboard className="h-3.5 w-3.5" />
              </button>

              <button
                type="button"
                onClick={triggerSync}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-2.5 py-1.5 text-[11.5px] font-semibold text-white transition hover:border-[var(--border-amber)]"
              >
                <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin text-[var(--accent-amber)]' : ''}`} />
                <span className="hidden sm:inline">{lang === 'vi' ? 'Đồng bộ' : 'Sync'}</span>
              </button>
            </div>
          </header>

          {/* Main Tab Views */}
          <div className="kf-no-scrollbar flex-1 overflow-y-auto px-4 pb-5 pt-1 md:px-5">
            {activeTab === 'feed' && (
              <div className="space-y-5">
                {/* Horizontal Story-Avatar Friend Rail */}
                <div className="relative flex items-center">
                  <button
                    type="button"
                    onClick={() => scrollRail(-1)}
                    aria-label="Cuộn trái"
                    className="hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[var(--bg-elevated)]/90 text-white/80 shadow-md transition hover:border-[var(--border-amber)] hover:text-white sm:flex"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </button>

                  <div
                    ref={railRef}
                    className="kf-no-scrollbar mx-2 flex flex-1 items-start gap-3 overflow-x-auto scroll-smooth py-1"
                  >
                    {PREVIEW_FRIENDS.map((f) => {
                      const active = selectedFriendUid === f.uid;
                      return (
                        <button
                          key={f.uid}
                          type="button"
                          onClick={() => setSelectedFriendUid(active ? null : f.uid)}
                          className="group flex w-[54px] shrink-0 cursor-pointer flex-col items-center gap-1.5"
                        >
                          <span
                            className={`flex h-11 w-11 items-center justify-center overflow-hidden rounded-full p-[2px] transition-transform duration-150 group-hover:scale-105 ${
                              active
                                ? 'ring-2 ring-[var(--accent-amber)] bg-[var(--accent-amber)]'
                                : isNoel
                                  ? 'ring-1 ring-[rgba(224,240,255,0.45)]'
                                  : 'ring-1 ring-white/25'
                            }`}
                          >
                            {f.avatarUrl ? (
                              <img
                                src={f.avatarUrl}
                                alt={f.name}
                                className="h-full w-full rounded-full object-cover"
                              />
                            ) : (
                              <span className="flex h-full w-full items-center justify-center rounded-full bg-[var(--bg-elevated)] text-xs font-bold text-white">
                                {f.initial ?? f.name.charAt(0)}
                              </span>
                            )}
                          </span>
                          <span
                            className={`w-full truncate text-center text-[10px] ${
                              active ? 'font-bold text-[var(--accent-amber)]' : 'text-[var(--text-secondary)]'
                            }`}
                          >
                            {f.name}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => scrollRail(1)}
                    aria-label="Cuộn phải"
                    className="hidden h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-[var(--bg-elevated)]/90 text-white/80 shadow-md transition hover:border-[var(--border-amber)] hover:text-white sm:flex"
                  >
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Active filter pill */}
                {selectedFriendUid ? (
                  <div className="flex items-center gap-2 text-xs">
                    <span className="text-[var(--text-muted)]">
                      {lang === 'vi' ? 'Đang xem ảnh của:' : 'Filtering by:'}
                    </span>
                    <button
                      type="button"
                      onClick={() => setSelectedFriendUid(null)}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-amber)] bg-[var(--accent-amber-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-amber)]"
                    >
                      <span>{PREVIEW_FRIENDS.find((f) => f.uid === selectedFriendUid)?.name}</span>
                      <X className="h-3 w-3" />
                    </button>
                  </div>
                ) : null}

                {/* Date-Grouped Contact Sheet Grid */}
                {buckets.length === 0 ? (
                  <div className="rounded-2xl border border-white/10 bg-[var(--bg-surface)] py-16 text-center text-xs text-[var(--text-muted)]">
                    {lang === 'vi' ? 'Chưa có khoảnh khắc phù hợp.' : 'No matching moments.'}
                  </div>
                ) : (
                  buckets.map((bucket) => (
                    <div key={bucket.id} className="space-y-2.5">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text-primary)]">
                        {isNoel ? (
                          <NoelSnowflakeMark className="h-3 w-3 text-[#d8ebff]/80" />
                        ) : null}
                        <span>{bucket.label[lang]}</span>
                        <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono-code text-[10px] text-[var(--text-muted)] tabular-nums">
                          {bucket.items.length}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
                        {bucket.items.map((m) => {
                          const active = selectedMomentId === m.id;
                          return (
                            <div
                              key={m.id}
                              className={`group relative aspect-square w-full overflow-hidden rounded-2xl border bg-[var(--bg-surface)] transition duration-200 ${
                                active
                                  ? 'border-[var(--accent-amber)] ring-2 ring-[var(--accent-amber)]/45 shadow-[0_12px_30px_rgba(255,184,0,0.18)]'
                                  : 'border-[var(--border-hairline)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[0_12px_28px_rgba(0,0,0,0.45)]'
                              }`}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setSelectedMomentId(m.id);
                                  setLightboxMomentId(m.id);
                                }}
                                className="relative block h-full w-full cursor-pointer text-left"
                              >
                                <img
                                  src={m.imageUrl}
                                  alt={m.caption}
                                  loading="lazy"
                                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                                />
                                <span className="absolute left-2 top-2 rounded-full border border-white/10 bg-black/74 px-2 py-0.5 text-[10px] font-medium text-white/92 tabular-nums">
                                  {m.relativeTime[lang]}
                                </span>
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-2.5 pt-7">
                                  <div className="truncate text-[11px] font-semibold text-white">
                                    {m.authorName}
                                  </div>
                                  <div className="truncate text-[10.5px] text-white/85">
                                    {m.caption}
                                  </div>
                                </div>
                              </button>

                              {/* Hover Quick Actions */}
                              <div className="pointer-events-none absolute right-2 top-2 z-10 flex items-center gap-1 opacity-0 transition-opacity duration-150 group-hover:pointer-events-auto group-hover:opacity-100">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setSelectedMomentId(m.id);
                                    showToast(`❤️ ${m.authorName}`);
                                  }}
                                  aria-label="Thả tim nhanh"
                                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/78 text-white transition hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
                                >
                                  <Heart className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => showToast(lang === 'vi' ? 'Đã lưu ảnh mẫu (demo)' : 'Saved preview')}
                                  aria-label="Lưu về máy"
                                  className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-black/78 text-white transition hover:border-[var(--accent-amber)] hover:text-[var(--accent-amber)]"
                                >
                                  <Download className="h-3 w-3" />
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="mx-auto max-w-lg space-y-4 py-6">
                <h3 className="font-display text-lg font-bold text-white">
                  {lang === 'vi' ? 'Giao diện Keepframe' : 'Appearance'}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {(
                    [
                      { id: 'noel', label: 'Noel Ấm Áp ❄️', desc: lang === 'vi' ? 'Rừng thông & đèn vàng dịu' : 'Evergreen pine & warm glow' },
                      { id: 'obsidian', label: 'Obsidian', desc: lang === 'vi' ? 'Tối giản phòng tối' : 'Classic darkroom' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setAppTheme(t.id)}
                      className={`cursor-pointer rounded-2xl border p-4 text-left transition ${
                        appTheme === t.id
                          ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <p className="text-sm font-bold text-white">{t.label}</p>
                      <p className="mt-1 text-xs text-[var(--text-secondary)]">{t.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {(activeTab === 'rollcall' || activeTab === 'studio' || activeTab === 'chat' || activeTab === 'friends') && (
              <div className="flex min-h-[360px] flex-col items-center justify-center gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-8 text-center">
                <KeepframeLogo className="h-11 w-11" />
                <h3 className="font-display text-lg font-bold text-white">
                  {activeTab === 'rollcall'
                    ? 'Rollcall tổng kết tuần'
                    : activeTab === 'studio'
                      ? 'Studio đăng ảnh & video 1:1'
                      : activeTab === 'chat'
                        ? 'Nhắn tin thời gian thực'
                        : 'Danh bạ bạn bè & thẻ QR'}
                </h3>
                <p className="max-w-sm text-xs leading-relaxed text-[var(--text-secondary)]">
                  {lang === 'vi'
                    ? 'Tải ứng dụng Keepframe để trải nghiệm trọn vẹn tính năng này ngay trên máy tính.'
                    : 'Download Keepframe Desktop to enjoy the full native experience.'}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab('feed')}
                  className="mt-2 cursor-pointer rounded-full border border-[var(--border-amber)] bg-[var(--accent-amber-soft)] px-4 py-1.5 text-xs font-semibold text-[var(--accent-amber)] hover:bg-[var(--accent-amber)] hover:text-[var(--accent-ink)]"
                >
                  {lang === 'vi' ? '← Quay lại Bảng tin' : '← Back to Feed'}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Toast inside App Preview */}
        {toast ? (
          <div className="locket-modal-in pointer-events-none absolute right-4 bottom-4 z-40 rounded-full border border-[var(--border-amber)] bg-black/88 px-3.5 py-1.5 text-xs font-semibold text-[var(--accent-amber)] shadow-xl">
            {toast}
          </div>
        ) : null}

        {/* In-App Lightbox Modal */}
        {lightboxMoment ? (
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => setLightboxMomentId(null)}
            className="locket-modal-in absolute inset-0 z-50 flex items-center justify-center bg-black/82 p-4 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setLightboxMomentId(null)}
              aria-label="Đóng"
              className="absolute right-4 top-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[360px] flex-col gap-3 rounded-[28px] border border-white/15 bg-[var(--bg-surface)] p-3 shadow-2xl"
            >
              <div className="relative aspect-square w-full overflow-hidden rounded-[22px] bg-black">
                <img
                  src={lightboxMoment.imageUrl}
                  alt={lightboxMoment.caption}
                  className="h-full w-full object-cover"
                />
                {burstEmoji ? (
                  <div className="locket-emoji-pop pointer-events-none absolute inset-0 flex items-center justify-center text-6xl drop-shadow-2xl">
                    {burstEmoji}
                  </div>
                ) : null}
                <div className="absolute inset-x-0 bottom-3 flex justify-center">
                  <span className="rounded-full border border-white/20 bg-black/78 px-3.5 py-1 text-xs font-medium text-white shadow-lg">
                    {lightboxMoment.caption}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-xs font-bold text-white">{lightboxMoment.authorName}</p>
                  <p className="text-[10.5px] text-[var(--text-muted)]">{lightboxMoment.relativeTime[lang]}</p>
                </div>
                <div className="flex items-center gap-1">
                  {QUICK_EMOJIS.map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => triggerBurst(em)}
                      className="cursor-pointer rounded-full p-1 text-base transition hover:scale-125"
                    >
                      {em}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
}

