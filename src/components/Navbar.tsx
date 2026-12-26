import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Coffee, Download, Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { Lang } from '@/data/keepframe';
import { localizePath, NAV_ITEMS, SITE_META, switchLangPath } from '@/data/ui';
import { BrandMark, GitHubIcon } from './PlatformIcons';
import CommandPalette from './CommandPalette';

interface NavbarProps {
  lang: Lang;
  currentPath: string;
}

export default function Navbar({ lang: initialLang, currentPath: initialPath }: NavbarProps) {
  const [path, setPath] = useState(initialPath);
  const [lang, setLang] = useState<Lang>(initialLang);
  const [isDark, setIsDark] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);

  useEffect(() => {
    const syncRoute = () => {
      const p = window.location.pathname.replace(/\/+$/, '') || '/';
      setPath(p);
      setLang(p === '/en' || p.startsWith('/en/') ? 'en' : 'vi');
      setMobileOpen(false);
      setIsDark(document.documentElement.classList.contains('dark'));
    };

    syncRoute();
    document.addEventListener('astro:page-load', syncRoute);
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      document.removeEventListener('astro:page-load', syncRoute);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const toggleTheme = () => {
    const nextDark = !document.documentElement.classList.contains('dark');
    const apply = () => {
      document.documentElement.classList.toggle('dark', nextDark);
      setIsDark(nextDark);
      try {
        localStorage.setItem('lduc-theme-v2', nextDark ? 'dark' : 'light');
      } catch {
        // Ignore storage error
      }
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute('content', nextDark ? '#151210' : '#fffbf5');
    };

    const doc = document as Document & { startViewTransition?: (cb: () => void) => void };
    if (doc.startViewTransition && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      doc.startViewTransition(apply);
    } else {
      apply();
    }
  };

  const normalizedBase =
    path === '/en' ? '/' : path.startsWith('/en/') ? path.slice(3) : path || '/';

  const isNavActive = (itemPath: string) => {
    if (itemPath === '/') return normalizedBase === '/';
    if (itemPath === '/docs/keepframe') return normalizedBase.startsWith('/docs');
    return normalizedBase === itemPath || normalizedBase.startsWith(`${itemPath}/`);
  };

  const targetLang: Lang = lang === 'vi' ? 'en' : 'vi';
  const langHref = switchLangPath(path, targetLang);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3.5'
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div
            className={`flex h-14 items-center justify-between gap-3 rounded-full px-3 transition-all duration-300 sm:px-4 ${
              scrolled
                ? 'surface-glass shadow-[var(--shadow-card)]'
                : 'border border-line/70 bg-surface/65 backdrop-blur-md'
            }`}
          >
            {/* Brand using GitHub avatar */}
            <a
              href={localizePath('/', lang)}
              className="group flex shrink-0 items-center gap-2.5 rounded-full pr-2 transition-opacity hover:opacity-90"
            >
              <BrandMark className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
              <span className="font-display text-[1.05rem] font-bold tracking-tight text-ink">
                lduc<span className="text-amber">.tech</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav
              aria-label={lang === 'vi' ? 'Menu chính' : 'Main menu'}
              className="hidden items-center gap-1 md:flex"
            >
              {NAV_ITEMS.map((item) => {
                const active = isNavActive(item.path);
                return (
                  <a
                    key={item.id}
                    href={localizePath(item.path, lang)}
                    className={`rounded-full px-4 py-1.5 text-[13.5px] font-medium transition-colors ${
                      active
                        ? 'bg-amber-soft font-semibold text-amber'
                        : 'text-ink-secondary hover:bg-elevated hover:text-ink'
                    }`}
                  >
                    {item.label[lang]}
                  </a>
                );
              })}
            </nav>

            {/* Right controls */}
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink sm:flex"
                aria-label={lang === 'vi' ? 'Tìm nhanh' : 'Quick search'}
                title={lang === 'vi' ? 'Tìm nhanh (Ctrl+K)' : 'Quick search (⌘K)'}
              >
                <Search className="h-4 w-4" />
              </button>

              <a
                href={langHref}
                className="flex h-9 items-center justify-center rounded-full border border-line bg-surface px-3 text-xs font-semibold text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                title={lang === 'vi' ? 'Switch to English' : 'Chuyển sang Tiếng Việt'}
              >
                {targetLang === 'en' ? 'EN' : 'VI'}
              </a>

              <button
                type="button"
                onClick={toggleTheme}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink"
                aria-label={isDark ? (lang === 'vi' ? 'Chế độ sáng' : 'Light mode') : lang === 'vi' ? 'Chế độ tối ấm' : 'Warm dark mode'}
              >
                {isDark ? <Sun className="h-4 w-4 text-amber" /> : <Moon className="h-4 w-4" />}
              </button>

              <a
                href={localizePath('/sponsor', lang)}
                className="hidden h-9 items-center gap-1.5 rounded-full border border-amber/35 bg-amber-soft px-3.5 text-xs font-semibold text-amber transition-all hover:border-amber lg:inline-flex"
                title={lang === 'vi' ? 'Mời mình ly cà phê' : 'Buy me a coffee'}
              >
                <Coffee className="h-3.5 w-3.5" />
                <span>{lang === 'vi' ? 'Ủng hộ' : 'Sponsor'}</span>
              </a>

              <a
                href={SITE_META.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden h-9 w-9 items-center justify-center rounded-full border border-line bg-surface text-ink-secondary transition-colors hover:border-line-strong hover:text-ink sm:flex"
                aria-label="GitHub @leduc2404"
              >
                <GitHubIcon className="h-4 w-4" />
              </a>

              <a
                href={localizePath('/download/keepframe', lang)}
                className="btn-primary hidden h-9 items-center gap-1.5 rounded-full px-4 text-[13px] font-semibold sm:inline-flex"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{lang === 'vi' ? 'Tải miễn phí' : 'Download'}</span>
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface text-ink md:hidden"
                aria-label={lang === 'vi' ? 'Mở menu' : 'Toggle menu'}
                aria-expanded={mobileOpen}
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.18 }}
              className="mx-4 mt-2 overflow-hidden rounded-3xl border border-line-strong bg-surface p-3 shadow-[var(--shadow-float)] md:hidden"
            >
              <nav className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) => {
                  const active = isNavActive(item.path);
                  return (
                    <a
                      key={item.id}
                      href={localizePath(item.path, lang)}
                      className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                        active ? 'bg-amber-soft font-semibold text-amber' : 'text-ink-secondary hover:bg-elevated hover:text-ink'
                      }`}
                    >
                      {item.label[lang]}
                    </a>
                  );
                })}
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    setPaletteOpen(true);
                  }}
                  className="flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-medium text-ink-secondary transition-colors hover:bg-elevated hover:text-ink"
                >
                  <Search className="h-4 w-4" />
                  <span>{lang === 'vi' ? 'Tìm nhanh...' : 'Quick search...'}</span>
                </button>
              </nav>
              <div className="mt-3 space-y-2 border-t border-line pt-3">
                <a
                  href={localizePath('/sponsor', lang)}
                  className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-amber/35 bg-amber-soft text-sm font-semibold text-amber"
                >
                  <Coffee className="h-4 w-4" />
                  <span>{lang === 'vi' ? 'Mời mình ly cà phê' : 'Buy me a coffee'}</span>
                </a>
                <a
                  href={localizePath('/download/keepframe', lang)}
                  className="btn-primary flex h-11 w-full items-center justify-center gap-2 rounded-2xl text-sm font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span>{lang === 'vi' ? 'Tải Keepframe miễn phí' : 'Download Keepframe Free'}</span>
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        lang={lang}
        currentPath={path}
        onToggleTheme={toggleTheme}
        isDark={isDark}
      />
    </>
  );
}
