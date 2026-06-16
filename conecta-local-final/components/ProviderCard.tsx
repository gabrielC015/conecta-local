import React from 'react';
import { View, Text, Image, Pressable, StyleSheet } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useColors } from '@/hooks/use-colors';
import { Provider } from '@/data/mockData';

interface ProviderCardProps {
  provider: Provider;
  onPress: () => void;
}

export function ProviderCard({ provider, onPress }: ProviderCardProps) {
  const colors = useColors();

  return (
    <Animated.View entering={FadeInDown.duration(300)}>
      <Pressable
        onPress={onPress}
        style={({ pressed }) => [
          styles.container,
          {
            backgroundColor: colors.surface,
            borderColor: colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
      >
      <Image
        source={{ uri: provider.photo }}
        style={styles.photo}
      />
      
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={[styles.name, { color: colors.foreground }]} numberOfLines={1}>
            {provider.name}
          </Text>
          {provider.available && (
            <View style={[styles.badge, { backgroundColor: colors.success }]}>
              <Text style={styles.badgeText}>Disponível</Text>
            </View>
          )}
        </View>

        <View style={styles.ratingContainer}>
          <MaterialIcons name="star" size={16} color="#FFB800" />
          <Text style={[styles.rating, { color: colors.foreground }]}>
            {provider.rating.toFixed(1)}
          </Text>
          <Text style={[styles.reviews, { color: colors.muted }]}>
            ({provider.reviews})
          </Text>
        </View>

        <Text style={[styles.description, { color: colors.muted }]} numberOfLines={1}>
          {provider.description}
        </Text>

        <View style={styles.footer}>
          <View style={styles.distancePrice}>
            <MaterialIcons name="location-on" size={14} color={colors.primary} />
            <Text style={[styles.distance, { color: colors.muted }]}>
              {provider.distance} km
            </Text>
            <Text style={[styles.price, { color: colors.primary }]}>
              R$ {provider.price}
            </Text>
          </View>
        </View>
      </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    borderRadius: 12,
    marginBottom: 12,
    padding: 12,
    borderWidth: 1,
  },
  photo: {
    width: 80,
    height: 80,
    borderRadius: 8,
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    marginLeft: 8,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 4,
  },
  reviews: {
    fontSize: 12,
    marginLeft: 4,
  },
  description: {
    fontSize: 12,
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  distancePrice: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  distance: {
    fontSize: 12,
    marginLeft: 4,
    marginRight: 12,
  },
  price: {
    fontSize: 14,
    fontWeight: '600',
  },
});
