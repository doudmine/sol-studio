import { defineShopifyI18n } from '@shopify/hydrogen';
import { DEFAULT_MARKET } from './market';

export const i18n = defineShopifyI18n({
  defaultLocale: {
    language: DEFAULT_MARKET.language,
    country: DEFAULT_MARKET.country,
  },
});
