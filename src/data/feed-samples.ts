/**
 * Dữ liệu mẫu cho bản xem trước cửa sổ chính Keepframe (AppShell + FeedView).
 * 👉 Muốn thay ảnh gốc: ghi đè file trong `public/keepframe/samples/` hoặc sửa `imageUrl` bên dưới.
 */

export interface PreviewFriend {
  uid: string;
  name: string;
  avatarUrl?: string;
  initial?: string;
  ringColor?: string;
}

export interface PreviewMoment {
  id: string;
  bucket: 'today' | 'yesterday' | 'week';
  authorUid: string;
  authorName: string;
  caption: string;
  relativeTime: { vi: string; en: string };
  imageUrl: string;
}

export const PREVIEW_FRIENDS: PreviewFriend[] = [
  { uid: 'minh-anh', name: 'Minh Anh', avatarUrl: '/keepframe/samples/sample-1.jpg' },
  { uid: 'thao-vy', name: 'Thảo Vy', avatarUrl: '/keepframe/samples/sample-2.jpg' },
  { uid: 'gia-han', name: 'Gia Hân', avatarUrl: '/keepframe/samples/feed-5.jpg' },
  { uid: 'nam', name: 'Nam', initial: 'N' },
  { uid: 'khanh-van', name: 'Khánh Vân', avatarUrl: '/keepframe/samples/feed-6.jpg' },
  { uid: 'binh-an', name: 'Bình An', avatarUrl: '/keepframe/samples/sample-3.jpg' },
  { uid: 'tu-anh', name: 'Tú Anh', avatarUrl: '/keepframe/samples/feed-8.jpg' },
  { uid: 'hoang-long', name: 'Hoàng Long', avatarUrl: '/keepframe/samples/feed-7.jpg' },
  { uid: 'ha-my', name: 'Hà My', initial: 'H' },
  { uid: 'bao-ngoc', name: 'Bảo Ngọc', avatarUrl: '/keepframe/samples/feed-9.jpg' },
  { uid: 'le-duc', name: 'Lê Đức', avatarUrl: '/avatar.png' },
];

export const PREVIEW_MOMENTS: PreviewMoment[] = [
  {
    id: 'p1',
    bucket: 'today',
    authorUid: 'minh-anh',
    authorName: 'Minh Anh',
    caption: 'Matcha chiều nắng xinh',
    relativeTime: { vi: '12 phút', en: '12m' },
    imageUrl: '/keepframe/samples/sample-1.jpg',
  },
  {
    id: 'p2',
    bucket: 'today',
    authorUid: 'thao-vy',
    authorName: 'Thảo Vy',
    caption: 'Hoàng hôn dịu thật sự',
    relativeTime: { vi: '45 phút', en: '45m' },
    imageUrl: '/keepframe/samples/sample-2.jpg',
  },
  {
    id: 'p3',
    bucket: 'yesterday',
    authorUid: 'khanh-van',
    authorName: 'Khánh Vân',
    caption: 'Sáng sương trên đồi thông',
    relativeTime: { vi: '1 ngày', en: '1d' },
    imageUrl: '/keepframe/samples/feed-6.jpg',
  },
  {
    id: 'p4',
    bucket: 'week',
    authorUid: 'gia-han',
    authorName: 'Gia Hân',
    caption: 'Sữa dâu tự pha nè',
    relativeTime: { vi: '2 ngày', en: '2d' },
    imageUrl: '/keepframe/samples/feed-5.jpg',
  },
  {
    id: 'p5',
    bucket: 'week',
    authorUid: 'binh-an',
    authorName: 'Bình An',
    caption: 'Ngủ quên trời đất luôn',
    relativeTime: { vi: '3 ngày', en: '3d' },
    imageUrl: '/keepframe/samples/sample-3.jpg',
  },
  {
    id: 'p6',
    bucket: 'week',
    authorUid: 'tu-anh',
    authorName: 'Tú Anh',
    caption: 'Tô ramen ấm bụng',
    relativeTime: { vi: '3 ngày', en: '3d' },
    imageUrl: '/keepframe/samples/feed-8.jpg',
  },
  {
    id: 'p7',
    bucket: 'week',
    authorUid: 'hoang-long',
    authorName: 'Hoàng Long',
    caption: 'Góc làm việc ban đêm',
    relativeTime: { vi: '4 ngày', en: '4d' },
    imageUrl: '/keepframe/samples/feed-7.jpg',
  },
  {
    id: 'p8',
    bucket: 'week',
    authorUid: 'bao-ngoc',
    authorName: 'Bảo Ngọc',
    caption: 'Chiều mưa kẹt xe nhẹ',
    relativeTime: { vi: '5 ngày', en: '5d' },
    imageUrl: '/keepframe/samples/feed-9.jpg',
  },
  {
    id: 'p9',
    bucket: 'week',
    authorUid: 'minh-anh',
    authorName: 'Minh Anh',
    caption: 'Chiều dạo phố đầy nắng',
    relativeTime: { vi: '5 ngày', en: '5d' },
    imageUrl: '/keepframe/samples/feed-4.jpg',
  },
];

