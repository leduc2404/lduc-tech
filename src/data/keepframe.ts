import type { PlatformFamily } from '@/lib/platform';

export type Lang = 'vi' | 'en';

export interface InstallerAsset {
  id: string;
  platform: PlatformFamily;
  arch: 'x64' | 'arm64';
  format: 'exe' | 'msi' | 'dmg' | 'deb' | 'appimage';
  fileName: string;
  label: { vi: string; en: string };
  description: { vi: string; en: string };
  sizeBytes: number;
  sha256: string;
  url: string;
  recommended?: boolean;
  downloadCount?: number;
}

export interface ReleaseEntry {
  tag: string;
  version: string;
  publishedAt: string;
  title: { vi: string; en: string };
  summary: { vi: string; en: string };
  tags: Array<'macos' | 'windows' | 'linux' | 'performance' | 'security' | 'feature'>;
  highlights: {
    vi: string[];
    en: string[];
  };
  assets: Array<{
    name: string;
    size: number;
    url: string;
    downloadCount?: number;
  }>;
  shaSumsUrl?: string;
}

export const KEEPFRAME_REPO = 'leduc2404/keepframe';
export const KEEPFRAME_REPO_URL = `https://github.com/${KEEPFRAME_REPO}`;
export const KEEPFRAME_RELEASES_API = `https://api.github.com/repos/${KEEPFRAME_REPO}/releases`;
export const KEEPFRAME_LATEST_URL = `${KEEPFRAME_REPO_URL}/releases/latest`;
export const KEEPFRAME_VERSION = '2.2.0';
export const KEEPFRAME_TAG = 'v2.2.0';
export const KEEPFRAME_PUBLISHED_AT = '2026-12-25T13:33:07Z';
export const KEEPFRAME_SHA256SUMS_URL = `${KEEPFRAME_REPO_URL}/releases/download/${KEEPFRAME_TAG}/SHA256SUMS.txt`;
export const KEEPFRAME_TOTAL_DL_SNAPSHOT = 76;

