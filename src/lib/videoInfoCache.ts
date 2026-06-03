/**
 * Client-side in-memory cache for video info.
 * Lives for the browser session — same URL returns instantly without hitting the server.
 */

const SESSION_TTL = 30 * 60 * 1000; // 30 minutes (matches Redis TTL)

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

class VideoInfoCache {
  private store = new Map<string, CacheEntry<any>>();

  /** Normalize URL to a stable key (strip tracking params) */
  private key(url: string): string {
    try {
      const u = new URL(url);
      const KEEP = ["v", "id", "video_id"];
      const cleaned = new URLSearchParams();
      for (const k of KEEP) {
        if (u.searchParams.has(k)) cleaned.set(k, u.searchParams.get(k)!);
      }
      return `${u.hostname}${u.pathname}${cleaned.toString() ? "?" + cleaned.toString() : ""}`;
    } catch {
      return url;
    }
  }

  get(url: string) {
    const k = this.key(url);
    const entry = this.store.get(k);
    if (!entry) return null;
    if (Date.now() > entry.expiresAt) {
      this.store.delete(k);
      return null;
    }
    return entry.data;
  }

  set(url: string, data: any) {
    this.store.set(this.key(url), {
      data,
      expiresAt: Date.now() + SESSION_TTL,
    });
  }

  has(url: string) {
    return this.get(url) !== null;
  }

  clear() {
    this.store.clear();
  }

  get size() {
    return this.store.size;
  }
}

export const videoInfoCache = new VideoInfoCache();
