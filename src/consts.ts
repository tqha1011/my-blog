/** Mọi thứ cần sửa để biến blog thành của bạn đều nằm ở đây. */
export const SITE = {
  /** Đổi thành địa chỉ thật sau khi deploy (dùng cho canonical, RSS, sitemap, ảnh OG). */
  url: 'https://my-blog.pages.dev',
  title: '~/blog',
  description: 'Ghi chép về lập trình, viết bằng tiếng Việt.',
  author: 'Tran Quang Ha',
  lang: 'vi',
  /** Điền 'https://github.com/ten-ban' để hiện liên kết GitHub. */
  github: 'https://github.com/tqha1011',
};

/** Liên kết hiện ở chân trang, ví dụ { label: 'GitHub', href: 'https://github.com/ten-ban' }. */
export const SOCIAL: { label: string; href: string }[] = [];

/**
 * Lấy bốn giá trị này tại https://giscus.app sau khi bật GitHub Discussions.
 * Để trống `repoId` hoặc `categoryId` thì phần bình luận được ẩn.
 */
export const GISCUS = {
  repo: '', // 'ten-ban/ten-repo'
  repoId: '',
  category: 'Announcements',
  categoryId: '',
};

/** Menu đầu trang. `icon` (bộ Lucide) hiện trong menu trên màn nhỏ. */
export const NAV = [
  { label: 'Bài viết', href: '/blog/', icon: 'book-open' },
  { label: 'Chủ đề', href: '/tags/', icon: 'tag' },
  { label: 'Lưu trữ', href: '/archive/', icon: 'calendar' },
  { label: 'Dự án', href: '/projects/', icon: 'folder' },
  { label: 'Giới thiệu', href: '/about/', icon: 'user' },
];