export const KEEPFRAME_INSTALLERS_V220: InstallerAsset[] = [
  {
    id: 'windows-exe',
    platform: 'windows',
    arch: 'x64',
    format: 'exe',
    fileName: 'Keepframe_2.2.0_x64-setup.exe',
    label: { vi: 'Windows Setup (.exe)', en: 'Windows Setup (.exe)' },
    description: {
      vi: 'Bộ cài NSIS gọn nhẹ, khuyên dùng cho Windows 10 / 11 (x64).',
      en: 'Recommended lightweight NSIS installer for Windows 10 / 11 (x64).',
    },
    sizeBytes: 4093057,
    sha256: '17d8fe21f6832475e847c4491dca1d63b0044374bc368e1b119099bb05939480',
    url: 'https://github.com/leduc2404/keepframe/releases/download/v2.2.0/Keepframe_2.2.0_x64-setup.exe',
    recommended: true,
    downloadCount: 1,
  },
  {
    id: 'windows-msi',
    platform: 'windows',
    arch: 'x64',
    format: 'msi',
    fileName: 'Keepframe_2.2.0_x64_en-US.msi',
    label: { vi: 'Windows Installer (.msi)', en: 'Windows Installer (.msi)' },
    description: {
      vi: 'Gói MSI chuẩn cho doanh nghiệp hoặc triển khai quản trị.',
      en: 'Standard MSI package for IT deployment and silent installs.',
    },
    sizeBytes: 5390336,
    sha256: '24a57fc4176a7a2b4a9b9d15b5833f826a6c68ed415fe6c615f846e65113cc13',
    url: 'https://github.com/leduc2404/keepframe/releases/download/v2.2.0/Keepframe_2.2.0_x64_en-US.msi',
    downloadCount: 1,
  },
  {
    id: 'macos-arm64',
    platform: 'macos',
    arch: 'arm64',
    format: 'dmg',
    fileName: 'Keepframe_2.2.0_aarch64.dmg',
    label: { vi: 'macOS Apple Silicon (.dmg)', en: 'macOS Apple Silicon (.dmg)' },
    description: {
      vi: 'Dành cho Mac chip M1 / M2 / M3 / M4 (macOS 13.3+).',
      en: 'For Apple Silicon Macs — M1 / M2 / M3 / M4 (macOS 13.3+).',
    },
    sizeBytes: 5759900,
    sha256: 'a080c08db346695f549f57b8579c0d979691f4da96c1723e2a554c32482a2daf',
    url: 'https://github.com/leduc2404/keepframe/releases/download/v2.2.0/Keepframe_2.2.0_aarch64.dmg',
    recommended: true,
    downloadCount: 1,
  },
  {
    id: 'macos-x64',
    platform: 'macos',
    arch: 'x64',
    format: 'dmg',
    fileName: 'Keepframe_2.2.0_x64.dmg',
    label: { vi: 'macOS Intel (.dmg)', en: 'macOS Intel (.dmg)' },
    description: {
      vi: 'Dành cho Mac chạy vi xử lý Intel x64 (macOS 13.3+).',
      en: 'For Intel-based Macs (x64, macOS 13.3+).',
    },
    sizeBytes: 6036662,
    sha256: '9c2b1385891af7446af9f06e4cb632f49be84f8b789718488589426f073d4780',
    url: 'https://github.com/leduc2404/keepframe/releases/download/v2.2.0/Keepframe_2.2.0_x64.dmg',
    downloadCount: 1,
  },
  {
    id: 'linux-deb',
    platform: 'linux',
    arch: 'x64',
    format: 'deb',
    fileName: 'Keepframe_2.2.0_amd64.deb',
    label: { vi: 'Ubuntu / Debian (.deb)', en: 'Ubuntu / Debian (.deb)' },
    description: {
      vi: 'Khuyên dùng cho Ubuntu 22.04 / 24.04+, Linux Mint & Debian.',
      en: 'Recommended for Ubuntu 22.04 / 24.04+, Linux Mint & Debian.',
    },
    sizeBytes: 6018604,
    sha256: 'f3995f11d02538afc646af910e62c263c9aec78c52f3cf2b8db8f7e6b506fbbe',
    url: 'https://github.com/leduc2404/keepframe/releases/download/v2.2.0/Keepframe_2.2.0_amd64.deb',
    recommended: true,
    downloadCount: 1,
  },
  {
    id: 'linux-appimage',
    platform: 'linux',
    arch: 'x64',
    format: 'appimage',
    fileName: 'Keepframe_2.2.0_amd64.AppImage',
    label: { vi: 'Portable AppImage (.AppImage)', en: 'Portable AppImage (.AppImage)' },
    description: {
      vi: 'Chạy ngay không cần cài đặt (Ubuntu 24.04+ cần gói libfuse2t64).',
      en: 'Runs portably without install (requires libfuse2t64 on Ubuntu 24.04+).',
    },
    sizeBytes: 152517112,
    sha256: 'fc5d57e92f4b34a1cbc0122c9223560ede963219cd6317e56733269824b38b76',
    url: 'https://github.com/leduc2404/keepframe/releases/download/v2.2.0/Keepframe_2.2.0_amd64.AppImage',
    downloadCount: 1,
  },
];

export const PLATFORM_SPECS: Record<
  PlatformFamily,
  {
    name: string;
    subtitle: { vi: string; en: string };
    minOs: string;
    pinMethod: string;
    vault: string;
    notifications: string;
    noteTitle: { vi: string; en: string };
    noteBody: { vi: string; en: string };
    commands: Array<{ label: { vi: string; en: string }; code: string }>;
  }
