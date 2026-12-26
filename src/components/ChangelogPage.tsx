import React, { useState } from 'react';
import { Download, ExternalLink, Sparkles } from 'lucide-react';
import { KEEPFRAME_REPO_URL, type Lang } from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import { formatRelativeDate } from '@/lib/platform';
import { useKeepframeRelease } from '@/lib/useKeepframeRelease';

type TagFilter = 'all' | 'macos' | 'windows' | 'linux' | 'performance' | 'security';

export default function ChangelogPage({ lang }: { lang: Lang }) {
  const release = useKeepframeRelease();
  const [filter, setFilter] = useState<TagFilter>('all');

  const filtered = release.releases.filter((r) => {
    if (filter === 'all') return true;
    return r.tags.includes(filter);
  });

  const tagStyle = (tag: string) => {
    switch (tag) {
      case 'macos':
        return 'bg-elevated text-ink';
      case 'windows':
        return 'bg-sky-soft text-sky-700 dark:text-sky-300';
      case 'linux':
        return 'bg-peach text-orange-700 dark:text-orange-300';
      case 'performance':
        return 'bg-ok-soft text-ok';
      case 'security':
        return 'bg-lav-soft text-purple-700 dark:text-purple-300';
      default:
        return 'bg-amber-soft text-amber';
    }
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-amber">
            {lang === 'vi' ? 'Cập nhật mới nhất · Keepframe' : 'Release Notes · Keepframe'}
          </p>
          <h1 className="mt-2 text-3xl font-bold text-ink sm:text-5xl">
            {lang === 'vi' ? 'Có gì mới?' : 'What’s New'}
          </h1>
          <p className="mt-2 text-sm text-ink-secondary">
            {lang === 'vi'
              ? `Nhật ký các nâng cấp giúp Keepframe ngày càng nhẹ, đẹp và dễ dùng hơn (hiện tại: v${release.version}).`
              : `Every update making Keepframe lighter, smoother, and nicer to use (latest: v${release.version}).`}
          </p>
        </div>
        <a
          href={localizePath('/download/keepframe', lang)}
          className="btn-primary inline-flex h-11 shrink-0 items-center gap-2 rounded-full px-5 text-sm font-bold"
        >
          <Download className="h-4 w-4" />
          <span>{lang === 'vi' ? `Tải v${release.version}` : `Get v${release.version}`}</span>
        </a>
      </div>

      {/* Filter pills */}
      <div className="mt-8 flex flex-wrap gap-1.5">
        {(
          [
            { id: 'all', label: lang === 'vi' ? 'Tất cả' : 'All' },
            { id: 'macos', label: 'MacBook' },
            { id: 'windows', label: 'Windows' },
            { id: 'linux', label: 'Ubuntu' },
            { id: 'performance', label: lang === 'vi' ? 'Nhẹ & mượt' : 'Speed' },
            { id: 'security', label: lang === 'vi' ? 'An toàn' : 'Safety' },
          ] as Array<{ id: TagFilter; label: string }>
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setFilter(item.id)}
            className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
              filter === item.id
                ? 'bg-cta text-cta-ink shadow-sm'
                : 'border border-line bg-surface text-ink-secondary hover:border-line-strong hover:text-ink'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Soft Timeline */}
      <div className="relative mt-10 space-y-5 before:absolute before:top-3 before:bottom-3 before:left-[15px] before:w-[2px] before:rounded-full before:bg-line sm:before:left-[19px]">
        {filtered.map((rel, index) => (
          <article key={rel.tag} className="relative pl-10 sm:pl-14">
            <span
              className={`absolute top-6 left-[10px] h-3 w-3 rounded-full ring-4 ring-canvas sm:left-[14px] ${
                index === 0 && filter === 'all' ? 'bg-amber' : 'bg-line-strong'
              }`}
            />

            <div className="surface-card rounded-[28px] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display text-lg font-bold text-ink">{rel.tag}</span>
                  {index === 0 && filter === 'all' && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-soft px-2.5 py-0.5 text-[11px] font-bold text-amber">
                      <Sparkles className="h-3 w-3" />
                      {lang === 'vi' ? 'Mới nhất' : 'Latest'}
                    </span>
                  )}
                  <span className="text-xs text-muted">
                    {formatRelativeDate(rel.publishedAt, lang)}
                  </span>
                </div>

                <a
                  href={`${KEEPFRAME_REPO_URL}/releases/tag/${rel.tag}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-medium text-muted transition-colors hover:text-amber"
                >
                  <span>GitHub</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <h2 className="mt-2.5 text-lg font-bold text-ink sm:text-xl">{rel.title[lang]}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-ink-secondary">
                {rel.summary[lang]}
              </p>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {rel.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${tagStyle(tag)}`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ul className="mt-5 space-y-2 border-t border-line pt-4 text-sm text-ink-secondary">
                {rel.highlights[lang].map((bullet) => (
                  <li key={bullet} className="flex items-start gap-2.5 leading-relaxed">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
