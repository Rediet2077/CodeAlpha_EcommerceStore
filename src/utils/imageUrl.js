// In production set REACT_APP_API_URL to your deployed backend URL
// In dev images are served from localhost:5000
const IMAGE_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

export function imgUrl(path) {
  if (!path) return '';
  return `${IMAGE_BASE}${path}`;
}
