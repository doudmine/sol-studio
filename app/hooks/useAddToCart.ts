import { useEffect, useRef, useState, type SubmitEvent } from 'react';
import { useCart, useCartForm } from '@/lib/cart';
import { useUI } from '@/context/UIContext';

/** Thin binding over Hydrogen's cart form: validation, duplicate guard, feedback. */
export function useAddToCart(quantity: number, canAdd: boolean) {
  const { formProps, register } = useCartForm();
  const { openCart } = useUI();
  const pending = useCart((state) => state.pending.lines.size > 0 || state.revalidating);
  const totalQuantity = useCart((state) => state.data?.totalQuantity ?? 0);
  const errors = useCart((state) => state.errors);
  const [feedback, setFeedback] = useState<'idle' | 'success'>('idle');
  const submitting = useRef(false);
  const lastQuantity = useRef(totalQuantity);

  useEffect(() => {
    if (submitting.current && totalQuantity > lastQuantity.current) {
      setFeedback('success');
      submitting.current = false;
    }
    lastQuantity.current = totalQuantity;
  }, [totalQuantity]);

  const messages = [
    ...errors.network.map((entry) => entry.message),
    ...errors.cart.userErrors.map((entry) => entry.message),
  ];
  useEffect(() => {
    if (messages.length > 0) {
      submitting.current = false;
      setFeedback('idle');
    }
  }, [errors]); // eslint-disable-line react-hooks/exhaustive-deps

  const beforeSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    if (submitting.current || !canAdd || quantity <= 0) {
      event.preventDefault();
      return;
    }
    submitting.current = true;
    setFeedback('idle');
    openCart();
  };

  return { formProps: () => formProps({ beforeSubmit }), register, pending, feedback, messages };
}
