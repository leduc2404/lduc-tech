export type PlatformFamily = 'windows' | 'macos' | 'linux';
export type DetectedTarget = 'windows-exe' | 'macos-arm64' | 'macos-x64' | 'linux-deb' | 'unknown';

export interface PlatformDetection {
  family: PlatformFamily;
  target: DetectedTarget;
  labelVi: string;
  labelEn: string;
  archHint?: string;
}

interface NavigatorUAData {
  platform?: string;
  architecture?: string;
  getHighEntropyValues?: (hints: string[]) => Promise<{ architecture?: string; platform?: string }>;
}

export function detectPlatformSync(): PlatformDetection {
  if (typeof navigator === 'undefined') {
    return {
      family: 'windows',
      target: 'windows-exe',
      labelVi: 'Windows 10/11 (x64)',
      labelEn: 'Windows 10/11 (x64)',
    };
  }

  const nav = navigator as Navigator & { userAgentData?: NavigatorUAData };
  const ua = navigator.userAgent.toLowerCase();
  const plat = (nav.userAgentData?.platform || navigator.platform || '').toLowerCase();

  if (plat.includes('win') || ua.includes('windows')) {
    return {
      family: 'windows',
      target: 'windows-exe',
      labelVi: 'Windows 10/11 (x64)',
      labelEn: 'Windows 10/11 (x64)',
    };
  }

  if (plat.includes('mac') || ua.includes('macintosh') || ua.includes('mac os x')) {
    let isArm = true;
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl');
      if (gl) {
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        if (ext) {
          const renderer = String(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL)).toLowerCase();
          if (renderer.includes('intel') || renderer.includes('radeon') || renderer.includes('amd')) {
            isArm = false;
          }
        }
      }
    } catch {
      isArm = true;
    }

    return isArm
      ? {
          family: 'macos',
          target: 'macos-arm64',
          labelVi: 'macOS (Apple Silicon)',
          labelEn: 'macOS (Apple Silicon)',
          archHint: 'arm64',
        }
      : {
          family: 'macos',
          target: 'macos-x64',
          labelVi: 'macOS (Intel x64)',
          labelEn: 'macOS (Intel x64)',
          archHint: 'x64',
        };
  }

  if (plat.includes('linux') || ua.includes('linux') || ua.includes('ubuntu')) {
    return {
      family: 'linux',
      target: 'linux-deb',
      labelVi: 'Ubuntu / Linux (x64)',
      labelEn: 'Ubuntu / Linux (x64)',
    };
  }

  return {
    family: 'windows',
    target: 'unknown',
    labelVi: 'Windows / macOS / Ubuntu',
    labelEn: 'Windows / macOS / Ubuntu',
  };
}

export async function detectPlatformHighEntropy(): Promise<PlatformDetection> {
  const base = detectPlatformSync();
  if (typeof navigator === 'undefined') return base;
  const nav = navigator as Navigator & { userAgentData?: NavigatorUAData };
  if (base.family === 'macos' && nav.userAgentData?.getHighEntropyValues) {
    try {
      const entropy = await nav.userAgentData.getHighEntropyValues(['architecture']);
      if (entropy.architecture === 'x86') {
        return {
          family: 'macos',
          target: 'macos-x64',
          labelVi: 'macOS (Intel x64)',
          labelEn: 'macOS (Intel x64)',
          archHint: 'x64',
        };
      }
      if (entropy.architecture === 'arm') {
        return {
          family: 'macos',
          target: 'macos-arm64',
          labelVi: 'macOS (Apple Silicon)',
          labelEn: 'macOS (Apple Silicon)',
          archHint: 'arm64',
        };
      }
    } catch {
      return base;
    }
  }
  return base;
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '—';
  const mb = bytes / (1024 * 1024);
  if (mb >= 10) return `${mb.toFixed(1)} MB`;
  if (mb >= 1) return `${mb.toFixed(1)} MB`;
  return `${Math.round(bytes / 1024)} kB`;
}

export function formatRelativeDate(iso: string, lang: 'vi' | 'en'): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(lang === 'vi' ? 'vi-VN' : 'en-US', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