> = {
  windows: {
    name: 'Windows',
    subtitle: { vi: 'Windows 10 / 11 · x64', en: 'Windows 10 / 11 · x64' },
    minOs: 'Windows 10 (1809+) / 11 x64',
    pinMethod: 'Win32 GWLP_HWNDPARENT + HWND_BOTTOM',
    vault: 'Windows DPAPI Encrypted Vault',
    notifications: 'Native Windows Toast XML',
    noteTitle: { vi: 'Lưu ý Windows SmartScreen', en: 'Windows SmartScreen note' },
    noteBody: {
      vi: 'Bộ cài hiện chưa mua chứng chỉ ký số trả phí. Nếu hiện "Windows protected your PC", bấm More info → Run anyway. Hãy kiểm tra mã SHA-256 bên dưới để xác thực file gốc từ GitHub Actions.',
      en: 'Installers are currently unsigned (free open-source release). If you see "Windows protected your PC", click More info → Run anyway. Verify the SHA-256 checksum below against GitHub Releases.',
    },
    commands: [
      {
        label: { vi: 'Kiểm tra SHA-256 (PowerShell)', en: 'Verify SHA-256 (PowerShell)' },
        code: 'Get-FileHash .\\Keepframe_2.2.0_x64-setup.exe -Algorithm SHA256',
      },
    ],
  },
  macos: {
    name: 'macOS',
    subtitle: { vi: 'Apple Silicon & Intel · macOS 13.3+', en: 'Apple Silicon & Intel · macOS 13.3+' },
    minOs: 'macOS Ventura 13.3+ (Sequoia ready)',
    pinMethod: 'NSWindow Normal-1 / DesktopIcon-1 + Edit Mode',
    vault: 'Device-bound AES-256-GCM (zero Keychain prompt)',
    notifications: 'UNUserNotificationCenter + Preview',
    noteTitle: { vi: 'Duyệt Gatekeeper 1 lần (ký ad-hoc)', en: 'One-time Gatekeeper approval (ad-hoc signed)' },
    noteBody: {
      vi: 'Do bản $0 chưa trả phí Apple Developer ID notarization, lần mở đầu tiên trên macOS Sequoia hãy vào System Settings → Privacy & Security → Open Anyway, hoặc chạy 1 dòng lệnh bên dưới. Các bản cập nhật sau qua auto-updater trong app sẽ không hỏi lại.',
      en: 'Because this $0 release uses ad-hoc signing without paid Apple notarization, approve once via System Settings → Privacy & Security → Open Anyway, or run the single Terminal command below. Subsequent in-app updates do not trigger quarantine prompts.',
    },
    commands: [
      {
        label: { vi: 'Bỏ cờ cách ly 1 lần (Terminal)', en: 'Clear quarantine once (Terminal)' },
        code: 'xattr -cr /Applications/Keepframe.app',
      },
      {
        label: { vi: 'Kiểm tra SHA-256', en: 'Verify SHA-256' },
        code: 'shasum -a 256 ~/Downloads/Keepframe_*.dmg',
      },
      {
        label: { vi: 'Tuỳ chọn nén video > 6 MB', en: 'Optional video compression (> 6 MB)' },
        code: 'brew install ffmpeg',
      },
    ],
  },
  linux: {
    name: 'Ubuntu / Linux',
    subtitle: { vi: 'Ubuntu 22.04 / 24.04+ · x64', en: 'Ubuntu 22.04 / 24.04+ · x64' },
    minOs: 'Ubuntu 22.04+ / Debian 12+ / Mint (glibc 2.35+)',
    pinMethod: 'GTK3 / EWMH X11 & XWayland',
    vault: 'Secret Service + AES-256-GCM (0600)',
    notifications: 'notify-rust (pure-Rust zbus)',
    noteTitle: { vi: 'Lưu ý GNOME Wayland', en: 'GNOME Wayland note' },
    noteBody: {
      vi: 'Để ghim cố định toạ độ Widget xuống nền desktop trên GNOME Wayland, chạy kèm biến KEEPFRAME_FORCE_X11=1 hoặc chuyển sang phiên đăng nhập Ubuntu on Xorg.',
      en: 'To persist desktop-pinned widget coordinates under GNOME Wayland, launch with KEEPFRAME_FORCE_X11=1 or switch to an Ubuntu on Xorg session.',
    },
    commands: [
      {
        label: { vi: 'Cài gói .deb (khuyên dùng)', en: 'Install .deb (recommended)' },
        code: 'sudo apt install ./Keepframe_2.2.0_amd64.deb',
      },
      {
        label: { vi: 'Chạy AppImage portable', en: 'Run portable AppImage' },
        code: 'chmod +x Keepframe_2.2.0_amd64.AppImage && ./Keepframe_2.2.0_amd64.AppImage',
      },
      {
        label: { vi: 'Chạy chế độ X11 trên Wayland', en: 'Force X11 on GNOME Wayland' },
        code: 'KEEPFRAME_FORCE_X11=1 keepframe-desktop',
      },
    ],
  },
};

