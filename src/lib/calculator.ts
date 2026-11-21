import type { MoneyV2 } from '@/types/commerce';

export interface QuantityInput {
  /** Required finished area in square metres. */
  area: number;
  /** Waste allowance as a percentage, e.g. 10 for 10%. */
  wastePercent: number;
  /** Coverage of one complete box in square metres — read from product data. */
  coveragePerBox: number;
  /** Price of one complete box. */
  boxPrice: MoneyV2;
}

export interface QuantityResult {
  requestedArea: number;
  wasteArea: number;
  totalArea: number;
  boxes: number;
  coverageProvided: number;
  surplusArea: number;
  boxPrice: MoneyV2;
  totalPrice: MoneyV2;
  pricePerSquareMetre: MoneyV2;
  valid: boolean;
  error?: string;
}

/**
 * Shared quantity logic. All values are derived from product data — nothing
 * is hardcoded. Round up to the next whole box, as Shopify variant quantities
 * must be integers.
 */
export function calculateQuantity(input: QuantityInput): QuantityResult {
  const { area, wastePercent, coveragePerBox, boxPrice } = input;
  const requestedArea = Number.isFinite(area) && area > 0 ? area : 0;
  const waste = Number.isFinite(wastePercent) && wastePercent >= 0 ? wastePercent : 0;

  if (coveragePerBox <= 0 || !Number.isFinite(coveragePerBox)) {
    return {
      requestedArea,
      wasteArea: 0,
      totalArea: requestedArea,
      boxes: 0,
      coverageProvided: 0,
      surplusArea: 0,
      boxPrice,
      totalPrice: { amount: 0, currencyCode: boxPrice.currencyCode },
      pricePerSquareMetre: { amount: 0, currencyCode: boxPrice.currencyCode },
      valid: false,
      error: 'Coverage information is unavailable for this product.',
    };
  }

  const wasteArea = requestedArea * (waste / 100);
  const totalArea = requestedArea + wasteArea;
  const boxes = Math.ceil(totalArea / coveragePerBox);
  const coverageProvided = boxes * coveragePerBox;
  const totalAmount = Math.round(boxes * boxPrice.amount * 100) / 100;
  const perSquareMetre = Math.round((boxPrice.amount / coveragePerBox) * 100) / 100;

  return {
    requestedArea,
    wasteArea: Math.round(wasteArea * 100) / 100,
    totalArea: Math.round(totalArea * 100) / 100,
    boxes,
    coverageProvided: Math.round(coverageProvided * 100) / 100,
    surplusArea: Math.round((coverageProvided - totalArea) * 100) / 100,
    boxPrice,
    totalPrice: { amount: totalAmount, currencyCode: boxPrice.currencyCode },
    pricePerSquareMetre: { amount: perSquareMetre, currencyCode: boxPrice.currencyCode },
    valid: requestedArea > 0,
    error: requestedArea > 0 ? undefined : 'Enter an area greater than zero.',
  };
}

/** Price per square metre derived from the variant box price and coverage. */
export function pricePerSquareMetre(boxPrice: MoneyV2, coveragePerBox: number): MoneyV2 {
  if (coveragePerBox <= 0) return { amount: 0, currencyCode: boxPrice.currencyCode };
  return {
    amount: Math.round((boxPrice.amount / coveragePerBox) * 100) / 100,
    currencyCode: boxPrice.currencyCode,
  };
}
