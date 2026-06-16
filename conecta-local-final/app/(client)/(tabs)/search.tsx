import React, { useMemo, useState } from 'react';
import { View, Text, FlatList, StyleSheet, TextInput as RNTextInput } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { ProviderCard } from '@/components/ProviderCard';
import { useColors } from '@/hooks/use-colors';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAppData } from '@/contexts/AppDataContext';

export default function SearchScreen() {
  const router = useRouter();
  const colors = useColors();
  const { providers } = useAppData();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProviders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return providers;

    return providers.filter(
      (provider) =>
        provider.name.toLowerCase().includes(query) ||
        provider.description.toLowerCase().includes(query) ||
        provider.services.some((service) => service.name.toLowerCase().includes(query)) ||
        provider.categories.some((cat) => cat.toLowerCase().includes(query))
    );
  }, [providers, searchQuery]);

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <Animated.View entering={FadeInDown.duration(350)} style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Buscar Serviços</Text>
      </Animated.View>

      <View
        style={[
          styles.searchContainer,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
          },
        ]}
      >
        <MaterialIcons name="search" size={20} color={colors.muted} />
        <RNTextInput
          style={[styles.searchInput, { color: colors.foreground }]}
          placeholder="Buscar prestador ou serviço..."
          placeholderTextColor={colors.muted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          returnKeyType="search"
        />
      </View>

      <View style={styles.filtersContainer}>
        <Text style={[styles.filterLabel, { color: colors.muted }]}>
          {filteredProviders.length} resultados encontrados
        </Text>
      </View>

      <FlatList
        data={filteredProviders}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 40).duration(300)}>
            <ProviderCard
              provider={item}
              onPress={() => router.push(`/(client)/provider/${item.id}`)}
            />
          </Animated.View>
        )}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        removeClippedSubviews={false}
        maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="search-off" size={48} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>Nenhum prestador encontrado</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: 8,
    borderWidth: 1,
    paddingHorizontal: 12,
    marginBottom: 16,
    height: 48,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
  },
  filtersContainer: {
    marginBottom: 16,
  },
  filterLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  listContent: {
    paddingBottom: 110,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 14,
    marginTop: 12,
  },
});
