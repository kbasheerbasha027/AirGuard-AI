/**
 * Production API Client Configuration
 * 
 * Supports both:
 * 1. Monolithic / Local development: Uses relative URL '/api' (proxied by Vite or served directly)
 * 2. Decoupled Production (e.g. Vercel Frontend + Render Backend):
 *    Uses VITE_API_URL environment variable (e.g. 'https://airguard-ai-api.onrender.com')
 */

const RAW_API_URL = (import.meta.env.VITE_API_URL as string) || '';

// Clean trailing slashes if present
export const API_BASE_URL = RAW_API_URL.replace(/\/+$/, '');

/**
 * Returns full production API endpoint URL
 * @param path relative API path, e.g. '/api/ai/chat'
 */
export function apiUrl(path: string): string {
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  if (!API_BASE_URL) {
    return cleanPath; // Relative path for local dev or same-domain deployment
  }
  return `${API_BASE_URL}${cleanPath}`;
}
