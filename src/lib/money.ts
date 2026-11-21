import type { MoneyV2 } from '@/types/commerce';

export function formatMoney(money: MoneyV2, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat('en-IE', {
    style: 'currency',
    currency: money.currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits,
  }).format(money.amount);
}

export function formatAmount(amount: number, currencyCode = 'EUR'): string {
  return formatMoney({ amount, currencyCode });
}

export function sumMoney(amounts: number[], currencyCode = 'EUR'): MoneyV2 {
  return {
    amount: Math.round(amounts.reduce((sum, value) => sum + value, 0) * 100) / 100,
    currencyCode,
  };
}
