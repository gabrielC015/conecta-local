import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { CategoryCard } from '@/components/CategoryCard';
import { useColors } from '@/hooks/use-colors';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { categories } from '@/data/mockData';

export default function CategoriesScreen() {
  const router = useRouter();
  const colors = useColors();

  return (
    <ScreenContainer
      containerClassName="bg-background"
      className="flex-1"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Categorias
        </Text>
      </View>

      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        renderItem={({ item }) => (
          <View style={styles.cardWrapper}>
            <CategoryCard
              category={item}
              onPress={() => router.push(`/(client)/category/${item.id}`)}
            />
          </View>
        )}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginLeft: 16,
    flex: 1,
  },
  columnWrapper: {
    justifyContent: 'space-between',
  },
  cardWrapper: {
    width: '48%',
  },
});
