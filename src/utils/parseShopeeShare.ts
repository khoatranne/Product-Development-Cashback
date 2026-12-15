import { SHOPEE_PRODUCTS } from '../data/mockData';
import { ShopeeProduct } from '../types';

export function parseShopeeShareText(
  rawInput: string,
  clipboardProduct?: ShopeeProduct | null
): ShopeeProduct {
  const trimmed = rawInput.trim();

  // Extract URL if present inside share text
  const urlMatch = trimmed.match(/https?:\/\/[^\s]+/i);
  const extractedUrl = urlMatch ? urlMatch[0].replace(/[),.!?]+$/, '') : '';
  const candidateUrl =
    extractedUrl || (trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);

  // Exact match with existing clipboard product
  if (
    clipboardProduct &&
    (trimmed === clipboardProduct.shortUrl ||
      (extractedUrl && extractedUrl === clipboardProduct.shortUrl))
  ) {
    return clipboardProduct;
  }

  // Exact match with mock catalog
  const catalogMatch = SHOPEE_PRODUCTS.find(
    (p) => p.shortUrl === trimmed || (extractedUrl && p.shortUrl === extractedUrl)
  );
  if (catalogMatch) {
    return catalogMatch;
  }

  // 1) Parse full Shopee share message:
  // "Cơ hội sở hữu <TITLE> với giá chỉ <PRICE>₫! Mua ngay trên Shopee! <URL>"
  const shareMatch = trimmed.match(
    /^(?:Cơ hội sở hữu\s+)?(.+?)\s+với giá chỉ\s+([\d.,]+)\s*[₫đ]/i
  );
  if (shareMatch) {
    const title = shareMatch[1].trim();
    const numericPrice = parseInt(shareMatch[2].replace(/[^\d]/g, ''), 10);
    const price = Number.isFinite(numericPrice) && numericPrice > 0 ? numericPrice : 250000;
    const cashbackAmount = Math.max(1000, Math.round((price * 0.025) / 500) * 500);
    return {
      ...SHOPEE_PRODUCTS[1],
      id: `shopee-share-${Date.now()}`,
      title,
      shortTitle: title.length > 42 ? `${title.slice(0, 39)}...` : title,
      price,
      originalPrice: Math.round(price * 1.15),
      cashbackAmount,
      location: 'TP. Hồ Chí Minh',
      shortUrl: candidateUrl,
    };
  }

  // 2) Known test short link
  if (trimmed.includes('nDXpavaT')) {
    return {
      ...SHOPEE_PRODUCTS[1],
      id: 'shopee-ndx',
      title: 'Sản phẩm Shopee (vn.shp.ee/nDXpavaT)',
      shortTitle: 'Sản phẩm Shopee (nDXpavaT)',
      price: 249000,
      originalPrice: 299000,
      cashbackAmount: 6225,
      location: 'Nước ngoài',
      shortUrl: candidateUrl,
    };
  }

  // 3) Full Shopee product URL slug: https://shopee.vn/<slug>-i.<shop>.<item>
  try {
    const u = new URL(candidateUrl);
    const slugMatch = u.pathname.match(/^\/(.+?)-i\.\d+\.\d+/);
    if (slugMatch?.[1]) {
      const title = decodeURIComponent(slugMatch[1]).replace(/-/g, ' ');
      return {
        ...SHOPEE_PRODUCTS[1],
        id: `shopee-${Date.now()}`,
        title,
        shortTitle: title.slice(0, 36),
        price: 320000,
        originalPrice: 390000,
        cashbackAmount: 8000,
        shortUrl: candidateUrl,
      };
    }
  } catch {
    // Fallback below
  }

  return {
    ...SHOPEE_PRODUCTS[1],
    shortUrl: candidateUrl || SHOPEE_PRODUCTS[1].shortUrl,
  };
}
