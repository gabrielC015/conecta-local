import React, { useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Pressable, FlatList, Modal, Alert } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';

export default function ProviderDetailScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const { providers, toggleFavorite, isFavorite, hireService, ensureConversationForProvider } = useAppData();
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);
  const [serviceModalVisible, setServiceModalVisible] = useState(false);

  const provider = providers.find((p) => p.id === id);

  if (!provider) {
    return (
      <ScreenContainer>
        <Text style={{ color: colors.foreground }}>Prestador não encontrado</Text>
      </ScreenContainer>
    );
  }

  const selectedService = provider.services.find((service) => service.id === selectedServiceId);
  const favorite = isFavorite(provider.id);

  const handleHire = () => {
    if (!selectedServiceId) {
      setServiceModalVisible(true);
      return;
    }

    const contract = hireService(
      provider.id,
      selectedServiceId,
      user?.name || 'Cliente',
      user?.id || 'current-client',
      user?.address || 'Endereço do cliente'
    );

    if (contract) {
      Alert.alert('Serviço solicitado', `Sua solicitação de ${contract.serviceName} foi enviada para ${provider.name}.`);
      setServiceModalVisible(false);
    }
  };

  const handleMessage = () => {
    const conversationId = ensureConversationForProvider(provider, user?.id || 'current-client');
    router.push(`/(client)/chat/${conversationId}`);
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
          </Pressable>
          <Pressable onPress={() => toggleFavorite(provider.id)}>
            <MaterialIcons name={favorite ? 'favorite' : 'favorite-border'} size={26} color={colors.primary} />
          </Pressable>
        </View>

        <Image source={{ uri: provider.photo }} style={styles.photo} />

        <Animated.View entering={FadeInDown.duration(350)} style={styles.info}>
          <View style={styles.nameRow}>
            <View style={styles.nameInfo}>
              <Text style={[styles.name, { color: colors.foreground }]}>{provider.name}</Text>
              <View style={styles.ratingRow}>
                <MaterialIcons name="star" size={16} color="#FFB800" />
                <Text style={[styles.rating, { color: colors.foreground }]}>{provider.rating.toFixed(1)}</Text>
                <Text style={[styles.reviews, { color: colors.muted }]}>({provider.reviews} avaliações)</Text>
              </View>
            </View>
            {provider.available && (
              <View style={[styles.badge, { backgroundColor: colors.success }]}> 
                <Text style={styles.badgeText}>Disponível</Text>
              </View>
            )}
          </View>

          <View style={[styles.infoBox, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
            <View style={styles.infoItem}>
              <MaterialIcons name="location-on" size={20} color={colors.primary} />
              <Text style={[styles.infoText, { color: colors.foreground }]}>{provider.distance} km de distância</Text>
            </View>
            <View style={styles.infoItemLast}>
              <MaterialIcons name="phone" size={20} color={colors.primary} />
              <Text style={[styles.infoText, { color: colors.foreground }]}>{provider.phone}</Text>
            </View>
          </View>

          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Sobre</Text>
            <Text style={[styles.description, { color: colors.muted }]}>{provider.description}</Text>
          </View>

          <View>
            <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Serviços</Text>
            <FlatList
              data={provider.services}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => {
                const selected = selectedServiceId === item.id;
                return (
                  <Pressable
                    onPress={() => setSelectedServiceId(item.id)}
                    style={[
                      styles.serviceItem,
                      {
                        borderBottomColor: colors.border,
                        backgroundColor: selected ? `${colors.primary}14` : 'transparent',
                      },
                    ]}
                  >
                    <View style={styles.serviceInfo}>
                      <Text style={[styles.serviceName, { color: colors.foreground }]}>{item.name}</Text>
                      <Text style={[styles.serviceDescription, { color: colors.muted }]}>{item.description}</Text>
                    </View>
                    <View style={styles.serviceRight}>
                      <Text style={[styles.servicePrice, { color: colors.primary }]}>R$ {item.price}</Text>
                      <MaterialIcons name={selected ? 'radio-button-checked' : 'radio-button-unchecked'} size={20} color={colors.primary} />
                    </View>
                  </Pressable>
                );
              }}
              scrollEnabled={false}
            />
          </View>
        </Animated.View>

        <View style={styles.actions}>
          {selectedService && (
            <Text style={[styles.selectedText, { color: colors.muted }]}>Selecionado: {selectedService.name}</Text>
          )}
          <Button title="Contratar" onPress={handleHire} size="large" style={{ marginBottom: 12 }} />
          <Button title="Enviar Mensagem" onPress={handleMessage} variant="secondary" size="large" />
        </View>
      </ScrollView>

      <Modal transparent visible={serviceModalVisible} animationType="slide" onRequestClose={() => setServiceModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.foreground }]}>Escolha o serviço</Text>
              <Pressable onPress={() => setServiceModalVisible(false)}>
                <MaterialIcons name="close" size={24} color={colors.foreground} />
              </Pressable>
            </View>
            {provider.services.map((service) => (
              <Pressable
                key={service.id}
                onPress={() => setSelectedServiceId(service.id)}
                style={[styles.modalServiceItem, { borderColor: selectedServiceId === service.id ? colors.primary : colors.border }]}
              >
                <View style={styles.serviceInfo}>
                  <Text style={[styles.serviceName, { color: colors.foreground }]}>{service.name}</Text>
                  <Text style={[styles.serviceDescription, { color: colors.muted }]}>{service.description}</Text>
                </View>
                <Text style={[styles.servicePrice, { color: colors.primary }]}>R$ {service.price}</Text>
              </Pressable>
            ))}
            <Button title="Confirmar contratação" onPress={handleHire} size="large" style={{ marginTop: 16 }} />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingBottom: 120,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  photo: {
    width: '100%',
    height: 250,
    marginBottom: 16,
  },
  info: {
    paddingHorizontal: 16,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  nameInfo: {
    flex: 1,
    marginRight: 12,
  },
  name: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 4,
  },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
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
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '600',
  },
  infoBox: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoItemLast: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 13,
    marginLeft: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
    marginTop: 16,
  },
  description: {
    fontSize: 13,
    lineHeight: 20,
  },
  serviceItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderBottomWidth: 1,
    borderRadius: 8,
  },
  serviceInfo: {
    flex: 1,
  },
  serviceRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  serviceName: {
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
  },
  serviceDescription: {
    fontSize: 12,
  },
  servicePrice: {
    fontSize: 14,
    fontWeight: '700',
    marginLeft: 12,
    marginRight: 8,
  },
  actions: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  selectedText: {
    fontSize: 12,
    marginBottom: 8,
    textAlign: 'center',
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
  modalServiceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
    marginBottom: 10,
  },
});
