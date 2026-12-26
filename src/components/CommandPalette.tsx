import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BookOpen,
  Check,
  Coffee,
  Copy,
  Download,
  ExternalLink,
  History,
  Home,
  Languages,
  Moon,
  Search,
  Sun,
} from 'lucide-react';
import { KEEPFRAME_INSTALLERS_V220, KEEPFRAME_REPO_URL, type Lang } from '@/data/keepframe';
import { localizePath, SITE_META, switchLangPath } from '@/data/ui';
import { formatBytes } from '@/lib/platform';
import { AppleIcon, GitHubIcon, LinuxIcon, WindowsIcon } from './PlatformIcons';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  currentPath: string;
  onToggleTheme: () => void;
  isDark: boolean;
}

interface CommandItem {
  id: string;
  group: string;
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  action: () => void;
  keywords: string;
}

export default function CommandPalette({
  open,
  onClose,
  lang,
  currentPath,
  onToggleTheme,
  isDark,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [open]);

  const navigateTo = (href: string, external = false) => {
    onClose();
    if (external) {
      window.open(href, '_blank', 'noopener,noreferrer');
    } else {
      const link = document.createElement('a');
      link.href = href;
      link.style.display = 'none';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  const copyText = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1500);
    } catch {
      // Ignore clipboard failure
    }
  };

  const items = useMemo<CommandItem[]>(() => {
    const gNav = lang === 'vi' ? 'Đi nhanh tới' : 'Go to';
    const gDownload = lang === 'vi' ? 'Tải Keepframe cho máy bạn' : 'Download Keepframe';
    const gActions = lang === 'vi' ? 'Tiện ích' : 'Shortcuts';

    const list: CommandItem[] = [
      {
        id: 'nav-home',
        group: gNav,
        title: lang === 'vi' ? 'Trang chủ' : 'Home',
        subtitle: lang === 'vi' ? 'Giới thiệu & dùng thử khung ảnh' : 'Overview & widget preview',
        icon: <Home className="h-4 w-4" />,
        keywords: 'home trang chu keepframe',
        action: () => navigateTo(localizePath('/', lang)),
      },
      {
        id: 'nav-download-kf',
        group: gNav,
        title: lang === 'vi' ? 'Trang tải Keepframe' : 'Download Keepframe',
        subtitle: lang === 'vi' ? 'Chọn Windows, Mac hoặc Ubuntu' : 'Pick Windows, Mac or Ubuntu',
        icon: <Download className="h-4 w-4 text-amber" />,
        keywords: 'keepframe download tai ve windows mac ubuntu dmg exe deb',
        action: () => navigateTo(localizePath('/download/keepframe', lang)),
      },
      {
        id: 'nav-docs',
        group: gNav,
        title: lang === 'vi' ? 'Hướng dẫn cài trên máy Mac (từng phiên bản)' : 'macOS Install Guide (by version)',
        subtitle: 'Sequoia 15 · Tahoe 26 · Sonoma 14 · Ventura 13',
        icon: <BookOpen className="h-4 w-4 text-ok" />,
        keywords: 'mac macos sequoia tahoe sonoma ventura huong dan cai dat open anyway',
        action: () => navigateTo(localizePath('/docs/keepframe', lang)),
      },
      {
        id: 'nav-download-hub',
        group: gNav,
        title: lang === 'vi' ? 'Tất cả ứng dụng của Lê Đức' : 'All Apps & Tools',
        icon: <Download className="h-4 w-4" />,
        keywords: 'download center all apps tat ca',
        action: () => navigateTo(localizePath('/download', lang)),
      },
      {
        id: 'nav-changelog',
        group: gNav,
        title: lang === 'vi' ? 'Có gì mới trong các bản cập nhật' : 'What’s New (Changelog)',
        icon: <History className="h-4 w-4" />,
        keywords: 'changelog update cap nhat moi',
        action: () => navigateTo(localizePath('/changelog', lang)),
      },
      {
        id: 'nav-sponsor',
        group: gNav,
        title: lang === 'vi' ? 'Mời mình ly cà phê (Ủng hộ dự án)' : 'Buy Me a Coffee (Sponsor)',
        subtitle: 'VietQR (Techcombank) · Crypto (BSC BEP20)',
        icon: <Coffee className="h-4 w-4 text-amber" />,
        keywords: 'sponsor donate coffee ung ho ca phe vietqr techcombank crypto bsc',
        action: () => navigateTo(localizePath('/sponsor', lang)),
      },
    ];

    for (const asset of KEEPFRAME_INSTALLERS_V220) {
      const Icon =
        asset.platform === 'windows' ? (
          <WindowsIcon className="h-4 w-4 text-sky-500" />
        ) : asset.platform === 'macos' ? (
          <AppleIcon className="h-4 w-4 text-ink" />
        ) : (
          <LinuxIcon className="h-4 w-4 text-orange-500" />
        );

      list.push({
        id: `dl-${asset.id}`,
        group: gDownload,
        title: asset.label[lang],
        subtitle: `${formatBytes(asset.sizeBytes)} · ${asset.fileName}`,
        icon: Icon,
        keywords: `download tai ${asset.platform} ${asset.arch} ${asset.format}`,
        action: () => navigateTo(asset.url, true),
      });
    }

    const targetLang: Lang = lang === 'vi' ? 'en' : 'vi';
    list.push(
      {
        id: 'act-copy-mac-xattr',
        group: gActions,
        title:
          copiedId === 'mac-xattr'
            ? lang === 'vi'
              ? 'Đã sao chép lệnh mở khoá Mac!'
              : 'Copied Mac unlock command!'
            : lang === 'vi'
              ? 'Sao chép lệnh mở nhanh trên máy Mac'
              : 'Copy 1-line Mac unlock command',
        subtitle: 'xattr -cr /Applications/Keepframe.app',
        icon: copiedId === 'mac-xattr' ? <Check className="h-4 w-4 text-ok" /> : <Copy className="h-4 w-4" />,
        keywords: 'macos xattr quarantine bi hong damaged',
        action: () => copyText('mac-xattr', 'xattr -cr /Applications/Keepframe.app'),
      },
      {
        id: 'act-theme',
        group: gActions,
        title: isDark
          ? lang === 'vi'
            ? 'Đổi sang nền kem sáng'
            : 'Switch to warm light theme'
          : lang === 'vi'
            ? 'Đổi sang nền tối ấm'
            : 'Switch to warm dark theme',
        icon: isDark ? <Sun className="h-4 w-4 text-amber" /> : <Moon className="h-4 w-4" />,
        keywords: 'theme sang toi mau',
        action: () => {
          onToggleTheme();
          onClose();
        },
      },
      {
        id: 'act-lang',
        group: gActions,
        title: lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt',
        icon: <Languages className="h-4 w-4" />,
        keywords: 'language english vietnamese ngon ngu',
        action: () => navigateTo(switchLangPath(currentPath, targetLang)),
      },
      {
        id: 'act-github',
        group: gActions,
        title: 'GitHub — @leduc2404',
        icon: <GitHubIcon className="h-4 w-4" />,
        keywords: 'github ma nguon source',
        action: () => navigateTo(KEEPFRAME_REPO_URL, true),
      },
      {
        id: 'act-portfolio',
        group: gActions,
        title: lang === 'vi' ? 'Trang giới thiệu Lê Đức (leducisme.cv)' : 'Lê Đức Portfolio (leducisme.cv)',
        icon: <ExternalLink className="h-4 w-4" />,
        keywords: 'portfolio cv le duc',
        action: () => navigateTo(SITE_META.portfolioUrl, true),
      }
    );

    return list;
  }, [lang, currentPath, isDark, copiedId]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        (item.subtitle && item.subtitle.toLowerCase().includes(q)) ||
        item.keywords.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % Math.max(filtered.length, 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + Math.max(filtered.length, 1)) % Math.max(filtered.length, 1));
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        filtered[selectedIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, selectedIndex, onClose]);

  const grouped = useMemo(() => {
    const map = new Map<string, Array<{ item: CommandItem; flatIndex: number }>>();
    filtered.forEach((item, flatIndex) => {
      const arr = map.get(item.group) || [];
      arr.push({ item, flatIndex });
      map.set(item.group, arr);
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[90] flex items-start justify-center bg-black/35 px-4 pt-[12vh] backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'vi' ? 'Tìm nhanh' : 'Quick Search'}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-lg overflow-hidden rounded-3xl border border-line-strong bg-surface shadow-[var(--shadow-float)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-line px-5 py-4">
              <Search className="h-4 w-4 shrink-0 text-amber" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  lang === 'vi'
                    ? 'Bạn muốn tìm gì? (VD: hướng dẫn Mac, tải Windows...)'
                    : 'Search (e.g. Mac guide, Windows download...)'
                }
                className="w-full bg-transparent text-sm text-ink placeholder:text-muted focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                className="kbd cursor-pointer transition-colors hover:text-ink"
              >
                Esc
              </button>
            </div>

            <div className="max-h-[56vh] overflow-y-auto p-2.5">
              {grouped.length === 0 ? (
                <div className="px-4 py-10 text-center text-sm text-muted">
                  {lang === 'vi' ? 'Chưa tìm thấy mục phù hợp rồi bạn ơi.' : 'No matching items found.'}
                </div>
              ) : (
                grouped.map(([groupName, entries]) => (
                  <div key={groupName} className="mb-2 last:mb-0">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-muted">
                      {groupName}
                    </div>
                    {entries.map(({ item, flatIndex }) => {
                      const active = flatIndex === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIndex)}
                          onClick={item.action}
                          className={`flex w-full cursor-pointer items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors ${
                            active ? 'bg-amber-soft text-ink' : 'text-ink-secondary hover:bg-elevated'
                          }`}
                        >
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-line bg-surface">
                            {item.icon}
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-ink">
                              {item.title}
                            </span>
                            {item.subtitle && (
                              <span className="block truncate text-xs text-muted">
                                {item.subtitle}
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
