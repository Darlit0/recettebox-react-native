import AsyncStorage from '@react-native-async-storage/async-storage';

export type CartItem = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  quantity: number;
};

const CART_KEY = '@recettebox_cart';

export async function getCart(): Promise<CartItem[]> {
  try {
    const data = await AsyncStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export async function addToCart(meal: {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}): Promise<CartItem[]> {
  const cart = await getCart();
  const existing = cart.find((item) => item.idMeal === meal.idMeal);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      idMeal: meal.idMeal,
      strMeal: meal.strMeal,
      strMealThumb: meal.strMealThumb,
      quantity: 1,
    });
  }

  await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
}

export async function removeFromCart(idMeal: string): Promise<CartItem[]> {
  const cart = await getCart();
  const updated = cart.filter((item) => item.idMeal !== idMeal);
  await AsyncStorage.setItem(CART_KEY, JSON.stringify(updated));
  return updated;
}

export async function updateCartQuantity(idMeal: string, quantity: number): Promise<CartItem[]> {
  const cart = await getCart();
  const item = cart.find((i) => i.idMeal === idMeal);

  if (item) {
    if (quantity <= 0) {
      return removeFromCart(idMeal);
    }
    item.quantity = quantity;
  }

  await AsyncStorage.setItem(CART_KEY, JSON.stringify(cart));
  return cart;
}

export async function clearCart(): Promise<void> {
  await AsyncStorage.removeItem(CART_KEY);
}
