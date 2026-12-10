// In production set REACT_APP_API_URL to your deployed backend URL
// In dev images are served from localhost:5000
import { API_ORIGIN } from '../config';
const IMAGE_BASE = API_ORIGIN;

export function imgUrl(path) {
  if (!path) return '';
  return `${IMAGE_BASE}${path}`;
}
