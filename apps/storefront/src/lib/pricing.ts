import { products } from '@/data/products';

export const FREE_SHIPPING_THRESHOLD = 50000;

export const DELIVERY_PRICES: Record<string, number> = {
  'lagos-standard': 1500,
  'lagos-express': 3000,
  nationwide: 2500,
  'nationwide-express': 5000,
};

export interface PromoEvaluation {
  valid: boolean;
  code: string | null;
  discount: number;
  message: string;
}

export function evaluatePromoCode(rawCode: unknown, subtotal: number): PromoEvaluation {
  const code = typeof rawCode === 'string' ? rawCode.trim().toUpperCase() : '';
  if (!code) {
    return { valid: false, code: null, discount: 0, message: '' };
  }

  if (code === 'TOMIS10') {
    const discount = Math.round(subtotal * 0.1);
    return {
      valid: true,
      code: 'TOMIS10',
      discount,
      message: 'TOMIS10 applied: 10% off your order!',
    };
  }

  if (code === 'WELCOME5000') {
    if (subtotal < FREE_SHIPPING_THRESHOLD) {
      return {
        valid: false,
        code: null,
        discount: 0,
        message: 'WELCOME5000 requires a minimum order of ₦50,000.',
      };
    }
    return {
      valid: true,
      code: 'WELCOME5000',
      discount: 5000,
      message: 'WELCOME5000 applied: ₦5,000 off your order!',
    };
  }

  return {
    valid: false,
    code: null,
    discount: 0,
    message: 'Code not recognized. Try TOMIS10 (10% off) or WELCOME5000 (₦5,000 off ₦50,000+).',
  };
}

export function calculateShippingCost(subtotal: number, deliveryOption: string): number {
  const baseCost = DELIVERY_PRICES[deliveryOption];
  if (baseCost === undefined) return DELIVERY_PRICES['lagos-standard'];
  const isFreeEligible =
    subtotal >= FREE_SHIPPING_THRESHOLD &&
    (deliveryOption === 'lagos-standard' || deliveryOption === 'nationwide');
  return isFreeEligible ? 0 : baseCost;
}

export interface ValidatedLineItem {
  variantId: string;
  sku: string;
  productName: string;
  variantColor: string;
  size: string;
  quantity: number;
  price: number;
  total: number;
}

export function calculateAuthoritativeOrderTotals(
  items: unknown,
  deliveryOption: unknown,
  promoCode: unknown
):
  | { error: string; status: number }
  | {
      items: ValidatedLineItem[];
      subtotal: number;
      shipping: number;
      discount: number;
      appliedPromo: string | null;
      total: number;
      deliveryOption: string;
    } {
  if (!Array.isArray(items) || items.length === 0) {
    return { error: 'At least one cart item is required.', status: 400 };
  }

  const deliveryKey = typeof deliveryOption === 'string' && deliveryOption ? deliveryOption : 'lagos-standard';
  if (DELIVERY_PRICES[deliveryKey] === undefined) {
    return { error: 'Invalid delivery option.', status: 400 };
  }

  let subtotal = 0;
  const validatedItems: ValidatedLineItem[] = [];

  for (const rawItem of items) {
    if (!rawItem || typeof rawItem !== 'object') {
      return { error: 'Invalid cart item.', status: 400 };
    }
    const { variantId, size, quantity } = rawItem as Record<string, unknown>;
    const numericQty = Number(quantity);
    if (
      typeof variantId !== 'string' ||
      !Number.isInteger(numericQty) ||
      numericQty < 1 ||
      numericQty > 20
    ) {
      return { error: 'Invalid cart item details.', status: 400 };
    }

    const product = products.find(candidate => candidate.variants.some(variant => variant.id === variantId));
    const variant = product?.variants.find(candidate => candidate.id === variantId);
    if (!product || !variant) {
      return { error: `Item ${variantId} is no longer available.`, status: 404 };
    }

    const resolvedSize = typeof size === 'string' && size ? size : 'M';
    const sizeOption = product.sizes.find(candidate => candidate.value === resolvedSize && candidate.inStock);
    if (!variant.inStock || variant.stockLevel < numericQty || !sizeOption) {
      return { error: `Insufficient stock for ${variant.color} (${resolvedSize}).`, status: 400 };
    }

    const unitPrice = variant.salePrice || variant.price;
    const lineTotal = unitPrice * numericQty;
    subtotal += lineTotal;
    validatedItems.push({
      variantId: variant.id,
      sku: variant.sku,
      productName: product.name,
      variantColor: variant.color,
      size: resolvedSize,
      quantity: numericQty,
      price: unitPrice,
      total: lineTotal,
    });
  }

  const shipping = calculateShippingCost(subtotal, deliveryKey);
  const promo = evaluatePromoCode(promoCode, subtotal);
  const discount = promo.valid ? promo.discount : 0;

  return {
    items: validatedItems,
    subtotal,
    shipping,
    discount,
    appliedPromo: promo.code,
    total: Math.max(0, subtotal + shipping - discount),
    deliveryOption: deliveryKey,
  };
}
