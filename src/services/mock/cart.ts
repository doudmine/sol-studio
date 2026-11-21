import { productsByHandle } from '@/data/products';
import type { Cart, CartLine } from '@/types/commerce';
import type { AddLineInput, CartService } from '../contracts';

const STORAGE_KEY = 'sol.cart.v1';

const emptyCart = (): Cart => ({
  id: 'gid://shopify/Cart/mock',
  lines: [],
  subtotal: { amount: 0, currencyCode: 'EUR' },
  totalQuantity: 0,
  updatedAt: new Date().toISOString(),
  checkoutUrl: '/checkout',
});

function readStoredCart(): Cart {
  if (typeof window === 'undefined') return emptyCart();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyCart();
    const parsed = JSON.parse(raw) as Cart;
    if (!parsed || !Array.isArray(parsed.lines)) return emptyCart();
    return parsed;
  } catch {
    return emptyCart();
  }
}

function recalculate(cart: Cart): Cart {
  const lines = cart.lines.map((line) => ({
    ...line,
    subtotal: {
      amount: Math.round(line.price.amount * line.quantity * 100) / 100,
      currencyCode: line.price.currencyCode,
    },
  }));
  const subtotal = lines.reduce((sum, line) => sum + line.subtotal.amount, 0);
  const totalQuantity = cart.lines.reduce((sum, line) => sum + line.quantity, 0);
  return {
    ...cart,
    lines,
    subtotal: { amount: Math.round(subtotal * 100) / 100, currencyCode: 'EUR' },
    totalQuantity,
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Isolated cart implementation. Replace with Shopify Cart API calls while
 * keeping the CartService contract — CartContext and all UI stay unchanged.
 */
export class MockCartService implements CartService {
  private cart: Cart = readStoredCart();
  private listeners = new Set<(cart: Cart) => void>();

  constructor() {
    this.cart = recalculate(this.cart);
  }

  private persist(cart: Cart): Cart {
    this.cart = recalculate(cart);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(this.cart));
      } catch {
        /* storage unavailable — cart still works in memory */
      }
    }
    this.listeners.forEach((listener) => listener(this.cart));
    return this.cart;
  }

  getCart(): Cart {
    return this.cart;
  }

  addLine(input: AddLineInput): Cart {
    const product = productsByHandle.get(input.productHandle);
    const variant = product?.variants.find((item) => item.id === input.variantId);
    if (!product || !variant || input.quantity <= 0) return this.cart;

    const existing = this.cart.lines.find((line) => line.variantId === input.variantId);
    if (existing) {
      return this.persist({
        ...this.cart,
        lines: this.cart.lines.map((line) =>
          line.id === existing.id ? { ...line, quantity: line.quantity + input.quantity } : line,
        ),
      });
    }

    const line: CartLine = {
      id: variant.id,
      variantId: variant.id,
      productHandle: product.handle,
      productTitle: product.title,
      variantTitle: variant.title,
      quantity: input.quantity,
      price: { ...variant.price },
      subtotal: {
        amount: variant.price.amount * input.quantity,
        currencyCode: variant.price.currencyCode,
      },
      image: variant.image ?? product.featuredImage,
      dimensions: product.metafields.dimensions,
      coveragePerBox: variant.metafields?.coveragePerBox ?? product.metafields.coveragePerBox,
    };

    return this.persist({ ...this.cart, lines: [...this.cart.lines, line] });
  }

  updateLineQuantity(lineId: string, quantity: number): Cart {
    if (quantity <= 0) return this.removeLine(lineId);
    return this.persist({
      ...this.cart,
      lines: this.cart.lines.map((line) =>
        line.id === lineId ? { ...line, quantity } : line,
      ),
    });
  }

  removeLine(lineId: string): Cart {
    return this.persist({
      ...this.cart,
      lines: this.cart.lines.filter((line) => line.id !== lineId),
    });
  }

  clear(): Cart {
    return this.persist(emptyCart());
  }

  subscribe(listener: (cart: Cart) => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }
}
