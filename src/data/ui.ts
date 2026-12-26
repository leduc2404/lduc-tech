import type { Lang } from './keepframe';

export function localizePath(path: string, lang: Lang): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (lang === 'vi') return clean;
  return clean === '/' ? '/en' : `/en${clean}`;
}

export function switchLangPath(currentPath: string, targetLang: Lang): string {
  let base = currentPath.replace(/\/+$/, '') || '/';
  if (base === '/en') base = '/';
  else if (base.startsWith('/en/')) base = base.slice(3);
  return localizePath(base, targetLang);
}

export const NAV_ITEMS = [
  { id: 'home', path: '/', label: { vi: 'Trang chủ', en: 'Home' } },
  { id: 'keepframe', path: '/download/keepframe', label: { vi: 'Keepframe', en: 'Keepframe' } },
  { id: 'docs', path: '/docs/keepframe', label: { vi: 'Hướng dẫn Mac', en: 'Mac Guide' } },
  { id: 'changelog', path: '/changelog', label: { vi: 'Có gì mới', en: 'What’s New' } },
] as const;

export const SITE_META = {
  domain: 'lduc.tech',
  url: 'https://lduc.tech',
  author: 'Lê Đức',
  portfolioUrl: 'https://leducisme.cv',
  githubUrl: 'https://github.com/leduc2404',
  avatarPath: '/avatar.png',
  email: 'contact@leducisme.cv',
};
