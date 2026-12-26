export interface EcosystemProject {
  id: string;
  name: string;
  badge: { vi: string; en: string };
  category: 'desktop' | 'web' | 'pipeline' | 'tool';
  status: 'release' | 'live' | 'opensource';
  tagline: { vi: string; en: string };
  description: { vi: string; en: string };
  stack: string[];
  href: string;
  external: boolean;
  repoUrl?: string;
  icon?: string;
  accent: string;
  softBg: string;
  version?: string;
  sizeLabel?: string;
}

/**
 * Danh mục ứng dụng trên lduc.tech.
 * Tạm thời chỉ phát hành Keepframe — khi có dự án mới chỉ cần thêm 1 mục vào mảng này.
 */
export const ECOSYSTEM_PROJECTS: EcosystemProject[] = [
  {
    id: 'keepframe',
    name: 'Keepframe',
    badge: { vi: 'Ứng dụng máy tính · Phát hành chính thức', en: 'Desktop App · Live Release' },
    category: 'desktop',
    status: 'release',
    tagline: {
      vi: 'Ngắm ảnh Locket của bạn bè ngay trên hình nền máy tính.',
      en: 'See friends’ Locket photos right on your computer wallpaper.',
    },
    description: {
      vi: 'Có sẵn cho MacBook (M1–M4 & Intel), Windows và Ubuntu. Nhẹ chỉ 3.9 MB, không quảng cáo, bảo mật riêng tư và miễn phí 100%.',
      en: 'Available for Mac (M1–M4 & Intel), Windows, and Ubuntu. Tiny 3.9 MB app, ad-free, private, and 100% free.',
    },
    stack: ['MacBook', 'Windows', 'Ubuntu', 'Miễn phí'],
    href: '/download/keepframe',
    external: false,
    repoUrl: 'https://github.com/leduc2404/keepframe',
    icon: '/keepframe/icon-256.png',
    accent: '#a65300',
    softBg: 'var(--accent-soft)',
    version: 'v2.2.0',
    sizeLabel: '3.9 MB',
  },
];
