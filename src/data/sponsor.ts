export const SPONSOR_BANK = {
  bankCode: 'TCB',
  bankName: 'Techcombank',
  accountNumber: '88888889889',
  accountName: 'Lê Thái Đức',
  accountNameAscii: 'LE THAI DUC',
  defaultNote: 'Ung ho Keepframe',
};

export const SPONSOR_GITHUB = {
  handle: 'leduc2404',
  url: 'https://github.com/sponsors/leduc2404',
};

export const SPONSOR_CRYPTO = {
  network: 'BNB Smart Chain (BEP20)',
  tokens: 'USDT · USDC · BNB',
  address: '0x4fcf3cc71e405d97065ad6bc4308a66aa664770e',
  qrPath: '/sponsor/bsc-qr.png',
};

export interface CoffeeTier {
  amount: number;
  emoji: string;
  label: { vi: string; en: string };
}

export const COFFEE_TIERS: CoffeeTier[] = [
  { amount: 25000, emoji: '☕', label: { vi: '1 ly cà phê', en: '1 coffee' } },
  { amount: 50000, emoji: '🥐', label: { vi: 'Cà phê & bánh', en: 'Coffee & pastry' } },
  { amount: 100000, emoji: '💛', label: { vi: 'Tiếp sức dự án', en: 'Fuel the project' } },
  { amount: 0, emoji: '✨', label: { vi: 'Tuỳ tâm', en: 'Any amount' } },
];

export function buildVietQrUrl(amount: number, note = SPONSOR_BANK.defaultNote): string {
  const params = new URLSearchParams();
  if (amount > 0) params.set('amount', String(Math.round(amount)));
  params.set('addInfo', note);
  params.set('accountName', SPONSOR_BANK.accountNameAscii);
  return `https://img.vietqr.io/image/${SPONSOR_BANK.bankCode}-${SPONSOR_BANK.accountNumber}-compact2.png?${params.toString()}`;
}

export function formatVnd(amount: number): string {
  return new Intl.NumberFormat('vi-VN').format(amount) + 'đ';
}

