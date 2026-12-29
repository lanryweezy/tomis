'use client';

export interface MarketingAttribution {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  fbclid?: string;
  gclid?: string;
  ttclid?: string;
  landingPage?: string;
  referrer?: string;
  capturedAt?: string;
}

export interface AnalyticsItem {
  id: string;
  name: string;
  color?: string;
  size?: string;
  price: number;
  quantity?: number;
}

const ATTRIBUTION_KEY = 'tomis_attribution_v1';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    ttq?: { track?: (event: string, payload?: Record<string, unknown>) => void; page?: () => void };
  }
}

export function captureAttributionFromUrl(): MarketingAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const params = new URLSearchParams(window.location.search);
    const keys = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid', 'gclid', 'ttclid'] as const;
    const incoming: MarketingAttribution = {};
    let hasCampaignParam = false;

    for (const key of keys) {
      const value = params.get(key);
      if (value) {
        incoming[key] = value;
        hasCampaignParam = true;
      }
    }

    const existing = getAttribution();
    if (hasCampaignParam || !existing) {
      const merged: MarketingAttribution = {
        ...existing,
        ...incoming,
        landingPage: existing?.landingPage || window.location.pathname,
        referrer: existing?.referrer || document.referrer || undefined,
        capturedAt: new Date().toISOString(),
      };
      sessionStorage.setItem(ATTRIBUTION_KEY, JSON.stringify(merged));
      return merged;
    }
    return existing;
  } catch {
    return null;
  }
}

export function getAttribution(): MarketingAttribution | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(ATTRIBUTION_KEY);
    return raw ? (JSON.parse(raw) as MarketingAttribution) : null;
  } catch {
    return null;
  }
}

export function trackViewItem(item: AnalyticsItem) {
  if (typeof window === 'undefined') return;
  const qty = item.quantity || 1;
  window.gtag?.('event', 'view_item', {
    currency: 'NGN',
    value: item.price * qty,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        item_variant: item.color,
        item_brand: 'TOMIS',
        price: item.price,
        quantity: qty,
      },
    ],
  });
  window.fbq?.('track', 'ViewContent', {
    content_ids: [item.id],
    content_name: item.color ? `${item.name} - ${item.color}` : item.name,
    content_type: 'product',
    value: item.price,
    currency: 'NGN',
  });
  window.ttq?.track?.('ViewContent', {
    content_id: item.id,
    content_name: item.name,
    value: item.price,
    currency: 'NGN',
  });
}

export function trackAddToCart(item: AnalyticsItem) {
  if (typeof window === 'undefined') return;
  const qty = item.quantity || 1;
  const value = item.price * qty;
  window.gtag?.('event', 'add_to_cart', {
    currency: 'NGN',
    value,
    items: [
      {
        item_id: item.id,
        item_name: item.name,
        item_variant: [item.color, item.size].filter(Boolean).join(' / '),
        item_brand: 'TOMIS',
        price: item.price,
        quantity: qty,
      },
    ],
  });
  window.fbq?.('track', 'AddToCart', {
    content_ids: [item.id],
    content_name: item.color ? `${item.name} - ${item.color}` : item.name,
    content_type: 'product',
    value,
    currency: 'NGN',
  });
  window.ttq?.track?.('AddToCart', {
    content_id: item.id,
    content_name: item.name,
    quantity: qty,
    value,
    currency: 'NGN',
  });
}

export function trackBeginCheckout(items: AnalyticsItem[], total: number) {
  if (typeof window === 'undefined' || items.length === 0) return;
  window.gtag?.('event', 'begin_checkout', {
    currency: 'NGN',
    value: total,
    items: items.map(item => ({
      item_id: item.id,
      item_name: item.name,
      item_variant: [item.color, item.size].filter(Boolean).join(' / '),
      item_brand: 'TOMIS',
      price: item.price,
      quantity: item.quantity || 1,
    })),
  });
  window.fbq?.('track', 'InitiateCheckout', {
    content_ids: items.map(i => i.id),
    num_items: items.reduce((sum, i) => sum + (i.quantity || 1), 0),
    value: total,
    currency: 'NGN',
  });
  window.ttq?.track?.('InitiateCheckout', {
    value: total,
    currency: 'NGN',
  });
}

export function trackPurchase(params: {
  orderNumber: string;
  total: number;
  items?: AnalyticsItem[];
  paymentMethod?: string;
}) {
  if (typeof window === 'undefined') return;
  const dedupeKey = `tomis_tracked_order_${params.orderNumber}`;
  try {
    if (sessionStorage.getItem(dedupeKey)) return;
    sessionStorage.setItem(dedupeKey, '1');
  } catch {
    // ignore storage errors
  }

  window.gtag?.('event', 'purchase', {
    transaction_id: params.orderNumber,
    currency: 'NGN',
    value: params.total,
    payment_type: params.paymentMethod || 'online',
    items: (params.items || []).map(item => ({
      item_id: item.id,
      item_name: item.name,
      item_variant: [item.color, item.size].filter(Boolean).join(' / '),
      item_brand: 'TOMIS',
      price: item.price,
      quantity: item.quantity || 1,
    })),
  });
  window.fbq?.('track', 'Purchase', {
    value: params.total,
    currency: 'NGN',
    content_type: 'product',
    order_id: params.orderNumber,
  });
  window.ttq?.track?.('CompletePayment', {
    value: params.total,
    currency: 'NGN',
    order_id: params.orderNumber,
  });
}
