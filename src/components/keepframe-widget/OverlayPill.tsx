import {
  Clock,
  Cloud,
  CloudRain,
  Flame,
  Heart,
  MapPin,
  Moon,
  Music2,
  Sparkles,
  Star,
  Sun,
  Thermometer,
  Wind,
  Zap,
} from 'lucide-react';
import type { ReactNode } from 'react';

export interface WidgetOverlay {
  overlayId?: string;
  overlayType?: string;
  text?: string;
  altText?: string;
  raw?: {
    data?: {
      type?: string;
      text?: string;
      text_color?: string;
      colors?: string[];
      icon?: { type?: string; data?: string };
      background?: { colors?: string[] };
      payload?: {
        song_title?: string;
        artist?: string;
        rating?: number;
        colors?: string[];
        palette?: string[];
      };
    };
  };
}

const SF_SYMBOL_RE = /^[a-z0-9_]+(?:\.[a-z0-9_]+)+$/i;
const REVIEW_STAR_KEYS = ['star-1', 'star-2', 'star-3', 'star-4', 'star-5'] as const;
const SWATCH_KEYS = ['sw-0', 'sw-1', 'sw-2', 'sw-3', 'sw-4', 'sw-5'] as const;

export function sanitizeCaptionText(raw: string | null | undefined): string {
  if (!raw) return '';
  const cleaned = raw.replace(/#[0-9a-fA-F]{6}\b/g, '').trim();
  return cleaned;
}

export function parseReviewOverlay(
  overlay?: WidgetOverlay,
  caption?: string
): { rating: number; comment: string } | null {
  const data = overlay?.raw?.data;
  const rating = data?.payload?.rating;
  if (typeof rating === 'number' && rating >= 1 && rating <= 5) {
    const comment = sanitizeCaptionText(data?.text || overlay?.text || caption);
    return { rating: Math.round(rating), comment };
  }
  return null;
}

function resolveSfSymbolIcon(symbolRaw: string, compact: boolean): ReactNode {
  const s = symbolRaw.toLowerCase();
  const cls = compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0';
  if (s.includes('clock') || s.includes('timer')) return <Clock className={cls} aria-hidden="true" />;
  if (s.includes('location') || s.includes('mappin') || s.includes('map'))
    return <MapPin className={cls} aria-hidden="true" />;
  if (s.includes('rain')) return <CloudRain className={cls} aria-hidden="true" />;
  if (s.includes('cloud')) return <Cloud className={cls} aria-hidden="true" />;
  if (s.includes('sun')) return <Sun className={cls} aria-hidden="true" />;
  if (s.includes('moon')) return <Moon className={cls} aria-hidden="true" />;
  if (s.includes('music')) return <Music2 className={cls} aria-hidden="true" />;
  if (s.includes('flame')) return <Flame className={cls} aria-hidden="true" />;
  if (s.includes('star')) return <Star className={cls} aria-hidden="true" />;
  if (s.includes('heart')) return <Heart className={cls} aria-hidden="true" />;
  if (s.includes('sparkle')) return <Sparkles className={cls} aria-hidden="true" />;
  if (s.includes('bolt')) return <Zap className={cls} aria-hidden="true" />;
  if (s.includes('thermometer')) return <Thermometer className={cls} aria-hidden="true" />;
  if (s.includes('wind')) return <Wind className={cls} aria-hidden="true" />;
  return null;
}

export function OverlayPill({
  overlays,
  caption,
  compact = false,
}: {
  overlays?: WidgetOverlay[];
  caption?: string;
  compact?: boolean;
}) {
  const first = overlays?.find((ov) => ov.overlayType === 'caption') ?? overlays?.[0];
  const rawData = first?.raw?.data ?? {};
  const colors = rawData.background?.colors ?? [];
  const textColor = rawData.text_color ?? '#FAF9F6';

  const background =
    colors.length >= 2
      ? `linear-gradient(135deg, ${colors[0]}, ${colors[1]})`
      : colors.length === 1
        ? colors[0]
        : 'rgba(12, 12, 16, 0.84)';

  const parsedReview = parseReviewOverlay(first, caption);
  if (parsedReview) {
    return (
      <div
        className={`inline-flex max-w-[88%] items-center gap-1.5 rounded-full border border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.48)] ${
          compact ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm'
        } font-medium leading-snug`}
        style={{ background, color: textColor, textShadow: '0 1px 2px rgba(0, 0, 0, 0.35)' }}
      >
        <span className="inline-flex shrink-0 items-center gap-0.5 tracking-tight">
          {REVIEW_STAR_KEYS.map((key, idx) => (
            <span
              key={key}
              aria-hidden="true"
              className={idx < parsedReview.rating ? 'text-[var(--accent-amber)]' : 'text-white/30'}
            >
              ★
            </span>
          ))}
        </span>
        {parsedReview.comment ? <span className="truncate">{parsedReview.comment}</span> : null}
      </div>
    );
  }

  const isColorOverlay =
    first?.overlayId === 'caption:color_palette' || rawData.type === 'color_palette';
  if (isColorOverlay) {
    const swatches = rawData.payload?.colors ?? rawData.colors ?? [];
    const labelText = sanitizeCaptionText(rawData.text) || sanitizeCaptionText(first?.text);
    if (swatches.length < 2 && !labelText) return null;
    return (
      <div
        className={`inline-flex max-w-[88%] items-center gap-1.5 rounded-full border border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.48)] ${
          compact ? 'px-3 py-1 text-xs' : 'px-3.5 py-1.5 text-sm'
        } font-medium leading-snug`}
        style={{ background: 'rgba(12, 12, 16, 0.84)', color: textColor }}
      >
        {swatches.length >= 2 ? (
          <span className="inline-flex shrink-0 items-center gap-1">
            {swatches.slice(0, 6).map((hex, i) => (
              <span
                key={SWATCH_KEYS[i] ?? hex}
                aria-hidden="true"
                className={`${compact ? 'h-3 w-3' : 'h-3.5 w-3.5'} rounded-full ring-1 ring-white/40`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </span>
        ) : null}
        {labelText ? <span className="truncate">{labelText}</span> : null}
      </div>
    );
  }

  const musicText =
    first?.overlayId === 'caption:music' && rawData.payload?.song_title
      ? rawData.payload.artist
        ? `${rawData.payload.song_title} — ${rawData.payload.artist}`
        : rawData.payload.song_title
      : '';

  const displayText =
    sanitizeCaptionText(rawData.text) ||
    sanitizeCaptionText(first?.text) ||
    sanitizeCaptionText(musicText) ||
    sanitizeCaptionText(first?.altText) ||
    sanitizeCaptionText(caption);

  if (!displayText) return null;

  const iconData = rawData.icon?.data?.trim();
  const iconNode = iconData
    ? rawData.icon?.type === 'sf_symbol' || SF_SYMBOL_RE.test(iconData)
      ? resolveSfSymbolIcon(iconData, compact)
      : (
          <span className="shrink-0 leading-none" aria-hidden="true">
            {iconData}
          </span>
        )
    : first?.overlayId === 'caption:time'
      ? <Clock className={compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
      : first?.overlayId === 'caption:location'
        ? <MapPin className={compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
        : first?.overlayId === 'caption:music'
          ? <Music2 className={compact ? 'h-3 w-3 shrink-0' : 'h-3.5 w-3.5 shrink-0'} aria-hidden="true" />
          : null;

  return (
    <div
      className={`inline-flex max-w-[88%] items-center gap-1.5 rounded-full border border-white/20 shadow-[0_8px_24px_rgba(0,0,0,0.48)] ${
        compact ? 'px-3 py-1 text-xs' : 'px-4 py-1.5 text-sm'
      } font-medium leading-snug`}
      style={{ background, color: textColor, textShadow: '0 1px 2px rgba(0, 0, 0, 0.35)' }}
    >
      {iconNode}
      <span className="truncate">{displayText}</span>
    </div>
  );
}

