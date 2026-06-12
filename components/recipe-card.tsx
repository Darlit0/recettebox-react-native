import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

import { Colors, Palette } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export type Recipe = {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strCategory?: string;
  strArea?: string;
};

type Props = {
  recipe: Recipe;
  onPress: (id: string) => void;
  isFavorite?: boolean;
};

export function RecipeCard({ recipe, onPress, isFavorite = false }: Props) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? 'light'];

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor: colors.card, borderColor: colors.cardBorder }]}
      onPress={() => onPress(recipe.idMeal)}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: recipe.strMealThumb }}
        style={styles.image}
        resizeMode="cover"
      />
      <View style={styles.info}>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={2}>
          {recipe.strMeal}
        </Text>
        {(recipe.strCategory || recipe.strArea) && (
          <View style={styles.tags}>
            {recipe.strCategory && (
              <View style={[styles.tag, { backgroundColor: Palette.primary + '22' }]}>
                <Text style={[styles.tagText, { color: Palette.primary }]}>
                  {recipe.strCategory}
                </Text>
              </View>
            )}
            {recipe.strArea && (
              <View style={[styles.tag, { backgroundColor: Palette.accent + '22' }]}>
                <Text style={[styles.tagText, { color: Palette.accent }]}>
                  {recipe.strArea}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
      {isFavorite && (
        <Text style={styles.heart}>❤️</Text>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    borderRadius: 14,
    borderWidth: 1,
    marginHorizontal: 16,
    marginVertical: 6,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
  },
  image: {
    width: 100,
    height: 100,
  },
  info: {
    flex: 1,
    padding: 12,
    justifyContent: 'center',
    gap: 8,
  },
  title: {
    fontSize: 15,
    fontWeight: '600',
    lineHeight: 20,
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
  },
  tag: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 20,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '600',
  },
  heart: {
    position: 'absolute',
    top: 8,
    right: 8,
    fontSize: 16,
  },
});
