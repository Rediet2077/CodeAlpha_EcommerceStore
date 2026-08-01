// Returns the correct base URL for product images.
// In Docker (production), nginx proxies /photos/* to the backend.
// In dev, images are served directly from localhost:5000.
const IMAGE_BASE = process.env.NODE_ENV === 'production'
  ? ''
  : 'http://localhost:5000';

export function imgUrl(path) {
  if (!path) return '';
  // path is already like /photos/photo_xxx.jpg
  return `${IMAGE_BASE}${path}`;
}
