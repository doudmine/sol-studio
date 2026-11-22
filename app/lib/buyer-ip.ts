/** Resolves a trusted buyer IP for private Storefront API requests. */
export function getBuyerIp(headers: Pick<Headers, 'get'>): string {
  const candidates = [
    'oxygen-buyer-ip',
    'cf-connecting-ip',
    'x-forwarded-for',
    'fly-client-ip',
  ];
  for (const header of candidates) {
    const value = headers.get(header)?.split(',')[0]?.trim();
    if (value) return value;
  }
  if (process.env.NODE_ENV !== 'production') return '127.0.0.1';
  throw new Error('A trusted buyer IP header is required for private Storefront API clients');
}
