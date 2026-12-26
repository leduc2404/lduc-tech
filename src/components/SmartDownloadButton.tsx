import React, { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Download } from 'lucide-react';
import type { Lang } from '@/data/keepframe';
import { localizePath } from '@/data/ui';
import {
  detectPlatformHighEntropy,
  detectPlatformSync,
  formatBytes,
  type PlatformDetection,
} from '@/lib/platform';
import { useKeepframeRelease } from '@/lib/useKeepframeRelease';
import { AppleIcon, LinuxIcon, WindowsIcon } from './PlatformIcons';

interface SmartDownloadButtonProps {
  lang: Lang;
  variant?: 'hero' | 'compact';
}

export default function SmartDownloadButton({ lang, variant = 'hero' }: SmartDownloadButtonProps) {
  const release = useKeepframeRelease();
  const [detected, setDetected] = useState<PlatformDetection>(() => ({
    family: 'windows',
    target: 'windows-exe',
    labelVi: 'Windows 10/11',
    labelEn: 'Windows 10/11',
  }));
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDetected(detectPlatformSync());
    detectPlatformHighEntropy().then((res) => setDetected(res));
  }, []);

  const primaryAsset =
    release.installers.find((a) => {
      if (detected.target === 'macos-arm64') return a.id === 'macos-arm64';
      if (detected.target === 'macos-x64') return a.id === 'macos-x64';
      if (detected.target === 'linux-deb') return a.id === 'linux-deb';
      return a.id === 'windows-exe';
    }) ?? release.installers[0];

  const OsIcon =
    detected.family === 'macos'
      ? AppleIcon
      : detected.family === 'linux'
        ? LinuxIcon
        : WindowsIcon;

  const friendlyOs =
    detected.family === 'macos'
      ? 'MacBook / macOS'
      : detected.family === 'linux'
        ? 'Ubuntu'
        : 'Windows';

  if (variant === 'compact') {
    return (
      <a
        href={primaryAsset.url}
        rel="noopener noreferrer"
        className="btn-primary inline-flex h-11 items-center justify-center gap-2 rounded-full px-6 text-sm font-bold"
      >
        <OsIcon className="h-4 w-4" />
        <span>
          {lang === 'vi' ? `Tải cho ${friendlyOs}` : `Download for ${friendlyOs}`}
        </span>
      </a>
    );
  }

  return (
    <div className="flex flex-col items-start gap-3">
      <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
        <a
          href={primaryAsset.url}
          rel="noopener noreferrer"
          className="btn-primary group inline-flex h-14 items-center justify-center gap-3 rounded-full px-7 text-[15px] font-bold"
        >
          <OsIcon className="h-5 w-5 shrink-0" />
          <span className="flex flex-col items-start leading-tight">
            <span>
              {lang === 'vi'
                ? mounted
                  ? `Tải miễn phí cho ${friendlyOs}`
                  : 'Tải Keepframe miễn phí'
                : mounted
                  ? `Download Free for ${friendlyOs}`
                  : 'Download Keepframe Free'}
            </span>
            <span className="text-[11px] font-medium opacity-80">
              {mounted
                ? `Bản ${release.version} · Nhẹ chỉ ${formatBytes(primaryAsset.sizeBytes)}`
                : `v${release.version} · Windows, Mac & Ubuntu`}
            </span>
          </span>
          <Download className="ml-1 h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5" />
        </a>

        <a
          href={localizePath('/download/keepframe', lang)}
          className="btn-secondary inline-flex h-14 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold"
        >
          <span>{lang === 'vi' ? 'Chọn máy khác' : 'All platforms'}</span>
          <ArrowRight className="h-4 w-4" />
        </a>
      </div>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pl-1 text-xs text-muted">
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-3.5 w-3.5 text-ok" />
          <span>
            {lang === 'vi' ? 'Miễn phí · Không quảng cáo · Riêng tư' : 'Free · Zero ads · Private'}
          </span>
        </span>
        <a
          href={localizePath('/docs/keepframe', lang)}
          className="inline-flex items-center gap-1.5 font-medium text-amber transition-opacity hover:opacity-80"
        >
          <BookOpen className="h-3.5 w-3.5" />
          <span>
            {lang === 'vi' ? 'Xem hướng dẫn cài cho máy Mac' : 'macOS step-by-step guide'}
          </span>
        </a>
      </div>
    </div>
  );
}
