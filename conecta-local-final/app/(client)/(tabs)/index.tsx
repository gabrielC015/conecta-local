import React, { useMemo, useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet, FlatList, Modal, Linking } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/screen-container';
import { ProviderCard } from '@/components/ProviderCard';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';

export default function ClientHomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { user } = useAuth();
  const { providers, notifications, markNotificationsAsRead } = useAppData();
  const [notificationsVisible, setNotificationsVisible] = useState(false);
  const [selectedProviderId, setSelectedProviderId] = useState(providers[0]?.id || '');

  const featuredProviders = useMemo(() => providers.slice(0, 3), [providers]);
  const selectedProvider = providers.find((provider) => provider.id === selectedProviderId) || providers[0];
  const unreadNotifications = notifications.filter((notification) => !notification.read).length;

  const handleProviderPress = (providerId: string) => {
    router.push(`/(client)/provider/${providerId}`);
  };

  const handleOpenNotifications = () => {
    setNotificationsVisible(true);
    markNotificationsAsRead();
  };

  const handleOpenRoute = () => {
    if (!selectedProvider) return;
    const query = encodeURIComponent(selectedProvider.address);
    Linking.openURL(`https://www.google.com/maps/search/?api=1&query=${query}`);
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <Animated.View entering={FadeInDown.duration(350)} style={styles.header}>
          <View>
            <Text style={[styles.greeting, { color: colors.muted }]}>Olá,</Text>
            <Text style={[styles.userName, { color: colors.foreground }]}>{user?.name || 'Cliente'}</Text>
          </View>
          <Pressable
            onPress={handleOpenNotifications}
            style={({ pressed }) => [
              styles.notificationButton,
              { backgroundColor: colors.surface, opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <MaterialIcons name="notifications" size={24} color={colors.primary} />
            {unreadNotifications > 0 && <View style={[styles.badge, { backgroundColor: colors.error }]} />}
          </Pressable>
        </Animated.View>

        <Animated.View
          entering={FadeInDown.delay(80).duration(350)}
          style={[styles.mapContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}
        >
          <View style={styles.mapHeader}>
            <View>
              <Text style={[styles.mapText, { color: colors.foreground }]}>Mapa de Serviços</Text>
              <Text style={[styles.mapSubtext, { color: colors.muted }]}>Toque nos pontos para ver prestadores próximos</Text>
            </View>
            <MaterialIcons name="map" size={28} color={colors.primary} />
          </View>

          <View style={[styles.mapCanvas, { backgroundColor: colors.background }]}> 
            <View style={[styles.mapRoad, styles.mapRoadOne, { backgroundColor: colors.border }]} />
            <View style={[styles.mapRoad, styles.mapRoadTwo, { backgroundColor: colors.border }]} />
            {providers.slice(0, 5).map((provider, index) => {
              const positions = [
                { top: 26, left: 30 },
                { top: 72, left: 185 },
                { top: 118, left: 96 },
                { top: 38, left: 245 },
                { top: 132, left: 258 },
              ];
              const active = provider.id === selectedProvider?.id;

              return (
                <Pressable
                  key={provider.id}
                  onPress={() => setSelectedProviderId(provider.id)}
                  style={[
                    styles.mapMarker,
                    positions[index],
                    { backgroundColor: active ? colors.primary : '#FFFFFF', borderColor: colors.primary },
                  ]}
                >
                  <MaterialIcons name="person-pin-circle" size={active ? 30 : 24} color={active ? '#FFFFFF' : colors.primary} />
                </Pressable>
              );
            })}
          </View>

          {selectedProvider && (
            <View style={styles.selectedProviderBox}>
              <View style={styles.selectedProviderText}>
                <Text style={[styles.selectedProviderName, { color: colors.foreground }]}>{selectedProvider.name}</Text>
                <Text style={[styles.selectedProviderMeta, { color: colors.muted }]}>
                  {selectedProvider.categories.join(', ')} • {selectedProvider.distance} km
                </Text>
              </View>
              <Pressable onPress={handleOpenRoute} style={[styles.routeButton, { backgroundColor: colors.primary }]}> 
                <Text style={styles.routeButtonText}>Abrir rota</Text>
              </Pressable>
            </View>
          )}
        </Animated.View>

        <View style={styles.categoriesHeader}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Prestadores em Destaque</Text>
          <Pressable onPress={() => router.push('/(client)/(tabs)/search')}>
            <Text style={[styles.seeAll, { color: colors.primary }]}>Ver todos</Text>
          </Pressable>
        </View>

        <FlatList
          data={featuredProviders}
          keyExtractor={(item) => item.id}
          renderItem={({ item, index }) => (
            <Animated.View entering={FadeInDown.delay(120 + index * 70).duration(350)}>
              <ProviderCard provider={item} onPress={() => handleProviderPress(item.id)} />
            </Animated.View>
          )}
          scrollEnabled={false}
        />

        <Button
          title="Explorar Categorias"
          onPress={() => router.push('/(client)/categories')}
          variant="secondary"
          size="large"
          style={{ marginTop: 16 }}
        />
      </ScrollView>

      <Modal visible={notificationsVisible} transparent animationType="slide" onRequestClose={() => setNotificationsVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.foreground }]}>Notificações</Text>
              <Pressable onPress={() => setNotificationsVisible(false)}>
                <MaterialIcons name="close" size={24} color={colors.foreground} />
              </Pressable>
            </View>
            {notifications.length === 0 ? (
              <Text style={[styles.emptyText, { color: '#FFFFFF' }]}>Nenhuma notificação por enquanto.</Text>
            ) : (
              notifications.map((notification) => (
                <View key={notification.id} style={[styles.notificationItem, { borderBottomColor: colors.border }]}> 
                  <Text style={[styles.notificationTitle, { color: '#FFFFFF' }]}>{notification.title}</Text>
                  <Text style={[styles.notificationMessage, { color: '#FFFFFF' }]}>{notification.message}</Text>
                </View>
              ))
            )}
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
    paddingBottom: 110,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
  },
  greeting: {
    fontSize: 14,
    fontWeight: '500',
  },
  userName: {
    fontSize: 20,
    fontWeight: '700',
  },
  notificationButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  badge: {
    width: 12,
    height: 12,
    borderRadius: 6,
    position: 'absolute',
    top: 8,
    right: 8,
  },
  mapContainer: {
    borderRadius: 16,
    marginBottom: 24,
    borderWidth: 1,
    overflow: 'hidden',
  },
  mapHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  mapCanvas: {
    height: 180,
    marginHorizontal: 14,
    borderRadius: 14,
    overflow: 'hidden',
    position: 'relative',
  },
  mapRoad: {
    position: 'absolute',
    height: 18,
    borderRadius: 10,
    opacity: 0.8,
  },
  mapRoadOne: {
    width: 340,
    top: 72,
    left: -20,
    transform: [{ rotate: '-18deg' }],
  },
  mapRoadTwo: {
    width: 290,
    top: 108,
    left: 45,
    transform: [{ rotate: '28deg' }],
  },
  mapMarker: {
    position: 'absolute',
    width: 42,
    height: 42,
    borderRadius: 21,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    elevation: 2,
  },
  mapText: {
    fontSize: 16,
    fontWeight: '700',
  },
  mapSubtext: {
    fontSize: 12,
    marginTop: 4,
  },
  selectedProviderBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  selectedProviderText: {
    flex: 1,
  },
  selectedProviderName: {
    fontSize: 14,
    fontWeight: '700',
  },
  selectedProviderMeta: {
    fontSize: 12,
    marginTop: 2,
  },
  routeButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  routeButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 12,
  },
  categoriesHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
  },
  seeAll: {
    fontSize: 14,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 20,
    maxHeight: '70%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  notificationItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  notificationTitle: {
    fontSize: 14,
    fontWeight: '700',
    marginBottom: 4,
  },
  notificationMessage: {
    fontSize: 13,
    lineHeight: 18,
  },
  emptyText: {
    fontSize: 14,
    paddingVertical: 20,
    textAlign: 'center',
  },
});
