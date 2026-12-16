import { SHOPEE_PRODUCTS, formatVnd } from '../data/mockData';
import { ShopeeProduct } from '../types';

function computeEstimatedCashback(price: number): number {
  return Math.max(500, Math.round((price * 0.025) / 500) * 500);
}

export function parseShopeeShareText(
  rawInput: string,
  clipboardProduct?: ShopeeProduct | null
): ShopeeProduct {
  const trimmed = rawInput.trim();
  const normalizedText = trimmed
    .replace(/^['"]+|['"]+$/g, '')
    .replace(/\s+/g, ' ')
    .trim();

  // Extract URL if present inside share text
  const urlMatch = normalizedText.match(/https?:\/\/[^\s]+/i);
  const extractedUrl = urlMatch ? urlMatch[0].replace(/[),.!?]+$/, '') : '';
  const candidateUrl =
    extractedUrl ||
    (normalizedText.startsWith('http')
      ? normalizedText
      : `https://${normalizedText}`);

  // Exact match with existing clipboard product
  if (
    clipboardProduct &&
    (normalizedText === clipboardProduct.shortUrl ||
      (extractedUrl && extractedUrl === clipboardProduct.shortUrl))
  ) {
    return clipboardProduct;
  }

  // Exact match with mock catalog
  const catalogMatch = SHOPEE_PRODUCTS.find(
    (p) =>
      p.shortUrl === normalizedText ||
      (extractedUrl && p.shortUrl === extractedUrl)
  );
  if (catalogMatch) {
    return catalogMatch;
  }

  // 1) Parse Shopee share message:
  // "Cơ hội sở hữu <TITLE> với giá chỉ <PRICE>₫! Mua ngay trên Shopee! <URL>"
  const shareMatch = normalizedText.match(
    /^(?:Cơ hội sở hữu\s+)?(.+?)\s+(?:với giá chỉ|giá chỉ|chỉ)\s+(?:[₫đ]\s*)?([\d.,]+)\s*(?:[₫đ]|vnđ|vnd)?(?:\s*!|\s*Mua ngay|\s+https?:|$)/i
  );
  if (shareMatch) {
    const title = shareMatch[1].trim();
    const numericPrice = parseInt(shareMatch[2].replace(/[^\d]/g, ''), 10);
    const price =
      Number.isFinite(numericPrice) && numericPrice > 0 ? numericPrice : 250000;
    const cashbackAmount = computeEstimatedCashback(price);
    return {
      ...SHOPEE_PRODUCTS[1],
      id: `shopee-share-${Date.now()}`,
      title,
      shortTitle: title.length > 42 ? `${title.slice(0, 39)}...` : title,
      shopName: 'Shopee Mall',
      price,
      originalPrice: Math.round(price * 1.15),
      discountLabel: '-13%',
      cashbackAmount,
      estimatedToastLabel: `~${formatVnd(cashbackAmount)}`,
      location: 'TP. Hồ Chí Minh',
      shortUrl: candidateUrl,
      visualKey: 'shared-tinted',
    };
  }

  // 2) Fallback: any text containing a VND price + optional Shopee URL
  const priceMatch = normalizedText.match(
    /(?:[₫đ]\s*([\d.,]{4,})|([\d.,]{4,})\s*(?:[₫đ]|vnđ|vnd))/i
  );
  if (priceMatch) {
    const rawDigits = (priceMatch[1] || priceMatch[2] || '').replace(/[^\d]/g, '');
    const numericPrice = parseInt(rawDigits, 10);
    if (Number.isFinite(numericPrice) && numericPrice > 0) {
      const beforePrice = normalizedText
        .slice(0, priceMatch.index ?? 0)
        .replace(/^Cơ hội sở hữu\s+/i, '')
        .replace(/\s+(?:với giá chỉ|giá chỉ|với giá|giá|chỉ)\s*$/i, '')
        .trim();
      const title = beforePrice || 'Sản phẩm Shopee';
      const cashbackAmount = computeEstimatedCashback(numericPrice);
      return {
        ...SHOPEE_PRODUCTS[1],
        id: `shopee-share-${Date.now()}`,
        title,
        shortTitle: title.length > 42 ? `${title.slice(0, 39)}...` : title,
        shopName: 'Shopee Mall',
        price: numericPrice,
        originalPrice: Math.round(numericPrice * 1.15),
        discountLabel: '-13%',
        cashbackAmount,
        estimatedToastLabel: `~${formatVnd(cashbackAmount)}`,
        location: 'TP. Hồ Chí Minh',
        shortUrl: candidateUrl,
        visualKey: 'shared-tinted',
      };
    }
  }

  // 3) Known test short link
  if (normalizedText.includes('nDXpavaT')) {
    return {
      ...SHOPEE_PRODUCTS[1],
      id: 'shopee-ndx',
      title: 'Sản phẩm Shopee (vn.shp.ee/nDXpavaT)',
      shortTitle: 'Sản phẩm Shopee (nDXpavaT)',
      shopName: 'Shopee Mall',
      price: 249000,
      originalPrice: 299000,
      discountLabel: '-17%',
      cashbackAmount: 6000,
      estimatedToastLabel: '~6.000đ',
      location: 'Nước ngoài',
      shortUrl: candidateUrl,
      visualKey: 'shared-tinted',
    };
  }

  // 4) Full Shopee product URL slug: https://shopee.vn/<slug>-i.<shop>.<item>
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
        shopName: 'Shopee Mall',
        price: 320000,
        originalPrice: 390000,
        discountLabel: '-18%',
        cashbackAmount: 8000,
        estimatedToastLabel: '~8.000đ',
        shortUrl: candidateUrl,
        visualKey: 'shared-tinted',
      };
    }
  } catch {
    // Fallback below
  }

  const finalUrl = extractedUrl || candidateUrl || 'https://vn.shp.ee/shopee';
  return {
    ...SHOPEE_PRODUCTS[1],
    id: `shopee-link-${Date.now()}`,
    title: `Sản phẩm Shopee (${finalUrl})`,
    shortTitle: 'Sản phẩm Shopee',
    shopName: 'Shopee Mall',
    price: 250000,
    originalPrice: 299000,
    discountLabel: '-16%',
    cashbackAmount: 6500,
    estimatedToastLabel: '~6.500đ',
    location: 'TP. Hồ Chí Minh',
    shortUrl: finalUrl,
    visualKey: 'shared-tinted',
  };
}
