import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, Pressable, Modal, TextInput as RNTextInput, Alert } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const colors = useColors();
  const { user, updateProfile, updateWalletBalance } = useAuth();
  const { contracts, clientWalletBalance, transfers, addClientFunds, sendClientPayment } = useAppData();
  const walletBalance = user?.walletBalance || 0;
  const [editVisible, setEditVisible] = useState(false);
  const [contractsVisible, setContractsVisible] = useState(false);
  const [reviewsVisible, setReviewsVisible] = useState(false);
  const [form, setForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
  });
  const [fundAmount, setFundAmount] = useState('');
  const [paymentAmount, setPaymentAmount] = useState('');

  const clientContracts = useMemo(() => contracts.filter((contract) => contract.clientId === (user?.id || 'current-client') || contract.clientId === 'current-client'), [contracts, user?.id]);
  const clientReviews = useMemo(() => clientContracts.filter((contract) => contract.rating), [clientContracts]);

  const openEdit = () => {
    setForm({
      name: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      address: user?.address || '',
    });
    setEditVisible(true);
  };

  const handleSaveProfile = async () => {
    await updateProfile(form);
    setEditVisible(false);
  };

  const handleAddFunds = async () => {
    const amount = Number(fundAmount.replace(',', '.'));
    if (!Number.isFinite(amount) || amount <= 0) {
      Alert.alert('Valor inválido', 'Informe um valor válido para adicionar à carteira.');
      return;
    }
    try {
      await updateWalletBalance(amount);
      Alert.alert('Sucesso', `R$ ${amount.toFixed(2)} adicionado à carteira!`);
      setFundAmount('');
    } catch (error) {
      Alert.alert('Erro', 'Não foi possível adicionar fundos.');
    }
  };

  const handleSendPayment = () => {
    const amount = Number(paymentAmount.replace(',', '.'));
    if (!Number.isFinite(amount) || amount <= 0) {
      Alert.alert('Valor inválido', 'Informe um valor válido para enviar.');
      return;
    }
    const sent = sendClientPayment(amount, 'Pagamento enviado pelo cliente');
    if (!sent) {
      Alert.alert('Saldo insuficiente', 'Você não possui saldo suficiente para enviar esse pagamento.');
      return;
    }
    setPaymentAmount('');
    Alert.alert('Pagamento enviado', 'O valor foi enviado para a carteira do prestador.');
  };

  const renderStatus = (status: string) => {
    if (status === 'pending') return 'Pendente';
    if (status === 'accepted') return 'Aceito';
    if (status === 'completed') return 'Concluído';
    return 'Cancelado';
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <Animated.View entering={FadeInDown.duration(350)} style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>Meu Perfil</Text>
        </Animated.View>

        <Animated.View entering={FadeInDown.delay(60).duration(350)} style={[styles.profileCard, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
          <Image source={{ uri: user?.photo || 'https://i.pravatar.cc/150?img=6' }} style={styles.avatar} />
          <View style={styles.profileInfo}>
            <Text style={[styles.name, { color: colors.foreground }]}>{user?.name}</Text>
            <Text style={[styles.email, { color: colors.muted }]}>{user?.email}</Text>
            <View style={styles.ratingContainer}>
              <MaterialIcons name="star" size={16} color="#FFB800" />
              <Text style={[styles.rating, { color: colors.foreground }]}>{user?.rating || 4.8} ({user?.reviews || clientReviews.length || 12} avaliações)</Text>
            </View>
          </View>
        </Animated.View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Informações</Text>
          <View style={[styles.infoItem, { borderBottomColor: colors.border }]}> 
            <MaterialIcons name="phone" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.foreground }]}>{user?.phone || 'Telefone não informado'}</Text>
          </View>
          <View style={[styles.infoItem, { borderBottomColor: colors.border }]}> 
            <MaterialIcons name="location-on" size={20} color={colors.primary} />
            <Text style={[styles.infoText, { color: colors.foreground }]}>{user?.address || 'Endereço não informado'}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Carteira</Text>
          <View style={[styles.walletCard, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
            <Text style={[styles.walletLabel, { color: '#FFFFFF' }]}>Saldo disponível</Text>
            <Text style={[styles.walletBalance, { color: '#FFFFFF' }]}>R$ {walletBalance.toFixed(2)}</Text>
            <View style={styles.walletRow}>
              <RNTextInput
                style={[styles.walletInput, { color: '#FFFFFF', borderColor: colors.border, backgroundColor: colors.background }]}
                placeholder="Adicionar saldo"
                placeholderTextColor='#FFFFFF'
                value={fundAmount}
                onChangeText={setFundAmount}
                keyboardType="numeric"
              />
              <Pressable onPress={handleAddFunds} style={[styles.smallButton, { backgroundColor: colors.primary }]}> 
                <Text style={styles.smallButtonText}>Adicionar</Text>
              </Pressable>
            </View>
            <View style={styles.walletRow}>
              <RNTextInput
                style={[styles.walletInput, { color: '#FFFFFF', borderColor: colors.border, backgroundColor: colors.background }]}
                placeholder="Enviar valor"
                placeholderTextColor='#FFFFFF'
                value={paymentAmount}
                onChangeText={setPaymentAmount}
                keyboardType="numeric"
              />
              <Pressable onPress={handleSendPayment} style={[styles.smallButton, { backgroundColor: colors.primary }]}> 
                <Text style={styles.smallButtonText}>Enviar</Text>
              </Pressable>
            </View>
            <Text style={[styles.walletHint, { color: colors.muted }]}>Últimas movimentações: {transfers.length}</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>Histórico</Text>
          <Pressable onPress={() => setContractsVisible(true)} style={({ pressed }) => [styles.menuItem, { opacity: pressed ? 0.7 : 1 }]}> 
            <MaterialIcons name="history" size={20} color={colors.primary} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>Serviços Contratados</Text>
            <Text style={[styles.counter, { color: colors.muted }]}>{clientContracts.length}</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.muted} />
          </Pressable>
          <Pressable onPress={() => setReviewsVisible(true)} style={({ pressed }) => [styles.menuItem, { opacity: pressed ? 0.7 : 1 }]}> 
            <MaterialIcons name="star" size={20} color={colors.primary} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>Minhas Avaliações</Text>
            <Text style={[styles.counter, { color: colors.muted }]}>{clientReviews.length}</Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.muted} />
          </Pressable>
        </View>

        <Button title="Editar Perfil" onPress={openEdit} variant="secondary" size="large" style={{ marginBottom: 24 }} />
      </ScrollView>

      <Modal transparent visible={editVisible} animationType="slide" onRequestClose={() => setEditVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Editar perfil</Text>
            {(['name', 'email', 'phone', 'address'] as const).map((field) => (
              <RNTextInput
                key={field}
                style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]}
                placeholder={field === 'name' ? 'Nome' : field === 'email' ? 'E-mail' : field === 'phone' ? 'Telefone' : 'Endereço'}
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

      <Modal transparent visible={contractsVisible} animationType="slide" onRequestClose={() => setContractsVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Serviços contratados</Text>
            <ScrollView style={styles.modalList}>
              {clientContracts.map((contract) => (
                <View key={contract.id} style={[styles.historyCard, { borderColor: colors.border, backgroundColor: colors.surface }]}> 
                  <Text style={[styles.historyTitle, { color: colors.foreground }]}>{contract.serviceName}</Text>
                  <Text style={[styles.historyText, { color: colors.muted }]}>{contract.providerName} • {renderStatus(contract.status)}</Text>
                  <Text style={[styles.historyPrice, { color: colors.primary }]}>R$ {contract.price}</Text>
                </View>
              ))}
              {clientContracts.length === 0 && <Text style={[styles.emptyText, { color: colors.muted }]}>Nenhum serviço contratado ainda.</Text>}
            </ScrollView>
            <Button title="Fechar" onPress={() => setContractsVisible(false)} variant="secondary" size="large" />
          </View>
        </View>
      </Modal>

      <Modal transparent visible={reviewsVisible} animationType="slide" onRequestClose={() => setReviewsVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>Minhas avaliações</Text>
            <ScrollView style={styles.modalList}>
              {clientReviews.map((contract) => (
                <View key={contract.id} style={[styles.historyCard, { borderColor: colors.border, backgroundColor: colors.surface }]}> 
                  <Text style={[styles.historyTitle, { color: colors.foreground }]}>{contract.serviceName}</Text>
                  <Text style={[styles.historyText, { color: colors.muted }]}>{contract.providerName}</Text>
                  <Text style={[styles.historyPrice, { color: '#FFB800' }]}>{'★'.repeat(contract.rating || 0)} ({contract.rating})</Text>
                </View>
              ))}
              {clientReviews.length === 0 && <Text style={[styles.emptyText, { color: colors.muted }]}>Você ainda não possui avaliações registradas.</Text>}
            </ScrollView>
            <Button title="Fechar" onPress={() => setReviewsVisible(false)} variant="secondary" size="large" />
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
  menuItem: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  menuText: { fontSize: 14, fontWeight: '500', marginLeft: 12, flex: 1 },
  counter: { fontSize: 12, marginRight: 8 },
  walletCard: { borderWidth: 1, borderRadius: 14, padding: 14 },
  walletLabel: { fontSize: 12, marginBottom: 4 },
  walletBalance: { fontSize: 26, fontWeight: '800', marginBottom: 12 },
  walletRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  walletInput: { flex: 1, borderWidth: 1, borderRadius: 10, paddingHorizontal: 12, paddingVertical: 10, fontSize: 13 },
  smallButton: { paddingHorizontal: 12, paddingVertical: 11, borderRadius: 10 },
  smallButtonText: { color: '#FFFFFF', fontSize: 12, fontWeight: '700' },
  walletHint: { fontSize: 12, marginTop: 4 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20, maxHeight: '82%' },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, marginBottom: 10 },
  modalList: { maxHeight: 420, marginBottom: 16 },
  historyCard: { borderWidth: 1, borderRadius: 12, padding: 12, marginBottom: 10 },
  historyTitle: { fontSize: 14, fontWeight: '700', marginBottom: 4 },
  historyText: { fontSize: 12, marginBottom: 6 },
  historyPrice: { fontSize: 14, fontWeight: '700' },
  emptyText: { textAlign: 'center', paddingVertical: 24, fontSize: 13 },
});
