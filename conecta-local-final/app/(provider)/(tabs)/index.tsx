import React, { useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, Image, Pressable, Alert } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData, ServiceContract } from '@/contexts/AppDataContext';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProviderOrdersScreen() {
  const colors = useColors();
  const { user } = useAuth();
  const { contracts, providers, updateContractStatus } = useAppData();
  const provider = providers[0];

  const providerContracts = useMemo(
    () => contracts.filter((contract) => contract.providerId === provider.id),
    [contracts, provider.id]
  );

  const handleAcceptOrder = (contractId: string) => {
    updateContractStatus(contractId, 'accepted');
  };

  const handleRejectOrder = (contractId: string) => {
    Alert.alert('Recusar pedido', 'Deseja recusar este pedido?', [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Recusar', style: 'destructive', onPress: () => updateContractStatus(contractId, 'cancelled') },
    ]);
  };

  const handleCompleteOrder = (contractId: string) => {
    updateContractStatus(contractId, 'completed');
    Alert.alert('Serviço concluído', 'O valor do serviço foi enviado para a sua carteira.');
  };

  const getStatusInfo = (status: ServiceContract['status']) => {
    if (status === 'pending') return { label: 'Novo', color: colors.primary };
    if (status === 'accepted') return { label: 'Aceito', color: colors.success };
    if (status === 'completed') return { label: 'Concluído', color: colors.muted };
    return { label: 'Cancelado', color: colors.error };
  };

  const OrderCard = ({ order, index }: { order: ServiceContract; index: number }) => {
    const statusInfo = getStatusInfo(order.status);

    return (
      <Animated.View entering={FadeInDown.delay(index * 50).duration(300)} style={[styles.orderCard, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
        <View style={styles.orderHeader}>
          <Image source={{ uri: order.clientPhoto }} style={styles.clientPhoto} />
          <View style={styles.clientInfo}>
            <Text style={[styles.clientName, { color: colors.foreground }]}>{order.clientName}</Text>
            <Text style={[styles.service, { color: colors.muted }]}>{order.serviceName}</Text>
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusInfo.color }]}> 
            <Text style={styles.statusText}>{statusInfo.label}</Text>
          </View>
        </View>

        <View style={[styles.orderDetails, { borderTopColor: colors.border }]}> 
          <View style={styles.detailItem}>
            <MaterialIcons name="location-on" size={16} color={colors.primary} />
            <Text style={[styles.detailText, { color: colors.muted }]}>{order.address}</Text>
          </View>
          <View style={styles.detailItem}>
            <MaterialIcons name="attach-money" size={16} color={colors.primary} />
            <Text style={[styles.detailText, { color: colors.foreground, fontWeight: '600' }]}>R$ {order.price}</Text>
          </View>
        </View>

        {order.status === 'pending' && (
          <View style={styles.actions}>
            <Pressable onPress={() => handleAcceptOrder(order.id)} style={({ pressed }) => [styles.actionButton, { backgroundColor: '#000000', opacity: pressed ? 0.7 : 1 }]}> 
              <Text style={styles.acceptText}>Aceitar</Text>
            </Pressable>
            <Pressable onPress={() => handleRejectOrder(order.id)} style={({ pressed }) => [styles.actionButton, styles.rejectButton, { opacity: pressed ? 0.7 : 1 }]}> 
              <Text style={styles.rejectText}>Recusar</Text>
            </Pressable>
          </View>
        )}

        {order.status === 'accepted' && (
          <View style={styles.actions}>
            <Pressable onPress={() => handleCompleteOrder(order.id)} style={({ pressed }) => [styles.actionButton, { backgroundColor: '#000000', opacity: pressed ? 0.7 : 1 }]}> 
              <Text style={styles.acceptText}>Marcar como concluído</Text>
            </Pressable>
          </View>
        )}
      </Animated.View>
    );
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <View style={styles.header}>
        <Text style={[styles.greeting, { color: colors.muted }]}>Olá,</Text>
        <Text style={[styles.userName, { color: colors.foreground }]}>{user?.name || 'Prestador'}</Text>
      </View>

      <View style={styles.sectionHeader}>
        <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Pedidos de Serviço</Text>
        <Text style={[styles.orderCount, { color: colors.muted }]}>{providerContracts.length} pedidos</Text>
      </View>

      <FlatList
        data={providerContracts}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <OrderCard order={item} index={index} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <MaterialIcons name="inbox" size={48} color={colors.muted} />
            <Text style={[styles.emptyText, { color: colors.muted }]}>Nenhum pedido no momento</Text>
          </View>
        }
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 24 },
  greeting: { fontSize: 14, fontWeight: '500' },
  userName: { fontSize: 20, fontWeight: '700' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  sectionTitle: { fontSize: 18, fontWeight: '700' },
  orderCount: { fontSize: 12 },
  listContent: { paddingBottom: 100 },
  orderCard: { borderRadius: 12, borderWidth: 1, marginBottom: 12, overflow: 'hidden' },
  orderHeader: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  clientPhoto: { width: 48, height: 48, borderRadius: 24, marginRight: 12 },
  clientInfo: { flex: 1 },
  clientName: { fontSize: 14, fontWeight: '600', marginBottom: 2 },
  service: { fontSize: 12 },
  statusBadge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 4 },
  statusText: { color: '#FFFFFF', fontSize: 10, fontWeight: '600' },
  orderDetails: { paddingHorizontal: 12, paddingVertical: 8, borderTopWidth: 1 },
  detailItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  detailText: { fontSize: 12, marginLeft: 8, flex: 1 },
  actions: { flexDirection: 'row', padding: 12, gap: 8 },
  actionButton: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 8 },
  rejectButton: { borderWidth: 1, borderColor: '#EF4444', backgroundColor: 'transparent' },
  rejectText: { color: '#EF4444', fontSize: 12, fontWeight: '700' },
  acceptText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  emptyContainer: { alignItems: 'center', justifyContent: 'center', paddingVertical: 40 },
  emptyText: { fontSize: 14, marginTop: 12 },
});
