import type { WidgetOverlay } from '@/components/keepframe-widget/OverlayPill';

/**
 * Ảnh & dữ liệu mẫu cho Keepframe Widget 2.0 trên trang chủ.
 * 👉 Muốn thay ảnh gốc: chỉ cần ghi đè file trong `public/keepframe/samples/`
 *    (sample-1.jpg, sample-2.jpg, sample-3.jpg) hoặc đổi đường dẫn `imageUrl` bên dưới!
 */

export interface SampleFriend {
  uid: string;
  displayName: string;
  username: string;
  avatarColor: string;
  avatarUrl?: string;
}

export interface SampleMoment {
  momentUid: string;
  userUid: string;
  authorName: string;
  authorAvatar?: string;
  authorColor: string;
  imageUrl: string;
  createdAtLabel: { vi: string; en: string };
  caption: string;
  overlays: WidgetOverlay[];
}

export const SAMPLE_FRIENDS: SampleFriend[] = [
  {
    uid: 'minh-anh',
    displayName: 'Minh Anh',
    username: 'minhanh',
    avatarColor: '#f59e0b',
  },
  {
    uid: 'thao-vy',
    displayName: 'Thảo Vy',
    username: 'thaovy',
    avatarColor: '#10b981',
  },
  {
    uid: 'le-duc',
    displayName: 'Lê Đức',
    username: 'leduc2404',
    avatarColor: '#3b82f6',
    avatarUrl: '/avatar.png',
  },
];

export const SAMPLE_MOMENTS: SampleMoment[] = [
  {
    momentUid: 'sample-1',
    userUid: 'minh-anh',
    authorName: 'Minh Anh',
    authorColor: '#f59e0b',
    imageUrl: '/keepframe/samples/sample-1.jpg',
    createdAtLabel: { vi: '12 phút', en: '12m' },
    caption: 'Matcha chiều nắng xinh quá',
    overlays: [
      {
        overlayId: 'caption:standard',
        overlayType: 'caption',
        text: 'Matcha chiều nắng xinh quá',
        raw: {
          data: {
            text: 'Matcha chiều nắng xinh quá',
            text_color: '#FFFFFF',
            icon: { type: 'emoji', data: '🍵' },
            background: { colors: ['#1f7a4c', '#155e3b'] },
          },
        },
      },
    ],
  },
  {
    momentUid: 'sample-2',
    userUid: 'thao-vy',
    authorName: 'Thảo Vy',
    authorColor: '#10b981',
    imageUrl: '/keepframe/samples/sample-2.jpg',
    createdAtLabel: { vi: '45 phút', en: '45m' },
    caption: 'Hoàng hôn hôm nay dịu thật sự',
    overlays: [
      {
        overlayId: 'caption:location',
        overlayType: 'caption',
        text: 'Hoàng hôn hôm nay dịu thật sự',
        raw: {
          data: {
            text: 'Hoàng hôn hôm nay dịu thật sự',
            text_color: '#FFFFFF',
            icon: { type: 'emoji', data: '🌅' },
            background: { colors: ['#b45309', '#7c2d12'] },
          },
        },
      },
    ],
  },
  {
    momentUid: 'sample-3',
    userUid: 'le-duc',
    authorName: 'Lê Đức',
    authorAvatar: '/avatar.png',
    authorColor: '#3b82f6',
    imageUrl: '/keepframe/samples/sample-3.jpg',
    createdAtLabel: { vi: '2 giờ', en: '2h' },
    caption: 'Ngủ quên trời đất luôn',
    overlays: [
      {
        overlayId: 'caption:standard',
        overlayType: 'caption',
        text: 'Ngủ quên trời đất luôn',
        raw: {
          data: {
            text: 'Ngủ quên trời đất luôn',
            text_color: '#FAF9F6',
            icon: { type: 'emoji', data: '🐾' },
            background: { colors: ['#1e1e26', '#111116'] },
          },
        },
      },
    ],
  },
];

