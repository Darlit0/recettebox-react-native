import { useRouter } from 'expo-router';
import { FlatList, StyleSheet, Text, View } from 'react-native';

import { Recipe, RecipeCard } from '@/components/recipe-card';
import { Colors, Palette } from '@/constants/theme';
import { useAppSelector } from '@/hooks/use-app-dispatch';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function FavoritesScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const favorites = useAppSelector((state) => state.favorites.items);

  function handleCardPress(id: string) {
    router.push(`/recipe/${id}`);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: Palette.secondary }]}>❤️ Favoris</Text>
        {favorites.length > 0 && (
          <Text style={[styles.count, { color: colors.subtitle }]}>
            {favorites.length} {favorites.length > 1 ? 'recettes' : 'recette'}
          </Text>
        )}
      </View>

      {favorites.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🍽️</Text>
          <Text style={[styles.emptyText, { color: colors.subtitle }]}>
            Aucun favori pour l'instant.{'\n'}Ajoutez des recettes depuis le détail !
          </Text>
        </View>
      ) : (
        <FlatList
          data={favorites}
          keyExtractor={(item) => item.idMeal}
          renderItem={({ item }) => {
            const recipe: Recipe = {
              idMeal: item.idMeal,
              strMeal: item.strMeal,
              strMealThumb: item.strMealThumb,
            };
            return (
              <RecipeCard
                recipe={recipe}
                onPress={handleCardPress}
                isFavorite={true}
              />
            );
          }}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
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
    paddingVertical: 8,
    paddingBottom: 24,
  },
});