export const KEEPFRAME_RELEASES_SNAPSHOT: ReleaseEntry[] = [
  {
    tag: 'v2.2.0',
    version: '2.2.0',
    publishedAt: '2026-12-25T13:33:07Z',
    title: {
      vi: 'macOS Widget 3 tầng, Edit Mode & Kéo mượt toàn bề mặt',
      en: 'macOS 3-Tier Wallpaper Layer, Edit Mode & Full-Surface Drag',
    },
    summary: {
      vi: 'Đưa Widget macOS xuống dưới icon Finder, bổ sung 5 góc neo nhanh, menu bar control hub và sửa kéo mượt toàn thẻ.',
      en: 'Places macOS Widget behind Finder icons, adds 5 corner anchor presets, upgraded Menu Bar control hub, and full-surface drag.',
    },
    tags: ['macos', 'feature', 'performance'],
    highlights: {
      vi: [
        'Tầng ghim Wallpaper mới trên macOS (kCGDesktopIconWindowLevelKey - 1) giúp icon & thư mục Finder luôn nằm trên và bấm bình thường.',
        'Chế độ Edit Mode 1 chạm: tạm nâng Widget lên trên để kéo thả với thanh trạng thái màu hổ phách (Esc hoặc Xong để khóa lại).',
        '5 vị trí neo nhanh theo work_area() chuẩn Retina: Góc trên trái/phải, Giữa, Dưới trái/phải.',
        'Nâng cấp Menu Bar / Tray Hub đồng bộ tầng ghim, vị trí, kích thước và DarkAqua gốc của macOS.',
        'Kéo mượt trên toàn bộ bề mặt thẻ Widget (ngưỡng 4px) vẫn giữ nguyên click, double-click và trả lời nhanh.',
      ],
      en: [
        'True macOS Wallpaper depth layer (kCGDesktopIconWindowLevelKey - 1) keeping Finder desktop icons on top and clickable.',
        'One-click Edit Mode temporarily elevates the widget with a crisp amber capsule (Esc or Done saves exact coordinates).',
        '5 instant corner anchor presets respecting Retina scale_factor() and Monitor::work_area().',
        'Upgraded Menu Bar / Tray Hub syncing pin layer, corner, size, lock state, and native DarkAqua appearance.',
        'Full-surface smooth dragging (4px threshold) across the entire widget card while preserving clicks and inline replies.',
      ],
    },
    assets: KEEPFRAME_INSTALLERS_V220.map((a) => ({
      name: a.fileName,
      size: a.sizeBytes,
      url: a.url,
      downloadCount: a.downloadCount,
    })),
    shaSumsUrl: KEEPFRAME_SHA256SUMS_URL,
  },
  {
    tag: 'v2.1.0',
    version: '2.1.0',
    publishedAt: '2026-12-25T12:24:38Z',
    title: {
      vi: 'Ra mắt macOS 13.3+ (Apple Silicon & Intel) & Instant Avatar Cache',
      en: 'macOS 13.3+ Launch (Apple Silicon & Intel) & Instant Avatar Cache',
    },
    summary: {
      vi: 'Hỗ trợ chính thức macOS bằng DMG ad-hoc miễn phí và loại bỏ hoàn toàn độ trễ avatar trên Widget 2.0.',
      en: 'Adds native macOS Apple Silicon & Intel support with zero-cost ad-hoc DMG and eliminates widget avatar swap lag.',
    },
    tags: ['macos', 'performance', 'feature'],
    highlights: {
      vi: [
        'Gói macOS kép: Apple Silicon (aarch64.dmg) & Intel (x64.dmg) với NSWindow ghim nền, Menu Bar template icon, Dock reopen & LaunchAgent.',
        'Thông báo macOS native UNUserNotificationCenter đính kèm ảnh xem trước.',
        'Mã hoá session device-bound AES-256-GCM không làm phiền hộp thoại Keychain sau mỗi lần cập nhật.',
        'Bộ đệm avatar pre-decoded 64 mục tách riêng giúp avatar đổi tức thì đồng bộ với ảnh trên Widget 2.0.',
      ],
      en: [
        'Dual macOS builds: Apple Silicon (aarch64.dmg) & Intel (x64.dmg) with native NSWindow pinning, Menu Bar template icon, Dock reopen & LaunchAgent.',
        'Rich native macOS notifications via UNUserNotificationCenter with preview attachments.',
        'Zero-prompt device-bound AES-256-GCM vault avoiding repeated Keychain dialogs across updates.',
        '64-entry pre-decoded avatar LRU cache eliminating >1s avatar lag when cycling Widget 2.0 moments.',
      ],
    },
    assets: [
      { name: 'Keepframe_2.1.0_x64-setup.exe', size: 4082849, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/Keepframe_2.1.0_x64-setup.exe', downloadCount: 2 },
      { name: 'Keepframe_2.1.0_x64_en-US.msi', size: 5373952, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/Keepframe_2.1.0_x64_en-US.msi', downloadCount: 1 },
      { name: 'Keepframe_2.1.0_aarch64.dmg', size: 5749301, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/Keepframe_2.1.0_aarch64.dmg', downloadCount: 1 },
      { name: 'Keepframe_2.1.0_x64.dmg', size: 6022035, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/Keepframe_2.1.0_x64.dmg', downloadCount: 2 },
      { name: 'Keepframe_2.1.0_amd64.deb', size: 6006962, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/Keepframe_2.1.0_amd64.deb', downloadCount: 1 },
      { name: 'Keepframe_2.1.0_amd64.AppImage', size: 152500728, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/Keepframe_2.1.0_amd64.AppImage', downloadCount: 1 },
    ],
    shaSumsUrl: 'https://github.com/leduc2404/keepframe/releases/download/v2.1.0/SHA256SUMS.txt',
  },
  {
    tag: 'v2.0.1',
    version: '2.0.1',
    publishedAt: '2026-12-20T12:18:59Z',
    title: {
      vi: 'Tối ưu GPU, CPU & Pin triệt để (Idle ~0–2%)',
      en: 'Massive GPU, CPU & Battery Optimization (~0–2% Idle)',
    },
    summary: {
      vi: 'Cắt giảm GPU idle từ ~70.9% xuống ~0–2%, CPU từ ~19.2% xuống ~0–2% và thu gọn bộ cài Windows còn 3.9 MB.',
      en: 'Slashed idle GPU from ~70.9% to ~0–2%, CPU from ~19.2% to ~0–2%, and trimmed Windows installer down to 3.9 MB.',
    },
    tags: ['performance', 'windows', 'linux'],
    highlights: {
      vi: [
        'Thay đèn dây SVG 60–144 FPS bằng đồ hoạ bokeh tĩnh và tạm dừng video Widget khi không hover (0 frames/sec khi nghỉ).',
        'Loại bỏ toàn bộ backdrop-filter blur readback trên cửa sổ trong suốt DWM và hàng trăm thẻ bảng tin.',
        'Đóng băng animation & giải mã video tự động khi thu nhỏ xuống khay hệ thống qua IPC app:main-visibility.',
        'Bật content-visibility: auto cho lưới bảng tin và LTO opt-level="s" cho binary Rust gọn nhẹ.',
      ],
      en: [
        'Replaced continuous 60–144 FPS SVG fairy lights with static bokeh accents and hover-only Widget video playback.',
        'Removed costly backdrop-filter blur readbacks on transparent DWM overlays and feed grid cards.',
        'Freezes CSS animations and video decoding via Rust app:main-visibility events when minimized or hidden.',
        'Added content-visibility: auto virtualization and LTO opt-level="s" release binary tuning.',
      ],
    },
    assets: [
      { name: 'Keepframe_2.0.1_x64-setup.exe', size: 4093824, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.1/Keepframe_2.0.1_x64-setup.exe', downloadCount: 12 },
      { name: 'Keepframe_2.0.1_x64_en-US.msi', size: 5394432, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.1/Keepframe_2.0.1_x64_en-US.msi', downloadCount: 5 },
      { name: 'Keepframe_2.0.1_amd64.deb', size: 6035360, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.1/Keepframe_2.0.1_amd64.deb', downloadCount: 5 },
      { name: 'Keepframe_2.0.1_amd64.AppImage', size: 152529400, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.1/Keepframe_2.0.1_amd64.AppImage', downloadCount: 5 },
    ],
    shaSumsUrl: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.1/SHA256SUMS.txt',
  },
  {
    tag: 'v2.0.0',
    version: '2.0.0',
    publishedAt: '2026-12-19T08:01:29Z',
    title: {
      vi: 'Obsidian Darkroom, Widget 2.0, Auto-Updater & Đa tài khoản',
      en: 'Obsidian Darkroom, Widget 2.0, Verified Updater & Multi-Account',
    },
    summary: {
      vi: 'Bản nâng cấp lớn nhất: giao diện mới, Widget 3 khung S/M/L, Smart Cache 3 tầng và theme Noel Ấm Áp.',
      en: 'Major redesign with S/M/L multi-frame Widget 2.0, 3-layer Smart Cache, SHA-256 updater, and Noel theme.',
    },
    tags: ['feature', 'windows', 'linux', 'security'],
    highlights: {
      vi: [
        'Tự cập nhật trong ứng dụng kiểm chứng SHA256SUMS.txt qua allowlist HTTPS nghiêm ngặt.',
        'Kho mã hoá đa tài khoản, WebSocket supervisor tự kết nối lại và thông báo native có ảnh.',
        'Desktop Widget 2.0: cỡ S/M/L, 3 khung Obsidian / Polaroid / Ambient, ghim VIP bạn thân và trả lời ngay.',
        'Smart Cache 2.0 (giao thức kfmedia:// LRU 200 MB trên ổ đĩa + Dexie v2 + prefetch thông minh).',
        'Bảng lệnh Ctrl+K, Leica Lightbox 2.0, Studio cắt 1:1, thẻ QR ngoại tuyến và theme Noel Ấm Áp.',
      ],
      en: [
        'In-app auto-updater validating SHA256SUMS.txt over strict HTTPS allowlists.',
        'Multi-account encrypted vault, reconnecting native WebSocket supervisor, and image-rich notifications.',
        'Desktop Widget 2.0: S/M/L sizes, Obsidian / Polaroid / Ambient frames, VIP friend pinning, and inline reply.',
        'Smart Cache 2.0 with content-addressed kfmedia:// disk LRU (200 MB default) and Dexie v2.',
        'Ctrl+K Command Palette, Leica Lightbox 2.0, 1:1 Studio cropper, offline QR invites, and Noel theme.',
      ],
    },
    assets: [
      { name: 'Keepframe_2.0.0_x64-setup.exe', size: 5052420, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.0/Keepframe_2.0.0_x64-setup.exe', downloadCount: 6 },
      { name: 'Keepframe_2.0.0_amd64.deb', size: 9311306, url: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.0/Keepframe_2.0.0_amd64.deb', downloadCount: 3 },
    ],
    shaSumsUrl: 'https://github.com/leduc2404/keepframe/releases/download/v2.0.0/SHA256SUMS.txt',
  },
  {
    tag: 'v1.1.0',
    version: '1.1.0',
    publishedAt: '2026-12-18T12:00:00Z',
    title: {
      vi: 'Hỗ trợ Ubuntu 22.04+ & Vá bảo mật P0/P1 toàn diện',
      en: 'Ubuntu 22.04+ Support & Comprehensive P0/P1 Security Hardening',
    },
    summary: {
      vi: 'Phát hành .deb & .AppImage, bật CSP chặt, mã hoá DPAPI / Secret Service và chặn zip-bomb.',
      en: 'Adds Linux .deb/.AppImage packaging, strict CSP, DPAPI/Secret Service vault encryption, and zip-bomb caps.',
    },
    tags: ['linux', 'security'],
    highlights: {
      vi: [
        'Hỗ trợ Ubuntu 22.04/24.04+ với GTK tray, XDG autostart, libwebp fallback và phát hiện Wayland/X11.',
        'Allowlist HTTPS/WSS chặt trong Rust, CSP nghiêm ngặt, mã hoá session.json và lọc URL/màu CSS.',
      ],
      en: [
        'Ubuntu 22.04/24.04+ desktop support with GTK tray, XDG autostart, libwebp fallback, and Wayland/X11 detection.',
        'Strict Rust HTTPS/WSS allowlists, production CSP, encrypted session vault, and untrusted overlay sanitization.',
      ],
    },
    assets: [
      { name: 'Keepframe_1.1.0_x64-setup.exe', size: 0, url: 'https://github.com/leduc2404/keepframe/releases/tag/v1.1.0' },
    ],
  },
  {
    tag: 'v1.0.0',
    version: '1.0.0',
    publishedAt: '2026-12-16T12:00:00Z',
    title: {
      vi: 'Phát hành đầu tiên — Windows Client, Win32 Widget & SDK 5 tầng',
      en: 'Initial Release — Windows Client, Win32 Widget & 5-Layer SDK',
    },
    summary: {
      vi: 'Ra mắt Keepframe trên Windows với Widget ghim nền, BYOK APK extractor và CLI @keepframe/cli.',
      en: 'Debuts Keepframe on Windows with Win32 desktop pinning, local BYOK APK extractor, and @keepframe/cli.',
    },
    tags: ['windows', 'feature'],
    highlights: {
      vi: [
        'Kiến trúc monorepo @keepframe/core SDK 5 tầng, @keepframe/desktop (Tauri v2) và @keepframe/cli.',
        'Widget ghim nền Win32 sống sót qua Win+D, bảng tin nhóm theo ngày, Rollcall tuần, Studio & Chat WebSocket.',
      ],
      en: [
        'Monorepo architecture with 5-layer @keepframe/core SDK, @keepframe/desktop (Tauri v2), and @keepframe/cli.',
        'Win32 desktop-pinned widget surviving Win+D, date-grouped feed, weekly Rollcall, Studio & WebSocket Chat.',
      ],
    },
    assets: [
      { name: 'Keepframe_1.0.0_x64-setup.exe', size: 0, url: 'https://github.com/leduc2404/keepframe/releases/tag/v1.0.0' },
    ],
  },
];

export const BENCHMARKS = [
  {
    id: 'gpu',
    label: { vi: 'GPU WebView khi nghỉ (Idle)', en: 'Idle WebView GPU Usage' },
    before: 70.9,
    after: 1.5,
    max: 80,
    unit: '%',
    beforeLabel: '~70.9%',
    afterLabel: '~0–2%',
    note: {
      vi: 'Gỡ bỏ blur readback & animation chạy nền trên Widget trong suốt.',
      en: 'Removed transparent blur readbacks and continuous idle SVG loops.',
    },
  },
  {
    id: 'cpu',
    label: { vi: 'CPU khi ẩn xuống khay', en: 'Background Tray CPU' },
    before: 19.2,
    after: 1.2,
    max: 25,
    unit: '%',
    beforeLabel: '~19.2%',
    afterLabel: '~0–2%',
    note: {
      vi: 'Đóng băng CSS & video decoder qua IPC Rust khi thu nhỏ.',
      en: 'Freezes CSS animations and video decoders via Rust visibility IPC.',
    },
  },
  {
    id: 'installer',
    label: { vi: 'Dung lượng bộ cài Windows', en: 'Windows Installer Footprint' },
    before: 110,
    after: 3.9,
    max: 120,
    unit: ' MB',
    beforeLabel: '~110 MB (Electron)',
    afterLabel: '3.9 MB (Tauri v2)',
    note: {
      vi: 'Nhẹ hơn ~28× nhờ Tauri v2, Rust LTO và WebView gốc của hệ điều hành.',
      en: '~28× smaller than typical Electron builds via Tauri v2 & Rust LTO.',
    },
  },
];

export const KEEPFRAME_FAQ = [
  {
    q: {
      vi: 'Keepframe có phải ứng dụng chính thức của Locket không?',
      en: 'Is Keepframe an official Locket app?',
    },
    a: {
      vi: 'Không. Keepframe là dự án mã nguồn mở độc lập (giấy phép MIT), tương thích giao thức nhưng không liên kết hay được xác nhận bởi Locket Labs, Inc. Dự án không phân phối file độc quyền và không vượt rào bảo mật server.',
      en: 'No. Keepframe is an independent, unofficial open-source project (MIT license). It is not affiliated with or endorsed by Locket Labs, Inc., distributes no proprietary binaries, and respects server-side checks such as App Check.',
    },
  },
  {
    q: {
      vi: 'Vì sao lần đầu phải tự thêm API key (BYOK)?',
      en: 'Why do I need to supply an API key (BYOK) on first launch?',
    },
    a: {
      vi: 'Để đảm bảo sạch bản quyền (clean-room), Keepframe tuyệt đối không nhúng sẵn API key bên thứ ba trong Git hay bộ cài. Bạn chỉ cần chọn gói cài Locket gốc (.apk/.xapk/.apkm/.ipa) 1 lần duy nhất — Rust quét 100% trên máy bạn, không upload lên bất kỳ server nào.',
      en: 'To remain strictly clean-room, Keepframe never bundles third-party API keys in Git or installers. Pick an unmodified official Locket package (.apk/.xapk/.apkm/.ipa) once — Rust scans it 100% locally with zero uploads.',
    },
  },
  {
    q: {
      vi: 'Dữ liệu tài khoản và tin nhắn của tôi có đi qua server trung gian không?',
      en: 'Does my account or chat traffic pass through a relay server?',
    },
    a: {
      vi: 'Hoàn toàn không. Keepframe kết nối trực tiếp HTTPS/WSS từ máy bạn tới hạ tầng Firebase / Locket. Zero relay, zero analytics, zero telemetry. Token được mã hoá tại máy bằng DPAPI (Windows), Secret Service (Linux) hoặc AES-256-GCM gắn thiết bị (macOS).',
      en: 'Never. Keepframe connects directly over HTTPS/WSS from your machine to Firebase/Locket endpoints with zero relay servers, zero analytics, and zero telemetry. Tokens stay encrypted locally via DPAPI, Secret Service, or device-bound AES-256-GCM.',
    },
  },
  {
    q: {
      vi: 'Windows SmartScreen hoặc macOS Gatekeeper cảnh báo thì sao?',
      en: 'What about Windows SmartScreen or macOS Gatekeeper warnings?',
    },
    a: {
      vi: 'Do là dự án mã nguồn mở $0 chưa mua chứng chỉ ký số trả phí hàng năm, hệ điều hành sẽ hỏi xác nhận 1 lần đầu. Bạn có thể đối chiếu mã SHA-256 trực tiếp trên trang Download với GitHub Actions release trước khi mở.',
      en: 'Because this is a free open-source release without paid code-signing certificates, your OS asks for one-time confirmation on first launch. Verify every download against SHA256SUMS.txt on GitHub Releases before launching.',
    },
  },
  {
    q: {
      vi: 'Khi có phiên bản mới, tôi có phải tải lại thủ công không?',
      en: 'Do I have to manually re-download updates?',
    },
    a: {
      vi: 'Không cần. Keepframe tích hợp sẵn Auto-Updater tự kiểm tra GitHub Releases, đối chiếu chữ ký băm SHA256SUMS.txt rồi nâng cấp ngay trong ứng dụng. API key và lịch sử đăng nhập được giữ nguyên hoàn toàn.',
      en: 'No. Keepframe includes an in-app auto-updater that verifies SHA256SUMS.txt before upgrading seamlessly across Windows, macOS, and Linux AppImage while keeping your BYOK config and session intact.',
    },
  },
];

export const KEYBOARD_SHORTCUTS = [
  { keys: ['Ctrl / ⌘', 'K'], action: { vi: 'Mở Command Palette tìm nhanh', en: 'Open Command Palette' } },
  { keys: ['Ctrl / ⌘', '1–6'], action: { vi: 'Chuyển nhanh giữa 6 tab chính', en: 'Jump between the 6 main tabs' } },
  { keys: ['Esc'], action: { vi: 'Đóng Lightbox / thoát Edit Mode Widget', en: 'Close Lightbox / exit Widget Edit Mode' } },
  { keys: ['Scroll'], action: { vi: 'Lướt nhanh khoảnh khắc ngay trên Widget', en: 'Cycle moments directly on the Widget' } },
  { keys: ['?'], action: { vi: 'Mở bảng phím tắt nhanh', en: 'Toggle shortcuts overlay' } },
];

