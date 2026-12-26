import {
  ArrowDownLeft,
  ArrowDownRight,
  ArrowUpLeft,
  ArrowUpRight,
  Camera,
  Check,
  ChevronLeft,
  ChevronRight,
  Crosshair,
  ExternalLink,
  Layers,
  Lock,
  MessageCircle,
  Move,
  Pin,
  Play,
  RefreshCw,
  Send,
  SlidersHorizontal,
  Sparkles,
  Unlock,
  X,
} from 'lucide-react';
import {
  type FormEvent,
  type MouseEvent as ReactMouseEvent,
  type WheelEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import type { Lang } from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import { SAMPLE_FRIENDS, SAMPLE_MOMENTS, type SampleMoment } from '@/data/widget-samples';
import { KeepframeLogo } from './KeepframeLogo';
import {
  NoelCardSnowDrift,
  NoelCornerFrost,
  NoelSantaHat,
  NoelSnowflakeMark,
  NoelWidgetFrostCorners,
  NoelWidgetLights,
} from './NoelDecorations';
import { OverlayPill, parseReviewOverlay, sanitizeCaptionText } from './OverlayPill';

type WidgetSizePreset = 'sm' | 'md' | 'lg';
type WidgetFrameTheme = 'obsidian' | 'polaroid' | 'ambient';
type WidgetPinMode = 'wallpaper' | 'desktop' | 'floating';
type WidgetIdleOpacity = 100 | 85 | 70;
type AppVisualTheme = 'obsidian' | 'noel';

const DEFAULT_QUICK_REACTIONS = ['💛', '🔥', '😍', '💕', '😂'] as const;
const WIDGET_LARGE_REACTIONS = ['💛', '🔥', '😍', '💕', '😂'] as const;
const STORY_SEG_KEYS = ['s0', 's1', 's2', 's3', 's4', 's5', 's6', 's7', 's8', 's9'] as const;
const MAX_STORY_SEGMENTS = STORY_SEG_KEYS.length;

function getWidgetSizeTokens(preset: WidgetSizePreset) {
  if (preset === 'sm') {
    return {
      widthPx: 276,
      heightPx: 300,
      outerRadiusClass: 'rounded-[26px]',
      innerInsetRadiusClass: 'rounded-[20px]',
      avatarSizeClass: 'h-6 w-6',
      reactionLimit: 4,
      compactOverlay: true,
      isSmall: true,
      isLarge: false,
    };
  }
  if (preset === 'lg') {
    return {
      widthPx: 382,
      heightPx: 412,
      outerRadiusClass: 'rounded-[38px]',
      innerInsetRadiusClass: 'rounded-[30px]',
      avatarSizeClass: 'h-8 w-8',
      reactionLimit: 5,
      compactOverlay: false,
      isSmall: false,
      isLarge: true,
    };
  }
  return {
    widthPx: 344,
    heightPx: 372,
    outerRadiusClass: 'rounded-[34px]',
    innerInsetRadiusClass: 'rounded-[26px]',
    avatarSizeClass: 'h-7 w-7',
    reactionLimit: 5,
    compactOverlay: true,
    isSmall: false,
    isLarge: false,
  };
}

function getNoelCountdownLabel(now: Date = new Date()): string {
  const month = now.getMonth();
  const day = now.getDate();
  if (month === 11) {
    if (day === 24 || day === 25) return 'Giáng Sinh An Lành!';
    if (day < 24) return `Còn ${24 - day} ngày đến Noel`;
    return `Mùa lễ hội ${now.getFullYear()}`;
  }
  return 'Chế độ Noel ấm áp';
}

function SmartAvatar({
  src,
  alt,
  fallbackText,
  wrapperClassName,
  fallbackStyle,
}: {
  src?: string;
  alt: string;
  fallbackText?: string;
  wrapperClassName: string;
  fallbackStyle?: { backgroundColor: string };
}) {
  const [failed, setFailed] = useState(false);
  useEffect(() => setFailed(false), [src]);

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-full ${wrapperClassName}`}
      style={!src || failed ? fallbackStyle : undefined}
    >
      {src && !failed ? (
        <img src={src} alt={alt} onError={() => setFailed(true)} className="h-full w-full object-cover" />
      ) : (
        <span className="text-[11px] font-bold text-[#120f04]">{fallbackText ?? '?'}</span>
      )}
    </div>
  );
}

/**
 * Full 1:1 port of Keepframe Desktop Widget 2.0 (apps/desktop/src/views/WidgetView.tsx)
 * running natively inside the browser with local sample state & full Control Center.
 */
export default function KeepframeWidget({ lang }: { lang: Lang }) {
  const [index, setIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [replyOpen, setReplyOpen] = useState(false);
  const [replyText, setReplyText] = useState('');
  const [controlsOpen, setControlsOpen] = useState(false);
  const [vipQuery, setVipQuery] = useState('');
  const [reactFeedback, setReactFeedback] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Authentic Keepframe Widget 2.0 Settings state
  const [widgetSize, setWidgetSize] = useState<WidgetSizePreset>('md');
  const [widgetTheme, setWidgetTheme] = useState<WidgetFrameTheme>('obsidian');
  const [widgetMode, setWidgetMode] = useState<WidgetPinMode>('desktop');
  const [widgetLocked, setWidgetLocked] = useState(false);
  const [widgetZenMode, setWidgetZenMode] = useState(false);
  const [widgetIdleOpacity, setWidgetIdleOpacity] = useState<WidgetIdleOpacity>(100);
  const [widgetSlideshowSec, setWidgetSlideshowSec] = useState<number>(0);
  const [appTheme, setAppTheme] = useState<AppVisualTheme>('obsidian');
  const [pinnedFriendUid, setPinnedFriendUid] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });

  const reactTimerRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const replyInputRef = useRef<HTMLInputElement | null>(null);
  const wheelCooldownRef = useRef(0);
  const dragStartRef = useRef<{ mouseX: number; mouseY: number; ox: number; oy: number } | null>(null);

  const friends = SAMPLE_FRIENDS;

  const filteredVipFriends = useMemo(() => {
    const q = vipQuery.trim().toLowerCase();
    const list = q
      ? friends.filter(
          (f) =>
            f.displayName.toLowerCase().includes(q) ||
            f.username.toLowerCase().includes(q) ||
            f.uid.toLowerCase().includes(q)
        )
      : [...friends];
    if (pinnedFriendUid) {
      list.sort((a, b) => (a.uid === pinnedFriendUid ? -1 : b.uid === pinnedFriendUid ? 1 : 0));
    }
    return list;
  }, [friends, vipQuery, pinnedFriendUid]);

  const visibleMoments = useMemo<SampleMoment[]>(() => {
    if (!pinnedFriendUid) return SAMPLE_MOMENTS;
    return SAMPLE_MOMENTS.filter((m) => m.userUid === pinnedFriendUid);
  }, [pinnedFriendUid]);

  const sizeTokens = useMemo(() => getWidgetSizeTokens(widgetSize), [widgetSize]);

  useEffect(() => {
    if (visibleMoments.length === 0) setIndex(0);
    else if (index >= visibleMoments.length) setIndex(visibleMoments.length - 1);
  }, [visibleMoments.length, index]);

  useEffect(() => {
    return () => {
      if (reactTimerRef.current !== null) window.clearTimeout(reactTimerRef.current);
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    if (replyOpen) window.setTimeout(() => replyInputRef.current?.focus(), 30);
  }, [replyOpen]);

  // Auto-Slideshow timer (pauses on hover, reply, or Control Center)
  useEffect(() => {
    if (widgetSlideshowSec <= 0 || visibleMoments.length <= 1 || hovered || replyOpen || controlsOpen) {
      return;
    }
    const timer = window.setInterval(() => {
      setIndex((cur) => (cur + 1) % visibleMoments.length);
    }, widgetSlideshowSec * 1000);
    return () => window.clearInterval(timer);
  }, [widgetSlideshowSec, visibleMoments.length, hovered, replyOpen, controlsOpen]);

  // Keyboard shortcuts when hovered or focused inside Widget
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (replyOpen) setReplyOpen(false);
        else if (controlsOpen) setControlsOpen(false);
        else if (editMode) {
          setEditMode(false);
          setDragOffset({ x: 0, y: 0 });
        }
        return;
      }
      if (!hovered) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) return;

      if (e.key === 'ArrowRight' && visibleMoments.length > 1) {
        setIndex((i) => Math.min(visibleMoments.length - 1, i + 1));
      } else if (e.key === 'ArrowLeft' && visibleMoments.length > 1) {
        setIndex((i) => Math.max(0, i - 1));
      } else if ((e.key === 'r' || e.key === 'R') && !controlsOpen) {
        e.preventDefault();
        setReplyOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [hovered, replyOpen, controlsOpen, editMode, visibleMoments.length]);

  const active = visibleMoments[index] ?? visibleMoments[0] ?? null;
  const authorName = active?.authorName ?? 'Keepframe Widget';
  const authorAvatar = active?.authorAvatar;
  const safeImageUrl = active?.imageUrl ?? '/keepframe/samples/sample-1.jpg';

  const polaroidCaption = active
    ? (() => {
        const firstOv = active.overlays.find((ov) => ov.overlayType === 'caption') ?? active.overlays[0];
        const review = parseReviewOverlay(firstOv, active.caption);
        if (review) {
          const stars = `${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}`;
          return review.comment ? `${stars} ${review.comment}` : stars;
        }
        return (
          sanitizeCaptionText(active.caption) ||
          sanitizeCaptionText(firstOv?.text) ||
          sanitizeCaptionText(firstOv?.altText)
        );
      })()
    : '';

  function showWidgetToast(msg: string) {
    setToastMsg(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToastMsg(null);
      toastTimerRef.current = null;
    }, 2200);
  }

  function handleQuickReact(emoji: string) {
    if (!active) return;
    setReactFeedback(null);
    requestAnimationFrame(() => setReactFeedback(emoji));
    if (reactTimerRef.current !== null) window.clearTimeout(reactTimerRef.current);
    reactTimerRef.current = window.setTimeout(() => {
      setReactFeedback(null);
      reactTimerRef.current = null;
    }, 1080);
  }

  function handleSendInlineReply(e: FormEvent) {
    e.preventDefault();
    const text = replyText.trim();
    if (!active || !text) return;
    setReplyText('');
    setReplyOpen(false);
    showWidgetToast(lang === 'vi' ? `Đã gửi tới ${authorName} ✓` : `Sent to ${authorName} ✓`);
  }

  function handleWheel(e: WheelEvent<HTMLDivElement>) {
    if (controlsOpen || replyOpen || visibleMoments.length <= 1) return;
    const now = Date.now();
    if (now - wheelCooldownRef.current < 180) return;
    if (Math.abs(e.deltaY) < 8) return;
    wheelCooldownRef.current = now;
    if (e.deltaY > 0) setIndex((i) => Math.min(visibleMoments.length - 1, i + 1));
    else setIndex((i) => Math.max(0, i - 1));
  }

  // Smooth bounded full-surface drag (mirrors WidgetView.tsx's 4px threshold drag!)
  const canDragWidget = editMode || !widgetLocked;

  useEffect(() => {
    if (!canDragWidget) {
      dragStartRef.current = null;
      return;
    }
    const onMouseMove = (e: MouseEvent) => {
      const start = dragStartRef.current;
      if (!start) return;
      if ((e.buttons & 1) === 0) {
        dragStartRef.current = null;
        return;
      }
      const dx = e.clientX - start.mouseX;
      const dy = e.clientY - start.mouseY;
      if (dx * dx + dy * dy >= 16 || start.ox !== 0 || start.oy !== 0) {
        const clampedX = Math.max(-28, Math.min(28, start.ox + dx));
        const clampedY = Math.max(-20, Math.min(20, start.oy + dy));
        setDragOffset({ x: clampedX, y: clampedY });
      }
    };
    const clearDrag = () => {
      dragStartRef.current = null;
    };
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', clearDrag);
    window.addEventListener('blur', clearDrag);
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', clearDrag);
      window.removeEventListener('blur', clearDrag);
    };
  }, [canDragWidget]);

  function handleWidgetMouseDown(e: ReactMouseEvent<HTMLDivElement>) {
    if (!canDragWidget || e.button !== 0 || e.detail >= 2 || controlsOpen || replyOpen) {
      dragStartRef.current = null;
      return;
    }
    const target = e.target as HTMLElement | null;
    if (target?.closest("button, input, textarea, select, a, dialog, [data-no-drag='true']")) {
      dragStartRef.current = null;
      return;
    }
    dragStartRef.current = { mouseX: e.clientX, mouseY: e.clientY, ox: dragOffset.x, oy: dragOffset.y };
  }

  function handleCornerSnap(corner: 'top-left' | 'top-right' | 'center' | 'bottom-left' | 'bottom-right') {
    const offsets = {
      'top-left': { x: -16, y: -12 },
      'top-right': { x: 16, y: -12 },
      center: { x: 0, y: 0 },
      'bottom-left': { x: -16, y: 12 },
      'bottom-right': { x: 16, y: 12 },
    };
    setDragOffset(offsets[corner]);
    showWidgetToast(lang === 'vi' ? 'Đã neo vị trí Widget ✓' : 'Snapped corner ✓');
  }

  const isInteracting = hovered || replyOpen || controlsOpen || editMode;
  const idleOpacityClass = isInteracting
    ? 'opacity-100'
    : widgetIdleOpacity === 70
      ? 'opacity-70'
      : widgetIdleOpacity === 85
        ? 'opacity-85'
        : 'opacity-100';
  const zenRevealClass =
    widgetZenMode && !isInteracting
      ? 'opacity-0 pointer-events-none'
      : 'opacity-100 pointer-events-auto';

  const visibleReactions = sizeTokens.isLarge
    ? WIDGET_LARGE_REACTIONS
    : DEFAULT_QUICK_REACTIONS.slice(0, sizeTokens.reactionLimit);
  const storyCount = Math.min(visibleMoments.length, MAX_STORY_SEGMENTS);
  const activeStorySegment =
    visibleMoments.length <= MAX_STORY_SEGMENTS
      ? index
      : Math.min(
          MAX_STORY_SEGMENTS - 1,
          Math.floor((index / Math.max(1, visibleMoments.length - 1)) * (MAX_STORY_SEGMENTS - 1))
        );

  const isPolaroid = widgetTheme === 'polaroid';
  const isAmbient = widgetTheme === 'ambient';
  const isNoel = appTheme === 'noel';
  const noelCountdown = isNoel ? getNoelCountdownLabel() : null;

  return (
    <div className="flex flex-col items-center justify-center py-2">
      {/* Real Keepframe Widget 2.0 — Zero fake window chrome, zero external toolbar */}
      <div
        data-kf-theme={isNoel ? 'noel' : undefined}
        onWheel={handleWheel}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: `min(100%, ${sizeTokens.widthPx}px)`,
          height: `${sizeTokens.heightPx}px`,
          transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)`,
        }}
        className="kf-widget-scope relative select-none transition-[width,height] duration-300 ease-out"
      >
        <div
          className={`relative h-full w-full transition-opacity duration-300 ${idleOpacityClass}`}
          style={{
            filter: 'drop-shadow(0 28px 46px rgba(42, 26, 10, 0.28))',
          }}
        >
          {/* Stitch-inspired organic snow ridge on top edge in Noel mode */}
          {isNoel ? (
            <NoelCardSnowDrift
              insetClass={
                sizeTokens.isSmall ? 'inset-x-6 w-[calc(100%-48px)]' : 'inset-x-8 w-[calc(100%-64px)]'
              }
              maxHeight={5.2}
              opacity={0.95}
            />
          ) : null}

          <div
            onMouseDown={handleWidgetMouseDown}
            onDragStart={(e) => e.preventDefault()}
            className={`group relative flex h-full w-full flex-col overflow-hidden ${sizeTokens.outerRadiusClass} border ${
              editMode
                ? 'border-[var(--accent-amber)] bg-[#0c0c10] ring-2 ring-[var(--accent-amber)]/75 shadow-[0_0_24px_rgba(255,184,0,0.28)]'
                : isNoel
                  ? 'border-[rgba(224,240,255,0.3)] bg-[#0c1412] shadow-[inset_0_1px_0_rgba(246,251,255,0.36),0_0_22px_rgba(184,218,250,0.12)]'
                  : 'border-white/20 bg-[#0c0c10] shadow-[inset_0_1px_0_rgba(255,255,255,0.24)]'
            } ${canDragWidget && !controlsOpen && !replyOpen ? 'cursor-grab active:cursor-grabbing' : ''}`}
          >
            {/* Ambient Glow Theme Backdrop */}
            {isAmbient && safeImageUrl ? (
              <img
                src={safeImageUrl}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-125 object-cover opacity-50 blur-2xl saturate-150"
              />
            ) : null}

            {/* Outer Frame Layout: Full-Bleed (Obsidian), Inset Glow (Ambient), or Film Mount (Polaroid) */}
            <div
              className={`relative flex h-full w-full flex-1 flex-col overflow-hidden ${
                isPolaroid
                  ? isNoel
                    ? 'bg-[#121e1b] p-2.5 pb-2'
                    : 'bg-[#141418] p-2.5 pb-2'
                  : isAmbient
                    ? isNoel
                      ? 'bg-[#0a1412]/42 p-2.5'
                      : 'bg-black/35 p-2.5'
                    : isNoel
                      ? 'bg-[#0b1311]'
                      : 'bg-[#0a0a0e]'
              }`}
            >
              {isNoel && isPolaroid ? <NoelCornerFrost /> : null}

              {/* Media Stage */}
              <div
                className={`relative flex-1 overflow-hidden ${
                  isNoel ? 'bg-[#0b1311]' : 'bg-[#0a0a0e]'
                } ${
                  isPolaroid
                    ? `${sizeTokens.innerInsetRadiusClass} border ${
                        isNoel ? 'border-[rgba(224,240,255,0.18)]' : 'border-white/10'
                      } shadow-inner`
                    : isAmbient
                      ? `${sizeTokens.innerInsetRadiusClass} ring-1 ${
                          isNoel ? 'ring-[rgba(224,240,255,0.28)]' : 'ring-white/20'
                        } shadow-[0_14px_34px_rgba(0,0,0,0.65)]`
                      : 'h-full w-full'
                }`}
              >
                {isNoel ? (
                  <>
                    <NoelWidgetLights />
                    <NoelWidgetFrostCorners />
                  </>
                ) : null}

                {active ? (
                  <>
                    <img
                      key={active.momentUid}
                      src={safeImageUrl}
                      alt={active.caption || 'Keepframe Widget'}
                      draggable={false}
                      className="h-full w-full object-cover transition-opacity duration-200"
                    />

                    {/* Subtle Top & Bottom Protective Vignettes (lighter on Polaroid) */}
                    <div
                      aria-hidden="true"
                      className={`pointer-events-none absolute inset-x-0 top-0 ${
                        isPolaroid ? 'h-14' : 'h-20'
                      } bg-gradient-to-b from-black/72 via-black/22 to-transparent`}
                    />
                    {!isPolaroid ? (
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/82 via-black/30 to-transparent"
                      />
                    ) : null}
                  </>
                ) : (
                  <div className="flex h-full flex-col items-center justify-center gap-2 text-xs text-[var(--text-muted)]">
                    <KeepframeLogo className="h-9 w-9 kf-aperture-pulse" />
                    <span>Chưa có khoảnh khắc</span>
                  </div>
                )}

                {/* Story Progress Segments */}
                {storyCount > 1 ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-4 top-1.5 z-20 flex gap-1"
                  >
                    {STORY_SEG_KEYS.slice(0, storyCount).map((segKey, segIdx) => (
                      <span
                        key={segKey}
                        className={`h-[2px] flex-1 rounded-full transition-colors duration-200 ${
                          segIdx === activeStorySegment
                            ? isNoel
                              ? 'bg-[var(--accent-amber)] shadow-[0_0_6px_rgba(245,185,66,0.65)]'
                              : 'bg-[var(--accent-amber)]'
                            : segIdx < activeStorySegment
                              ? isNoel
                                ? 'bg-[#e8f3ff]/72'
                                : 'bg-white/60'
                              : 'bg-white/22'
                        }`}
                      />
                    ))}
                  </div>
                ) : null}

                {/* Top Floating Bar: Author Pill (Obsidian/Ambient) + Compact Zen Controls */}
                <div className="absolute inset-x-2.5 top-3 z-20 flex items-center justify-between gap-1.5">
                  {!isPolaroid ? (
                    <button
                      type="button"
                      onClick={() => setControlsOpen(true)}
                      title={
                        pinnedFriendUid
                          ? 'Đang ghim VIP — nhấn để đổi tùy chỉnh Widget'
                          : 'Nhấn để mở tùy chỉnh Widget & Ghim VIP'
                      }
                      className={`flex min-w-0 cursor-pointer items-center gap-2 rounded-full border py-1 pl-1 pr-2.5 text-left shadow-md transition ${
                        pinnedFriendUid
                          ? isNoel
                            ? 'border-[var(--border-amber)] bg-[#0c1714]/86'
                            : 'border-[var(--border-amber)] bg-black/78'
                          : isNoel
                            ? 'border-[rgba(224,240,255,0.24)] bg-[#0c1714]/82 hover:border-[rgba(224,240,255,0.4)]'
                            : 'border-white/15 bg-black/74 hover:border-white/30'
                      }`}
                    >
                      <div className="relative shrink-0">
                        <SmartAvatar
                          src={authorAvatar}
                          alt={authorName}
                          fallbackText={authorName.slice(0, 1).toUpperCase()}
                          wrapperClassName={`${sizeTokens.avatarSizeClass} ${
                            pinnedFriendUid ? 'ring-2 ring-[var(--accent-amber)]' : 'ring-2 ring-white/80'
                          }`}
                          fallbackStyle={{ backgroundColor: active?.authorColor ?? '#ffb800' }}
                        />
                        {pinnedFriendUid ? (
                          <span
                            aria-label="Đã ghim VIP"
                            className="absolute -bottom-0.5 -right-0.5 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-[var(--accent-amber)] text-[var(--accent-ink)] shadow"
                          >
                            <Pin className="h-2 w-2" />
                          </span>
                        ) : null}
                        {isNoel ? (
                          <NoelSantaHat className="absolute right-0 -top-[7px] h-[16px] w-[20px] rotate-[12deg]" />
                        ) : null}
                      </div>

                      <div className="min-w-0 leading-tight">
                        <div className="truncate text-xs font-bold text-white">{authorName}</div>
                        {active ? (
                          <div className="flex items-center gap-1 text-[10px] font-medium text-white/80 tabular-nums">
                            <span>{active.createdAtLabel[lang]}</span>
                            {visibleMoments.length > 1 ? (
                              <span>
                                · {index + 1}/{visibleMoments.length}
                              </span>
                            ) : null}
                            {widgetSlideshowSec > 0 ? (
                              <Play className="h-2.5 w-2.5 fill-current text-[var(--accent-amber)]" />
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </button>
                  ) : (
                    <div className="flex items-center gap-1 rounded-full border border-white/15 bg-black/74 px-2 py-0.5 text-[10px] font-medium text-white/85 tabular-nums">
                      {pinnedFriendUid ? <Pin className="h-2.5 w-2.5 text-[var(--accent-amber)]" /> : null}
                      <span>
                        {visibleMoments.length > 1
                          ? `${index + 1}/${visibleMoments.length}`
                          : active?.createdAtLabel[lang]}
                      </span>
                    </div>
                  )}

                  {/* Compact Top Action Pill */}
                  <div
                    className={`flex shrink-0 items-center gap-0.5 rounded-full border p-1 transition-opacity duration-200 ${
                      isNoel
                        ? 'border-[rgba(224,240,255,0.24)] bg-[#0c1714]/84'
                        : 'border-white/15 bg-black/74'
                    } ${zenRevealClass}`}
                  >
                    <a
                      href={localizePath('/download/keepframe', lang)}
                      aria-label="Tải Keepframe để đăng ảnh"
                      title={lang === 'vi' ? 'Tải Keepframe để đăng ảnh' : 'Download Keepframe to post'}
                      className="rounded-full p-1 text-white/90 transition hover:bg-white/15 hover:text-white"
                    >
                      <Camera className="h-3.5 w-3.5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => setControlsOpen(true)}
                      aria-label="Tùy chỉnh Widget 2.0"
                      title={
                        lang === 'vi'
                          ? 'Tùy chỉnh Widget (Kích thước, Khung, VIP, Noel, Slideshow)'
                          : 'Widget 2.0 Settings'
                      }
                      className="cursor-pointer rounded-full p-1 text-white/90 transition hover:bg-[var(--accent-amber)] hover:text-[var(--accent-ink)]"
                    >
                      <SlidersHorizontal className="h-3.5 w-3.5" />
                    </button>
                    <a
                      href={localizePath('/download/keepframe', lang)}
                      aria-label="Mở trang tải Keepframe"
                      title={lang === 'vi' ? 'Tải ứng dụng Keepframe' : 'Get Keepframe Desktop'}
                      className="rounded-full p-1 text-white/90 transition hover:bg-white/15 hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                {/* Caption Overlay Pill (Obsidian & Ambient modes — ZERO overlap with bottom bar!) */}
                {active && !isPolaroid && !replyOpen ? (
                  <div
                    className={`pointer-events-none absolute inset-x-3 ${
                      isInteracting || !widgetZenMode ? 'bottom-[54px]' : 'bottom-3.5'
                    } z-10 flex justify-center transition-[bottom] duration-200`}
                  >
                    <OverlayPill
                      overlays={active.overlays}
                      caption={active.caption}
                      compact={sizeTokens.compactOverlay}
                    />
                  </div>
                ) : null}

                {/* Bottom Interactive Bar: Morphs smoothly between Quick Reactions and Inline Quick Reply */}
                {active ? (
                  <div
                    className={`absolute inset-x-2.5 bottom-2.5 z-20 transition-opacity duration-200 ${
                      replyOpen ? 'opacity-100 pointer-events-auto' : zenRevealClass
                    }`}
                  >
                    {replyOpen ? (
                      <form
                        onSubmit={handleSendInlineReply}
                        className={`locket-modal-in flex items-center gap-1.5 rounded-full border py-1 pl-3 pr-1 shadow-xl transition focus-within:border-[var(--border-amber)] focus-within:shadow-[0_0_0_1px_rgba(245,185,66,0.34)] ${
                          isNoel
                            ? 'border-[rgba(224,240,255,0.28)] bg-[#0c1714]/92'
                            : 'border-white/25 bg-black/88'
                        }`}
                      >
                        <input
                          ref={replyInputRef}
                          type="text"
                          value={replyText}
                          onChange={(e) => setReplyText(e.target.value)}
                          placeholder={
                            lang === 'vi'
                              ? `Nhắn nhanh cho ${authorName}...`
                              : `Reply to ${authorName}...`
                          }
                          className="min-w-0 flex-1 border-0 bg-transparent text-xs text-white placeholder:text-white/55 outline-none focus:outline-none focus-visible:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setReplyOpen(false)}
                          aria-label="Hủy trả lời nhanh"
                          className="flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-white/70 transition hover:bg-white/10 hover:text-white"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="submit"
                          disabled={!replyText.trim()}
                          aria-label="Gửi tin nhắn nhanh"
                          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[var(--accent-amber)] text-[var(--accent-ink)] transition hover:bg-[var(--accent-amber-hover)] disabled:opacity-40"
                        >
                          <Send className="h-3.5 w-3.5" />
                        </button>
                      </form>
                    ) : (
                      <div
                        className={`flex items-center justify-between gap-1 rounded-full border px-1.5 py-1 shadow-lg ${
                          isNoel
                            ? 'border-[rgba(224,240,255,0.24)] bg-[#0c1714]/84'
                            : 'border-white/15 bg-black/76'
                        }`}
                      >
                        <button
                          type="button"
                          aria-label="Ảnh mới hơn"
                          disabled={index <= 0}
                          onClick={() => setIndex((i) => Math.max(0, i - 1))}
                          className="cursor-pointer rounded-full p-1 text-white/90 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25"
                        >
                          <ChevronLeft className="h-3.5 w-3.5" />
                        </button>

                        <div className="flex items-center gap-1.5">
                          {visibleReactions.map((emoji) => (
                            <button
                              key={emoji}
                              type="button"
                              onClick={() => handleQuickReact(emoji)}
                              aria-label={`Thả cảm xúc ${emoji}`}
                              className={`cursor-pointer ${
                                sizeTokens.isSmall ? 'text-sm' : 'text-base'
                              } leading-none transition hover:scale-125 active:scale-95`}
                            >
                              {emoji}
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() => setReplyOpen(true)}
                            aria-label="Trả lời nhanh vào tin nhắn"
                            title="Trả lời nhanh (Phím R)"
                            className="ml-0.5 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/12 text-white transition hover:border-[var(--border-amber)] hover:bg-[var(--accent-amber)] hover:text-[var(--accent-ink)]"
                          >
                            <MessageCircle className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          aria-label="Ảnh cũ hơn"
                          disabled={index >= visibleMoments.length - 1}
                          onClick={() => setIndex((i) => Math.min(visibleMoments.length - 1, i + 1))}
                          className="cursor-pointer rounded-full p-1 text-white/90 transition hover:bg-white/15 disabled:cursor-not-allowed disabled:opacity-25"
                        >
                          <ChevronRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    )}
                  </div>
                ) : null}

                {/* Animated Emoji Reaction Burst */}
                {reactFeedback ? (
                  <div className="locket-emoji-pop pointer-events-none absolute inset-0 z-30 flex items-center justify-center text-6xl drop-shadow-[0_12px_28px_rgba(0,0,0,0.75)]">
                    {reactFeedback}
                  </div>
                ) : null}

                {/* Reposition / Edit Mode Floating Pill */}
                {editMode && !controlsOpen ? (
                  <div className="locket-modal-in absolute inset-x-3 top-14 z-30 flex justify-center">
                    <div className="flex items-center gap-2 rounded-full border border-[var(--border-amber)] bg-black/88 py-1 pl-3 pr-1.5 text-[11px] font-semibold text-white shadow-xl backdrop-blur-md">
                      <Move className="h-3 w-3 shrink-0 text-[var(--accent-amber)]" />
                      <span className="truncate">
                        {lang === 'vi' ? 'Kéo ảnh để di chuyển' : 'Drag to move'}
                      </span>
                      <button
                        type="button"
                        data-no-drag="true"
                        onClick={() => {
                          setEditMode(false);
                          setDragOffset({ x: 0, y: 0 });
                        }}
                        className="cursor-pointer rounded-full bg-[var(--accent-amber)] px-2.5 py-0.5 text-[10px] font-bold text-[var(--accent-ink)] transition hover:bg-[var(--accent-amber-hover)]"
                      >
                        {lang === 'vi' ? 'Xong' : 'Done'}
                      </button>
                    </div>
                  </div>
                ) : null}

                {/* Compact Confirmation Toast */}
                {toastMsg ? (
                  <div className="locket-modal-in pointer-events-none absolute inset-x-4 top-14 z-30 flex justify-center">
                    <span className="rounded-full border border-[var(--border-amber)] bg-black/88 px-3 py-1 text-[11px] font-semibold text-[var(--accent-amber)] shadow-lg">
                      {toastMsg}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Polaroid Film Dedicated Clean Footer (Zero overlap over photo!) */}
              {isPolaroid ? (
                <div className="relative z-10 mt-2 flex shrink-0 items-center justify-between gap-2 px-1">
                  <button
                    type="button"
                    onClick={() => setControlsOpen(true)}
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-2 text-left"
                  >
                    <div className="relative shrink-0">
                      <SmartAvatar
                        src={authorAvatar}
                        alt={authorName}
                        fallbackText={authorName.slice(0, 1).toUpperCase()}
                        wrapperClassName={`h-6 w-6 ${
                          pinnedFriendUid
                            ? 'ring-2 ring-[var(--accent-amber)]'
                            : isNoel
                              ? 'ring-1 ring-[rgba(224,240,255,0.4)]'
                              : 'ring-1 ring-white/25'
                        }`}
                        fallbackStyle={{ backgroundColor: active?.authorColor ?? '#ffb800' }}
                      />
                      {isNoel ? (
                        <NoelSantaHat className="absolute right-0 -top-[5.5px] h-[13px] w-[16px] rotate-[12deg]" />
                      ) : null}
                    </div>
                    <div className="min-w-0 flex-1 leading-tight">
                      <div className="truncate text-[11px] font-bold text-[var(--text-primary)]">
                        {authorName}
                      </div>
                      <div className="truncate text-[10px] text-[var(--text-secondary)]">
                        {polaroidCaption || active?.createdAtLabel[lang]}
                      </div>
                    </div>
                  </button>
                  <span className="inline-flex shrink-0 items-center gap-1 font-mono-code text-[10px] text-[var(--text-muted)] tabular-nums">
                    {isNoel ? <NoelSnowflakeMark className="h-2.5 w-2.5 text-[#cfe4fc]/70" /> : null}
                    <span>{active?.createdAtLabel[lang]}</span>
                  </span>
                </div>
              ) : null}
            </div>

            {/* In-Frame Frosted Control Center (Authentic WidgetView.tsx <dialog>) */}
            {controlsOpen ? (
              <dialog
                open
                aria-label="Tùy chỉnh Widget 2.0"
                className={`locket-modal-in absolute inset-2 z-40 m-0 flex h-[calc(100%-16px)] max-h-none w-[calc(100%-16px)] max-w-none flex-col overflow-hidden rounded-[22px] border p-0 text-inherit backdrop-blur-xl shadow-2xl ${
                  isNoel
                    ? 'border-[rgba(224,240,255,0.24)] bg-[#0f1a17]/95'
                    : 'border-white/18 bg-[#101016]/94'
                }`}
              >
                {isNoel ? <NoelCornerFrost /> : null}
                <div className="relative z-10 flex shrink-0 items-center justify-between border-b border-white/10 px-3 py-2">
                  <div className="flex min-w-0 items-center gap-1.5">
                    <span className="font-display text-xs font-bold text-[var(--accent-amber)]">
                      Widget 2.0
                    </span>
                    {noelCountdown ? (
                      <span className="inline-flex items-center gap-1 truncate rounded-full border border-[rgba(224,240,255,0.2)] bg-[rgba(224,240,255,0.08)] px-1.5 py-0.5 text-[9px] font-medium text-[#e4f0ff]">
                        <NoelSnowflakeMark className="h-2.5 w-2.5 shrink-0 text-[#d8ebff]" />
                        <span className="truncate">{noelCountdown}</span>
                      </span>
                    ) : null}
                  </div>
                  <button
                    type="button"
                    onClick={() => setControlsOpen(false)}
                    aria-label="Đóng tùy chỉnh Widget"
                    className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white/80 transition hover:bg-white/20 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                <div className="kf-no-scrollbar min-h-0 flex-1 space-y-3 overflow-y-auto p-3 text-[11px]">
                  {/* VIP Friend Pin */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <span>Ghim người thân (VIP · {friends.length})</span>
                      {pinnedFriendUid ? (
                        <button
                          type="button"
                          onClick={() => setPinnedFriendUid(null)}
                          className="cursor-pointer text-[var(--accent-amber)] normal-case hover:underline"
                        >
                          Bỏ ghim
                        </button>
                      ) : null}
                    </div>
                    <div className="flex flex-wrap gap-1">
                      <button
                        type="button"
                        onClick={() => {
                          setPinnedFriendUid(null);
                          setIndex(0);
                        }}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-semibold transition ${
                          !pinnedFriendUid
                            ? 'border-[var(--border-amber)] bg-[var(--accent-amber)] text-[var(--accent-ink)]'
                            : 'border-white/12 bg-white/5 text-white/80 hover:border-white/25'
                        }`}
                      >
                        {!pinnedFriendUid ? <Check className="h-2.5 w-2.5" /> : null}
                        <span>Tất cả</span>
                      </button>
                      {filteredVipFriends.map((f) => {
                        const isPinned = pinnedFriendUid === f.uid;
                        return (
                          <button
                            key={f.uid}
                            type="button"
                            onClick={() => {
                              setPinnedFriendUid(isPinned ? null : f.uid);
                              setIndex(0);
                            }}
                            className={`inline-flex max-w-[130px] cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-medium transition ${
                              isPinned
                                ? 'border-[var(--border-amber)] bg-[var(--accent-amber)] font-bold text-[var(--accent-ink)]'
                                : 'border-white/12 bg-white/5 text-white/80 hover:border-white/25'
                            }`}
                          >
                            {isPinned ? <Pin className="h-2.5 w-2.5 shrink-0" /> : null}
                            <span className="truncate">{f.displayName}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Widget Size (S / M / L) */}
                  <div className="space-y-1">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Kích thước
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          { id: 'sm', label: 'Nhỏ (S)' },
                          { id: 'md', label: 'Vừa (M)' },
                          { id: 'lg', label: 'Lớn (L)' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setWidgetSize(opt.id)}
                          className={`cursor-pointer rounded-lg border py-1 text-center text-[10px] font-semibold transition ${
                            widgetSize === opt.id
                              ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                              : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Frame Theme */}
                  <div className="space-y-1">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Phong cách khung
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          { id: 'obsidian', label: 'Obsidian' },
                          { id: 'polaroid', label: 'Polaroid' },
                          { id: 'ambient', label: 'Ambient' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setWidgetTheme(opt.id)}
                          className={`cursor-pointer rounded-lg border py-1 text-center text-[10px] font-semibold transition ${
                            widgetTheme === opt.id
                              ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                              : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Seasonal Theme Toggle */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <Sparkles className="h-2.5 w-2.5" />
                      <span>Chủ đề</span>
                    </div>
                    <div className="grid grid-cols-2 gap-1">
                      {(
                        [
                          { id: 'obsidian', label: 'Mặc định' },
                          { id: 'noel', label: 'Noel ấm áp ❄️' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setAppTheme(opt.id)}
                          className={`cursor-pointer rounded-lg border py-1 text-center text-[10px] font-semibold transition ${
                            appTheme === opt.id
                              ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                              : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Slideshow & Idle Opacity */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Slideshow
                      </div>
                      <div className="grid grid-cols-4 gap-0.5">
                        {[0, 8, 15, 30].map((sec) => (
                          <button
                            key={sec}
                            type="button"
                            onClick={() => setWidgetSlideshowSec(sec)}
                            className={`cursor-pointer rounded-md border py-1 text-center font-mono-code text-[10px] transition ${
                              widgetSlideshowSec === sec
                                ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] font-bold text-[var(--accent-amber)]'
                                : 'border-white/10 bg-white/5 text-white/70'
                            }`}
                          >
                            {sec === 0 ? 'Tắt' : `${sec}s`}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                        Độ rõ nghỉ
                      </div>
                      <div className="grid grid-cols-3 gap-0.5">
                        {([100, 85, 70] as const).map((op) => (
                          <button
                            key={op}
                            type="button"
                            onClick={() => setWidgetIdleOpacity(op)}
                            className={`cursor-pointer rounded-md border py-1 text-center font-mono-code text-[10px] transition ${
                              widgetIdleOpacity === op
                                ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] font-bold text-[var(--accent-amber)]'
                                : 'border-white/10 bg-white/5 text-white/70'
                            }`}
                          >
                            {op}%
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Pin Layer Mode */}
                  <div className="space-y-1">
                    <div className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      <Layers className="h-2.5 w-2.5" />
                      <span>Tầng ghim macOS</span>
                    </div>
                    <div className="grid grid-cols-3 gap-1">
                      {(
                        [
                          { id: 'wallpaper', label: 'Dưới icon' },
                          { id: 'desktop', label: 'Dưới app' },
                          { id: 'floating', label: 'Nổi' },
                        ] as const
                      ).map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setWidgetMode(opt.id)}
                          className={`cursor-pointer rounded-lg border py-1 text-center text-[10px] font-semibold transition ${
                            widgetMode === opt.id
                              ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                              : 'border-white/10 bg-white/5 text-white/75 hover:border-white/25'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Quick Corner Anchor Picker */}
                  <div className="space-y-1">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                      Vị trí nhanh
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      {(
                        [
                          { id: 'top-left', label: 'Góc trên trái', Icon: ArrowUpLeft },
                          { id: 'top-right', label: 'Góc trên phải', Icon: ArrowUpRight },
                          { id: 'center', label: 'Giữa màn hình', Icon: Crosshair },
                          { id: 'bottom-left', label: 'Góc dưới trái', Icon: ArrowDownLeft },
                          { id: 'bottom-right', label: 'Góc dưới phải', Icon: ArrowDownRight },
                        ] as const
                      ).map(({ id, label, Icon }) => (
                        <button
                          key={id}
                          type="button"
                          aria-label={label}
                          title={label}
                          onClick={() => handleCornerSnap(id)}
                          className="flex cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-white/5 py-1.5 text-white/80 transition hover:border-[var(--border-amber)] hover:bg-[var(--accent-amber-soft)] hover:text-[var(--accent-amber)]"
                        >
                          <Icon className="h-3.5 w-3.5" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Zen Toggle */}
                  <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5">
                    <span className="font-medium text-white/90">Chế độ Zen (tự ẩn nút)</span>
                    <input
                      type="checkbox"
                      aria-label="Bật tắt chế độ Zen"
                      checked={widgetZenMode}
                      onChange={(e) => setWidgetZenMode(e.target.checked)}
                      className="h-3.5 w-3.5 cursor-pointer accent-[var(--accent-amber)]"
                    />
                  </div>

                  {/* Window Actions */}
                  <div className="grid grid-cols-2 gap-1.5 pt-0.5">
                    <button
                      type="button"
                      onClick={() => {
                        setControlsOpen(false);
                        setEditMode((v) => !v);
                      }}
                      className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border px-2 py-1.5 font-semibold transition ${
                        editMode
                          ? 'border-[var(--border-amber)] bg-[var(--accent-amber)] text-[var(--accent-ink)]'
                          : 'border-white/12 bg-white/6 text-white/90 hover:border-[var(--border-amber)]'
                      }`}
                    >
                      <Move className="h-3 w-3" />
                      <span>{editMode ? 'Xong vị trí' : 'Chỉnh vị trí'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setWidgetLocked((v) => !v)}
                      className={`inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border px-2 py-1.5 font-semibold transition ${
                        widgetLocked
                          ? 'border-[var(--border-amber)] bg-[var(--accent-amber-soft)] text-[var(--accent-amber)]'
                          : 'border-white/12 bg-white/6 text-white/90 hover:border-white/25'
                      }`}
                    >
                      {widgetLocked ? (
                        <>
                          <Lock className="h-3 w-3" />
                          <span>Đang khóa</span>
                        </>
                      ) : (
                        <>
                          <Unlock className="h-3 w-3" />
                          <span>Mở khóa</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSyncing(true);
                        setControlsOpen(false);
                        window.setTimeout(() => {
                          setSyncing(false);
                          showWidgetToast(lang === 'vi' ? 'Đã đồng bộ ảnh mới ✓' : 'Feed synced ✓');
                        }, 550);
                      }}
                      className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/6 px-2 py-1.5 font-semibold text-white/90 transition hover:border-[var(--border-amber)]"
                    >
                      <RefreshCw className={`h-3 w-3 ${syncing ? 'animate-spin' : ''}`} />
                      <span>Đồng bộ</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setControlsOpen(false)}
                      className="inline-flex cursor-pointer items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/6 px-2 py-1.5 font-semibold text-white/90 hover:border-white/25"
                    >
                      <span>Xong</span>
                    </button>
                  </div>
                </div>
              </dialog>
            ) : null}
          </div>
        </div>
      </div>

      {/* Subtle whisper caption beneath the real widget */}
      <p className="mt-4 text-center text-xs text-muted">
        {lang === 'vi' ? (
          <>
            Bấm biểu tượng <SlidersHorizontal className="mx-0.5 -mt-0.5 inline h-3 w-3 text-ink-secondary" /> trên góc ảnh để đổi khung, cỡ S/M/L hoặc chủ đề Noel.
          </>
        ) : (
          <>
            Tap <SlidersHorizontal className="mx-0.5 -mt-0.5 inline h-3 w-3 text-ink-secondary" /> in the corner to switch frames, S/M/L size, or Noel theme.
          </>
        )}
      </p>
    </div>
  );
}
