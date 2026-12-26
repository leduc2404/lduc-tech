import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  Coffee,
  ExternalLink,
  Heart,
  Landmark,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { Lang } from '@/data/keepframe';
import {
  buildVietQrUrl,
  COFFEE_TIERS,
  formatVnd,
  SPONSOR_BANK,
  SPONSOR_CRYPTO,
  SPONSOR_GITHUB,
} from '@/data/sponsor';
import CopyButton from './CopyButton';
import { GitHubIcon } from './PlatformIcons';

type SponsorTab = 'bank' | 'github' | 'crypto';

export default function SponsorPanel({ lang }: { lang: Lang }) {
  const [tab, setTab] = useState<SponsorTab>('bank');
  const [selectedAmount, setSelectedAmount] = useState<number>(50000);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [note, setNote] = useState<string>(SPONSOR_BANK.defaultNote);

  const effectiveAmount =
    selectedAmount === 0
      ? Number(customAmount.replace(/\D/g, '')) || 0
      : selectedAmount;

  const cleanNote = (note.trim() || SPONSOR_BANK.defaultNote).slice(0, 50);
  const qrUrl = buildVietQrUrl(effectiveAmount, cleanNote);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber-soft px-3.5 py-1 text-xs font-bold text-amber">
          <Coffee className="h-3.5 w-3.5" />
          {lang === 'vi' ? 'Ủng hộ dự án' : 'Support the project'}
        </span>

        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink sm:text-5xl">
          {lang === 'vi' ? (
            <>
              Mời mình một <span className="text-amber">ly cà phê</span> nhé
            </>
          ) : (
            <>
              Buy me a <span className="text-amber">coffee</span>
            </>
          )}
        </h1>

        <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {lang === 'vi'
            ? 'Keepframe và mọi ứng dụng trên lduc.tech luôn miễn phí, không quảng cáo. Sự ủng hộ của bạn giúp duy trì tên miền và phát triển thêm tính năng mới!'
            : 'Keepframe and every app on lduc.tech stay free and ad-free. Your support helps cover domain costs and fuels new updates!'}
        </p>
      </div>

      <div className="surface-card mt-10 overflow-hidden rounded-[34px] p-5 shadow-[var(--shadow-float)] sm:p-8">
        {/* 3 Payment Method Tabs */}
        <div
          className="mx-auto flex max-w-xl flex-wrap gap-1.5 rounded-3xl border border-line bg-elevated/80 p-1.5 sm:rounded-full"
          role="tablist"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'bank'}
            onClick={() => setTab('bank')}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all ${
              tab === 'bank'
                ? 'bg-cta text-cta-ink shadow-sm'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Landmark className="h-4 w-4" />
            <span>VietQR (VN)</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'github'}
            onClick={() => setTab('github')}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all ${
              tab === 'github'
                ? 'bg-cta text-cta-ink shadow-sm'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Heart className="h-4 w-4" />
            <span>GitHub Sponsors</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'crypto'}
            onClick={() => setTab('crypto')}
            className={`flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-all ${
              tab === 'crypto'
                ? 'bg-cta text-cta-ink shadow-sm'
                : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <Wallet className="h-4 w-4" />
            <span>Crypto</span>
          </button>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'bank' && (
            <motion.div
              key="bank"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="flex flex-col items-center md:col-span-5">
                <div className="overflow-hidden rounded-[26px] border border-line-strong bg-white p-3 shadow-md">
                  <img
                    src={qrUrl}
                    alt={`VietQR ${SPONSOR_BANK.bankName} ${SPONSOR_BANK.accountNumber}`}
                    className="h-auto w-60 rounded-xl sm:w-64"
                    loading="eager"
                  />
                </div>
                <p className="mt-3 text-center text-xs text-muted">
                  {lang === 'vi'
                    ? 'Quét bằng mọi app ngân hàng VN, MoMo hoặc ZaloPay'
                    : 'Scan with any Vietnamese banking app, MoMo, or ZaloPay'}
                </p>
                <a
                  href={qrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-amber hover:underline"
                >
                  <span>{lang === 'vi' ? 'Mở ảnh QR full' : 'Open full QR'}</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <div className="space-y-5 md:col-span-7">
                <div>
                  <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-muted">
                    {lang === 'vi' ? 'Chọn mức ủng hộ' : 'Choose an amount'}
                  </p>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                    {COFFEE_TIERS.map((tier) => {
                      const active = selectedAmount === tier.amount;
                      return (
                        <button
                          key={tier.amount}
                          type="button"
                          onClick={() => setSelectedAmount(tier.amount)}
                          className={`flex cursor-pointer flex-col items-center gap-1 rounded-2xl border px-3 py-3 text-center transition-all ${
                            active
                              ? 'border-amber bg-amber-soft shadow-sm'
                              : 'border-line bg-elevated/55 hover:border-line-strong hover:bg-elevated'
                          }`}
                        >
                          <span className="text-lg leading-none">{tier.emoji}</span>
                          <span className="text-xs font-bold text-ink">
                            {tier.amount > 0 ? formatVnd(tier.amount) : lang === 'vi' ? 'Tuỳ tâm' : 'Custom'}
                          </span>
                          <span className="text-[10px] text-muted">{tier.label[lang]}</span>
                        </button>
                      );
                    })}
                  </div>

                  {selectedAmount === 0 && (
                    <div className="mt-3">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={customAmount}
                        onChange={(e) => setCustomAmount(e.target.value)}
                        placeholder={
                          lang === 'vi'
                            ? 'Nhập số tiền VNĐ (để trống nếu muốn tự nhập trên app)'
                            : 'Enter amount in VND (optional)'
                        }
                        className="h-10 w-full rounded-xl border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-muted focus:border-amber focus:outline-none"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label htmlFor="sponsor-note" className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-muted">
                    {lang === 'vi' ? 'Lời nhắn kèm theo (tuỳ chọn)' : 'Transfer note (optional)'}
                  </label>
                  <input
                    id="sponsor-note"
                    type="text"
                    maxLength={50}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={SPONSOR_BANK.defaultNote}
                    className="h-10 w-full rounded-xl border border-line-strong bg-surface px-3.5 text-sm text-ink placeholder:text-muted focus:border-amber focus:outline-none"
                  />
                </div>

                <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-elevated/45">
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <span className="text-muted">{lang === 'vi' ? 'Ngân hàng' : 'Bank'}</span>
                    <span className="font-bold text-ink">{SPONSOR_BANK.bankName}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <span className="text-muted">{lang === 'vi' ? 'Số tài khoản' : 'Account no.'}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold tracking-wide text-ink">
                        {SPONSOR_BANK.accountNumber}
                      </span>
                      <CopyButton value={SPONSOR_BANK.accountNumber} label="Copy" copiedLabel={lang === 'vi' ? 'Đã chép' : 'Copied'} />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <span className="text-muted">{lang === 'vi' ? 'Chủ tài khoản' : 'Account name'}</span>
                    <span className="font-bold text-ink">{SPONSOR_BANK.accountName}</span>
                  </div>
                  <div className="flex items-center justify-between gap-3 px-4 py-3 text-sm">
                    <span className="text-muted">{lang === 'vi' ? 'Nội dung' : 'Note'}</span>
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="truncate font-mono text-xs font-medium text-ink">
                        {cleanNote}
                      </span>
                      <CopyButton value={cleanNote} label="Copy" copiedLabel={lang === 'vi' ? 'Đã chép' : 'Copied'} />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {tab === 'github' && (
            <motion.div
              key="github"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-8 flex flex-col items-center py-4 text-center"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/12 text-rose-500 ring-4 ring-rose-500/10">
                <Heart className="h-8 w-8 fill-rose-500" />
              </span>
              <h2 className="mt-5 text-2xl font-bold text-ink">
                {lang === 'vi' ? 'Ủng hộ qua GitHub Sponsors' : 'Sponsor via GitHub Sponsors'}
              </h2>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-secondary">
                {lang === 'vi'
                  ? 'Thanh toán quốc tế an toàn qua thẻ Visa / Mastercard / Apple Pay / Google Pay — chọn ủng hộ 1 lần hoặc hằng tháng, nhận ngay huy hiệu Sponsor trên GitHub!'
                  : 'Secure worldwide support via Visa, Mastercard, Apple Pay, or Google Pay — choose one-time or monthly and earn a Sponsor badge on GitHub!'}
              </p>

              <a
                href={SPONSOR_GITHUB.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary mt-6 inline-flex h-12 items-center gap-2.5 rounded-full px-7 text-sm font-bold"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>github.com/sponsors/{SPONSOR_GITHUB.handle}</span>
                <ExternalLink className="h-4 w-4" />
              </a>

              <p className="mt-3 text-xs text-muted">
                {lang === 'vi'
                  ? '0% phí nền tảng cho nhà phát triển cá nhân.'
                  : '0% platform fee for individual developers.'}
              </p>
            </motion.div>
          )}

          {tab === 'crypto' && (
            <motion.div
              key="crypto"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-8 grid gap-8 md:grid-cols-12 md:items-center"
            >
              <div className="flex flex-col items-center md:col-span-5">
                <div className="overflow-hidden rounded-[26px] border border-line-strong bg-white p-4 shadow-md">
                  <img
                    src={SPONSOR_CRYPTO.qrPath}
                    alt={`Crypto QR ${SPONSOR_CRYPTO.network}`}
                    width="220"
                    height="220"
                    className="h-52 w-52 sm:h-56 sm:w-56"
                  />
                </div>
                <p className="mt-3 text-center text-xs font-semibold text-ink-secondary">
                  {SPONSOR_CRYPTO.network}
                </p>
                <p className="mt-0.5 text-center text-[11px] text-muted">
                  {SPONSOR_CRYPTO.tokens}
                </p>
              </div>

              <div className="space-y-5 md:col-span-7">
                <div className="flex items-start gap-3 rounded-2xl border border-amber/35 bg-peach p-4">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber" />
                  <p className="text-xs leading-relaxed text-ink-secondary sm:text-sm">
                    {lang === 'vi' ? (
                      <>
                        <strong>Lưu ý mạng chuyển:</strong> Đây là ví nạp sàn Binance. Vui lòng chọn đúng mạng{' '}
                        <strong className="text-ink">BNB Smart Chain (BEP20)</strong> trước khi chuyển để đảm bảo nhận được ngay và không thất lạc tài sản.
                      </>
                    ) : (
                      <>
                        <strong>Network notice:</strong> This is a Binance deposit address. Please select{' '}
                        <strong className="text-ink">BNB Smart Chain (BEP20)</strong> before sending to ensure safe, instant delivery.
                      </>
                    )}
                  </p>
                </div>

                <div className="space-y-3 rounded-2xl border border-line bg-elevated/45 p-5">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-bold uppercase tracking-wider text-muted">
                      {lang === 'vi' ? 'Mạng hỗ trợ' : 'Network'}
                    </span>
                    <span className="rounded-full bg-amber-soft px-2.5 py-0.5 font-semibold text-amber">
                      {SPONSOR_CRYPTO.network}
                    </span>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                      {lang === 'vi' ? 'Địa chỉ ví' : 'Wallet Address'}
                    </p>
                    <div className="rounded-xl border border-line-strong bg-surface p-3 font-mono text-xs break-all text-ink select-all">
                      {SPONSOR_CRYPTO.address}
                    </div>
                  </div>

                  <CopyButton
                    value={SPONSOR_CRYPTO.address}
                    label={lang === 'vi' ? 'Sao chép địa chỉ ví' : 'Copy wallet address'}
                    copiedLabel={lang === 'vi' ? 'Đã sao chép ✓' : 'Copied ✓'}
                    className="btn-primary h-11 w-full justify-center rounded-full border-0 text-sm font-bold"
                  />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-[26px] border border-ok/25 bg-ok-soft/60 px-6 py-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-3">
          <Heart className="h-5 w-5 shrink-0 fill-rose-500 text-rose-500" />
          <p className="text-sm text-ink-secondary">
            {lang === 'vi'
              ? 'Cảm ơn bạn đã yêu quý Keepframe — tặng 1 ⭐ trên GitHub cũng là sự ủng hộ rất lớn rồi!'
              : 'Thank you for using Keepframe — even a GitHub ⭐ means the world!'}
          </p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-ok">
          <ShieldCheck className="h-4 w-4" />
          {lang === 'vi' ? '100% tự nguyện' : '100% optional'}
        </span>
      </div>
    </div>
  );
}
