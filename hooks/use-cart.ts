import { useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';

import { CartItem, addToCart, clearCart, getCart, removeFromCart, updateCartQuantity } from '@/api/cart';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const loadCart = useCallback(async () => {
    setLoading(true);
    try {
      const cart = await getCart();
      setItems(cart);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCart();
    }, [loadCart])
  );

  const add = useCallback(
    async (meal: { idMeal: string; strMeal: string; strMealThumb: string }) => {
      const updated = await addToCart(meal);
      setItems(updated);
    },
    []
  );

  const remove = useCallback(async (idMeal: string) => {
    const updated = await removeFromCart(idMeal);
    setItems(updated);
  }, []);

  const updateQuantity = useCallback(async (idMeal: string, quantity: number) => {
    const updated = await updateCartQuantity(idMeal, quantity);
    setItems(updated);
  }, []);

  const clear = useCallback(async () => {
    await clearCart();
    setItems([]);
  }, []);

  return { items, loading, add, remove, updateQuantity, clear, reload: loadCart };
}
