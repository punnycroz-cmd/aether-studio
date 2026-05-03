import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { GalleryItem } from './types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function getThumb(item: GalleryItem): string | null {
  if (item.first_thumbnail) return item.first_thumbnail;
  const imgs = item.images ?? [];
  const visible = imgs.find(img => img.status !== 'hidden' && img.status !== 'deleting');
  if (visible) return visible.thumbnail_url ?? visible.r2_url ?? visible.url ?? null;
  return item.result?.image_urls?.[0] ?? null;
}

export function timeAgo(iso?: string): string {
  if (!iso) return '';
  const ms = Date.now() - new Date(iso).getTime();
  const m = Math.floor(ms / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m}m ago`;
  const h = Math.floor(m / 60);
  if (h < 24) return `${h}h ago`;
  return `${Math.floor(h / 24)}d ago`;
}
