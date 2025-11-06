/**
 * URL Helper Utilities for Lackawanna County Golf Carts
 * Converts relative URLs to absolute URLs for SEO purposes (canonical URLs, Open Graph, Schema.org)
 * while maintaining relative URLs for client-side navigation
 */

const BASE_URL = 'https://lackawannagolfcarts.com';

/**
 * Converts a relative URL path to an absolute URL
 * @param path - Relative path (e.g., "/about" or "/attached_assets/image.png")
 * @returns Absolute URL (e.g., "https://lackawannagolfcarts.com/about")
 */
export function getAbsoluteUrl(path: string): string {
  // If already absolute, return as-is
  if (path.startsWith('http://') || path.startsWith('https://')) {
    return path;
  }
  
  // If it's a special protocol (mailto, tel, javascript, data), return as-is
  if (path.startsWith('mailto:') || path.startsWith('tel:') || 
      path.startsWith('javascript:') || path.startsWith('data:')) {
    return path;
  }
  
  // Handle empty or anchor-only URLs
  if (path === '' || path === '#' || path.startsWith('#')) {
    return path;
  }
  
  // Ensure path starts with /
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  
  return `${BASE_URL}${normalizedPath}`;
}

/**
 * Converts a relative path to an absolute canonical URL for SEO
 * @param path - Relative path (e.g., "/about")
 * @returns Absolute canonical URL (e.g., "https://lackawannagolfcarts.com/about")
 */
export function getCanonicalUrl(path: string): string {
  return getAbsoluteUrl(path);
}

/**
 * Converts a relative image path to an absolute URL for Open Graph and Twitter Cards
 * @param imagePath - Relative image path (e.g., "/attached_assets/image.png")
 * @returns Absolute image URL (e.g., "https://lackawannagolfcarts.com/attached_assets/image.png")
 */
export function getOgImageUrl(imagePath: string): string {
  return getAbsoluteUrl(imagePath);
}

/**
 * Gets the absolute URL for the current page (for use in schema markup)
 * @param path - Relative path
 * @returns Absolute URL
 */
export function getSchemaUrl(path: string): string {
  return getAbsoluteUrl(path);
}

/**
 * Constructs an absolute URL with query parameters
 * @param path - Relative path
 * @param params - Query parameters as object
 * @returns Absolute URL with query string
 */
export function getAbsoluteUrlWithParams(path: string, params: Record<string, string>): string {
  const baseUrl = getAbsoluteUrl(path);
  const queryString = new URLSearchParams(params).toString();
  return queryString ? `${baseUrl}?${queryString}` : baseUrl;
}

/**
 * Gets the base URL for the site
 * @returns Base URL (https://lackawannagolfcarts.com)
 */
export function getBaseUrl(): string {
  return BASE_URL;
}
