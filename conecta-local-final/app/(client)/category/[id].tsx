import React from 'react';
import { View, Text, FlatList, StyleSheet, Pressable } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { ProviderCard } from '@/components/ProviderCard';
import { useColors } from '@/hooks/use-colors';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { providers, categories } from '@/data/mockData';

export default function CategoryDetailScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams();

  const category = categories.find((c) => c.id === id);
  const categoryProviders = providers.filter((p) =>
    p.categories.some((cat) => cat.toLowerCase().includes(category?.name.toLowerCase() || ''))
  );

  if (!category) {
    return (
      <ScreenContainer>
        <Text style={{ color: colors.foreground }}>Categoria não encontrada</Text>
      </ScreenContainer>
    );
  }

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
          {category.name}
        </Text>
      </View>

      <Text style={[styles.count, { color: colors.muted }]}>
        {categoryProviders.length} profissionais disponíveis
      </Text>

      <FlatList
        data={categoryProviders}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProviderCard
            provider={item}
            onPress={() => router.push(`/(client)/provider/${item.id}`)}
          />
        )}
        scrollEnabled={false}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginLeft: 16,
    flex: 1,
  },
  count: {
    fontSize: 12,
    fontWeight: '500',
    marginBottom: 16,
  },
});
