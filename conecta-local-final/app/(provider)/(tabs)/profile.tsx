import React, { useMemo, useState } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Modal, TextInput as RNTextInput } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProviderProfileScreen() {
  const colors = useColors();
  const { user, updateProfile } = useAuth();
  const { contracts, providers, providerWalletBalance, transfers } = useAppData();
  const [editVisible, setEditVisible] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    profession: 'Eletricista',
  });

  const provider = providers[0];
  const providerContracts = useMemo(() => contracts.filter((contract) => contract.providerId === provider.id), [contracts, provider.id]);
  const completedCount = providerContracts.filter((contract) => contract.status === 'completed').length;
  const receivedAmount = providerWalletBalance;
  const pendingAmount = providerContracts.filter((contract) => contract.status === 'accepted').reduce((sum, contract) => sum + contract.price, 0);
  const notDoneAmount = providerContracts.filter((contract) => contract.status === 'pending').reduce((sum, contract) => sum + contract.price, 0);
  const ratedContracts = providerContracts.filter((contract) => contract.rating);
  const avgRating = ratedContracts.length > 0
    ? ratedContracts.reduce((sum, contract) => sum + (contract.rating || 0), 0) / ratedContracts.length
    : user?.rating || provider.rating;

  const openEdit = () => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
      profession: form.profession || 'Eletricista',
    });
    setEditVisible(true);
  };

  const handleSaveProfile = async () => {
    await updateProfile({ name: form.name, email: form.email, phone: form.phone, address: form.address });
    setEditVisible(false);
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(350)} style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>Meu Perfil</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(60).duration(350)} style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
          <Image source={{ uri: user?.photo || provider.photo || 'https://i.pravatar.cc/150?img=1' }} style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: colors.foreground }]}>{user?.name || provider.name}</Text>
            <Text style={[styles.email, { color: colors.muted }]}>{user?.email}</Text>
            <View style={styles.ratingContainer}>
              <MaterialIcons name="star" size={16} color="#FFB800" />
              <Text style={[styles.rating, { color: colors.foreground }]}>{avgRating.toFixed(1)} ({ratedContracts.length || provider.reviews} avaliações)</Text>
            </View>
          </View>
        </Animated.View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Informações Profissionais</Text>
          <View style={[styles.infoItem, { borderBottomColor: colors.border }]}> 
            <MaterialIcons name="phone" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.foreground }]}>{user?.phone || 'Telefone não informado'}</Text>
          </View>
          <View style={[styles.infoItem, { borderBottomColor: colors.border }]}> 
            <MaterialIcons name="location-on" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.foreground }]}>{user?.address || provider.address || 'Endereço não informado'}</Text>
          </View>
          <View style={styles.infoItem}>
            <MaterialIcons name="build" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.foreground }]}>{form.profession || provider.categories[0]}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Carteira</Text>
          <View style={[styles.walletCard, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
            <Text style={[styles.walletLabel, { color: colors.muted }]}>Valores recebidos</Text>
            <Text style={[styles.walletBalance, { color: colors.primary }]}>R$ {receivedAmount.toFixed(2)}</Text>
            <View style={styles.walletGrid}>
              <View style={[styles.walletBox, { borderColor: colors.border }]}> 
                <Text style={[styles.walletBoxValue, { color: colors.foreground }]}>R$ {pendingAmount.toFixed(2)}</Text>
                <Text style={[styles.walletBoxLabel, { color: colors.muted }]}>Pendente</Text>
              </View>
              <View style={[styles.walletBox, { borderColor: colors.border }]}> 
                <Text style={[styles.walletBoxValue, { color: colors.foreground }]}>R$ {notDoneAmount.toFixed(2)}</Text>
                <Text style={[styles.walletBoxLabel, { color: colors.muted }]}>Ainda não feitos</Text>
              </View>
            </View>
            <Text style={[styles.walletHint, { color: colors.muted }]}>Movimentações recebidas: {transfers.filter((transfer) => transfer.to === 'provider').length}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Estatísticas</Text>
          <View style={styles.statsContainer}>
            <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
              <Text style={[styles.statValue, { color: colors.primary }]}>{ratedContracts.length || provider.reviews}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>Avaliações</Text>
            </View>
            <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
              <Text style={[styles.statValue, { color: colors.primary }]}>{avgRating.toFixed(1)}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>Classificação</Text>
            </View>
            <View style={[styles.statBox, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
              <Text style={[styles.statValue, { color: colors.primary }]}>{completedCount}</Text>
              <Text style={[styles.statLabel, { color: colors.muted }]}>Serviços</Text>
            </View>
          </View>
        </View>

        <Button title="Editar Perfil" onPress={openEdit} variant="secondary" size="large" style={{ marginBottom: 24 }} />
      </ScrollView>

      <Modal transparent visible={editVisible} animationType="slide" onRequestClose={() => setEditVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Editar perfil profissional</Text>
            {(['name', 'email', 'phone', 'address', 'profession'] as const).map((field) => (
              <RNTextInput
                key={field}
                style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]}
                placeholder={field === 'name' ? 'Nome' : field === 'email' ? 'E-mail' : field === 'phone' ? 'Telefone' : field === 'address' ? 'Endereço' : 'Profissão'}
                placeholderTextColor={colors.muted}
                value={form[field]}
                onChangeText={(value) => setForm((current) => ({ ...current, [field]: value }))}
              />
            ))}
            <Button title="Salvar alterações" onPress={handleSaveProfile} size="large" style={{ marginTop: 8 }} />
            <Button title="Cancelar" onPress={() => setEditVisible(false)} variant="secondary" size="large" style={{ marginTop: 10 }} />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: { paddingHorizontal: 16, paddingVertical: 16, paddingBottom: 120 },
  header: { marginBottom: 24 },
  title: { fontSize: 24, fontWeight: '700' },
  profileCard: { flexDirection: 'row', alignItems: 'center', padding: 16, borderRadius: 12, borderWidth: 1, marginBottom: 24 },
  avatar: { width: 80, height: 80, borderRadius: 40, marginRight: 16 },
  profileInfo: { flex: 1 },
  name: { fontSize: 18, fontWeight: '700', marginBottom: 4 },
  email: { fontSize: 12, marginBottom: 8 },
  ratingContainer: { flexDirection: 'row', alignItems: 'center' },
  rating: { fontSize: 12, fontWeight: '600', marginLeft: 4 },
  section: { marginBottom: 24 },
  sectionTitle: { fontSize: 16, fontWeight: '700', marginBottom: 12 },
  infoItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderBottomWidth: 1 },
  infoText: { fontSize: 14, marginLeft: 12, flex: 1 },
  walletCard: { borderWidth: 1, borderRadius: 14, padding: 14 },
  walletLabel: { fontSize: 12, marginBottom: 4 },
  walletBalance: { fontSize: 26, fontWeight: '800', marginBottom: 12 },
  walletGrid: { flexDirection: 'row', gap: 10, marginBottom: 8 },
  walletBox: { flex: 1, borderWidth: 1, borderRadius: 12, padding: 10 },
  walletBoxValue: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  walletBoxLabel: { fontSize: 11 },
  walletHint: { fontSize: 12 },
  statsContainer: { flexDirection: 'row', gap: 12 },
  statBox: { flex: 1, alignItems: 'center', padding: 12, borderRadius: 8, borderWidth: 1 },
  statValue: { fontSize: 20, fontWeight: '700', marginBottom: 4 },
  statLabel: { fontSize: 11 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, marginBottom: 10 },
});
