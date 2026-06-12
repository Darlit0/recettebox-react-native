import { useState } from 'react';
import { ActivityIndicator, Alert, FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { CartItem } from '@/api/cart';
import { Colors, Palette } from '@/constants/theme';
import { useCart } from '@/hooks/use-cart';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Image } from 'expo-image';

function CartCard({
  item,
  onRemove,
  onQuantityChange,
}: {
  item: CartItem;
  onRemove: (id: string) => void;
  onQuantityChange: (id: string, qty: number) => void;
}) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}>
      <Image source={{ uri: item.strMealThumb }} style={styles.cartImage} contentFit="cover" />
      <View style={styles.cartInfo}>
        <Text style={[styles.cartTitle, { color: colors.text }]} numberOfLines={2}>
          {item.strMeal}
        </Text>
        <View style={styles.quantityControl}>
          <TouchableOpacity
            style={[styles.qtyBtn, { borderColor: Palette.primary }]}
            onPress={() => onQuantityChange(item.idMeal, item.quantity - 1)}
          >
            <Text style={{ color: Palette.primary, fontSize: 16, fontWeight: '600' }}>−</Text>
          </TouchableOpacity>
          <Text style={[styles.qtyText, { color: colors.text }]}>{item.quantity}</Text>
          <TouchableOpacity
            style={[styles.qtyBtn, { borderColor: Palette.primary }]}
            onPress={() => onQuantityChange(item.idMeal, item.quantity + 1)}
          >
            <Text style={{ color: Palette.primary, fontSize: 16, fontWeight: '600' }}>+</Text>
          </TouchableOpacity>
        </View>
      </View>
      <TouchableOpacity
        style={styles.removeBtn}
        onPress={() => {
          Alert.alert(
            'Supprimer',
            `Retirer ${item.strMeal} du panier ?`,
            [
              { text: 'Annuler', style: 'cancel' },
              {
                text: 'Supprimer',
                onPress: () => onRemove(item.idMeal),
                style: 'destructive',
              },
            ]
          );
        }}
      >
        <Text style={styles.removeBtnText}>🗑️</Text>
      </TouchableOpacity>
    </View>
  );
}

export default function CartScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { items, loading, remove, updateQuantity, clear } = useCart();
  const [isClearing, setIsClearing] = useState(false);
  const [isValidating, setIsValidating] = useState(false);

  const handleClearCart = () => {
    if (items.length === 0) return;
    Alert.alert('Vider le panier', 'Êtes-vous sûr(e) ?', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Vider',
        onPress: async () => {
          setIsClearing(true);
          try {
            await clear();
          } finally {
            setIsClearing(false);
          }
        },
        style: 'destructive',
      },
    ]);
  };

  const handleValidateCart = () => {
    if (items.length === 0) return;

    Alert.alert(
      'Valider la commande',
      `Confirmer la validation de ${items.length} article${items.length > 1 ? 's' : ''} ?`,
      [
        { text: 'Annuler', style: 'cancel' },
        {
          text: 'Valider',
          onPress: async () => {
            setIsValidating(true);
            try {
              await clear();
              Alert.alert('Commande validée', 'Le panier a été validé et vidé.');
            } finally {
              setIsValidating(false);
            }
          },
          style: 'default',
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.title, { color: Palette.secondary }]}>🛒 Panier</Text>
        {items.length > 0 && (
          <Text style={[styles.count, { color: colors.subtitle }]}>
            {items.length} {items.length > 1 ? 'articles' : 'article'}
          </Text>
        )}
      </View>

      {loading ? (
        <View style={styles.empty}>
          <ActivityIndicator size="large" color={Palette.primary} />
          <Text style={[styles.emptyText, { color: colors.subtitle }]}>Chargement du panier…</Text>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🍽️</Text>
          <Text style={[styles.emptyText, { color: colors.subtitle }]}>
            Votre panier est vide.{'\n'}Ajoutez des recettes pour commencer !
          </Text>
        </View>
      ) : (
        <>
          <FlatList
            data={items}
            keyExtractor={(item) => item.idMeal}
            renderItem={({ item }) => (
              <CartCard
                item={item}
                onRemove={remove}
                onQuantityChange={updateQuantity}
              />
            )}
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          />

          <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.cardBorder }]}>
            <TouchableOpacity
              style={[styles.clearBtn]}
              onPress={handleClearCart}
              disabled={isClearing}
            >
              <Text style={styles.clearBtnText}>Vider le panier</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.checkoutBtn, { backgroundColor: Palette.primary }]}
              onPress={handleValidateCart}
              disabled={items.length === 0 || isValidating}
            >
              <Text style={styles.checkoutBtnText}>
                {isValidating ? 'Validation…' : `Valider (${items.length})`}
              </Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 12,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  count: {
    fontSize: 14,
    marginTop: 4,
  },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    paddingBottom: 80,
  },
  emptyIcon: {
    fontSize: 56,
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  list: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    gap: 12,
    paddingBottom: 140,
  },
  card: {
    flexDirection: 'row',
    borderRadius: 12,
    borderWidth: 1,
    padding: 10,
    gap: 10,
    alignItems: 'center',
  },
  cartImage: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  cartInfo: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 8,
  },
  cartTitle: {
    fontSize: 14,
    fontWeight: '600',
  },
  quantityControl: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  qtyBtn: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: {
    fontSize: 14,
    fontWeight: '600',
    minWidth: 24,
    textAlign: 'center',
  },
  removeBtn: {
    padding: 8,
  },
  removeBtnText: {
    fontSize: 18,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 10,
    padding: 12,
    borderTopWidth: 1,
  },
  clearBtn: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: Palette.secondary,
    alignItems: 'center',
  },
  clearBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: Palette.secondary,
  },
  checkoutBtn: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  checkoutBtnText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
});
