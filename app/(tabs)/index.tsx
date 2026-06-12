import { useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

import { searchMeals, type Meal } from '@/api/meals';
import { Recipe, RecipeCard } from '@/components/recipe-card';
import { Colors, Palette } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function HomeScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  const [recipes, setRecipes] = useState<Meal[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');

  const handleSearch = useCallback(async (searchQuery: string) => {
    if (!searchQuery.trim()) {
      setRecipes([]);
      setError(null);
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const results = await searchMeals(searchQuery);
      if (results.length === 0) {
        setError('Aucune recette trouvée');
        setRecipes([]);
      } else {
        setRecipes(results);
        setError(null);
      }
    } catch (err) {
      setError('Erreur lors de la recherche');
      setRecipes([]);
    } finally {
      setLoading(false);
    }
  }, []);

  function handleCardPress(id: string) {
    router.push(`/recipe/${id}`);
  }

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.header, { backgroundColor: colors.background }]}>
        <Text style={[styles.logo, { color: Palette.secondary }]}>🍽️ RecetteBox</Text>
        <TextInput
          style={[
            styles.searchInput,
            {
              backgroundColor: colors.card,
              borderColor: colors.cardBorder,
              color: colors.text,
            },
          ]}
          placeholder="Rechercher une recette…"
          placeholderTextColor={colors.subtitle}
          value={query}
          onChangeText={(text) => {
            setQuery(text);
            handleSearch(text);
          }}
        />
      </View>

      {loading && (
        <View style={styles.centerContent}>
          <ActivityIndicator size="large" color={Palette.primary} />
          <Text style={[styles.loadingText, { color: colors.subtitle }]}>Recherche en cours…</Text>
        </View>
      )}

      {error && !loading && (
        <View style={styles.centerContent}>
          <Text style={[styles.errorText, { color: Palette.secondary }]}>⚠️ {error}</Text>
        </View>
      )}

      {!loading && recipes.length === 0 && query.trim() && !error && (
        <View style={styles.centerContent}>
          <Text style={[styles.emptyText, { color: colors.subtitle }]}>
            Aucune recette. Essayez une autre recherche.
          </Text>
        </View>
      )}

      {!loading && recipes.length === 0 && !query.trim() && !error && (
        <View style={styles.centerContent}>
          <Text style={[styles.emptyText, { color: colors.subtitle }]}>
            Tapez un ingredient ou un nom de plat pour commencer.
          </Text>
        </View>
      )}

      <FlatList
        data={recipes}
        keyExtractor={(item) => item.idMeal}
        renderItem={({ item }) => (
          <RecipeCard recipe={item} onPress={handleCardPress} />
        )}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        scrollEnabled={recipes.length > 0}
      />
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
    gap: 12,
  },
  logo: {
    fontSize: 26,
    fontWeight: '800',
    letterSpacing: -0.5,
  },
  searchInput: {
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    paddingHorizontal: 14,
    fontSize: 15,
  },
  list: {
    paddingVertical: 8,
    paddingBottom: 24,
  },
  centerContent: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  loadingText: {
    fontSize: 16,
    marginTop: 8,
  },
  errorText: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 24,
  },
});
