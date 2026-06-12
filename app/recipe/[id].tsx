import { Image } from 'expo-image';
import { useLocalSearchParams, useNavigation } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { getMealById, type MealDetail } from '@/api/meals';
import { Colors, Palette } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/hooks/use-app-dispatch';
import { useCart } from '@/hooks/use-cart';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { toggleFavorite } from '@/store/slices/favoritesSlice';

export default function RecipeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const navigation = useNavigation();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];
  const { add: addToCart } = useCart();
  const dispatch = useAppDispatch();

  const favorites = useAppSelector((state) => state.favorites.items);
  const isFavorite = favorites.some((fav) => fav.idMeal === id);

  const [meal, setMeal] = useState<MealDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    async function loadMeal() {
      if (!id) {
        setError('ID invalide');
        setLoading(false);
        return;
      }

      try {
        const data = await getMealById(id);
        if (data) {
          setMeal(data);
          navigation.setOptions({ title: data.strMeal });
        } else {
          setError('Recette introuvable');
        }
      } catch (err) {
        setError('Erreur lors du chargement');
      } finally {
        setLoading(false);
      }
    }

    loadMeal();
  }, [id, navigation]);

  const handleAddToCart = useCallback(async () => {
    if (!meal) return;

    setAddingToCart(true);
    try {
      await addToCart({
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
      });
      Alert.alert('Succès', `${meal.strMeal} ajoutée au panier`);
    } catch (err) {
      Alert.alert('Erreur', 'Impossible d\'ajouter au panier');
    } finally {
      setAddingToCart(false);
    }
  }, [meal, addToCart]);

  const handleToggleFavorite = useCallback(() => {
    if (!meal) return;
    dispatch(
      toggleFavorite({
        idMeal: meal.idMeal,
        strMeal: meal.strMeal,
        strMealThumb: meal.strMealThumb,
      })
    );
  }, [meal, dispatch]);

  if (loading) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator size="large" color={Palette.primary} />
      </View>
    );
  }

  if (error || !meal) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <Text style={{ color: colors.text, fontSize: 16 }}>⚠️ {error || 'Erreur'}</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <Image source={{ uri: meal.strMealThumb }} style={styles.hero} contentFit="cover" />

      <View style={styles.body}>
        {/* Title + tags */}
        <Text style={[styles.title, { color: colors.text }]}>{meal.strMeal}</Text>
        <View style={styles.tags}>
          <View style={[styles.tag, { backgroundColor: Palette.primary + '22' }]}>
            <Text style={[styles.tagText, { color: Palette.primary }]}>{meal.strCategory}</Text>
          </View>
          <View style={[styles.tag, { backgroundColor: Palette.accent + '22' }]}>
            <Text style={[styles.tagText, { color: Palette.accent }]}>{meal.strArea}</Text>
          </View>
        </View>

        {/* Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={[
              styles.favBtn,
              {
                borderColor: isFavorite ? Palette.secondary : Palette.secondary,
                backgroundColor: isFavorite ? Palette.secondary + '15' : 'transparent',
              },
            ]}
            activeOpacity={0.8}
            onPress={handleToggleFavorite}
          >
            <Text style={[styles.favBtnText, { color: isFavorite ? Palette.secondary : Palette.secondary }]}>
              {isFavorite ? '❤️' : '🤍'} Favoris
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.cartBtn, { backgroundColor: Palette.primary }]}
            onPress={handleAddToCart}
            disabled={addingToCart}
            activeOpacity={0.8}
          >
            {addingToCart ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : (
              <Text style={styles.cartBtnText}>🛒 Panier</Text>
            )}
          </TouchableOpacity>
        </View>

        {/* Ingredients */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Ingrédients</Text>
        <View
          style={[
            styles.ingredientList,
            { backgroundColor: colors.card, borderColor: colors.cardBorder },
          ]}
        >
          {meal.ingredients.map((ing, index) => (
            <View
              key={index}
              style={[
                styles.ingredientRow,
                index < meal.ingredients.length - 1 && {
                  borderBottomWidth: 1,
                  borderBottomColor: colors.cardBorder,
                },
              ]}
            >
              <Text style={[styles.ingredientName, { color: colors.text }]}>{ing.name}</Text>
              <Text style={[styles.ingredientMeasure, { color: colors.subtitle }]}>
                {ing.measure}
              </Text>
            </View>
          ))}
        </View>

        {/* Instructions */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Instructions</Text>
        <Text style={[styles.instructions, { color: colors.subtitle }]}>
          {meal.strInstructions}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  hero: {
    width: '100%',
    height: 280,
  },
  body: {
    padding: 16,
    gap: 16,
  },
  content: {
    paddingBottom: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    lineHeight: 28,
  },
  tags: {
    flexDirection: 'row',
    gap: 8,
  },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 12,
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'row',
    gap: 10,
  },
  favBtn: {
    flex: 1,
    borderWidth: 1.5,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  favBtnText: {
    fontSize: 15,
    fontWeight: '600',
  },
  cartBtn: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: 'center',
  },
  cartBtnText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#fff',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 4,
  },
  ingredientList: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: 'hidden',
  },
  ingredientRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  ingredientName: {
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  ingredientMeasure: {
    fontSize: 14,
  },
  instructions: {
    fontSize: 14,
    lineHeight: 22,
  },
});
