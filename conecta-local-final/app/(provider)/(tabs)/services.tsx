import React, { useState } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, Modal, TextInput as RNTextInput, Alert } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { MaterialIcons } from '@expo/vector-icons';
import { Service } from '@/data/mockData';
import { useAppData } from '@/contexts/AppDataContext';

const emptyForm = { name: '', description: '', price: '' };

type ServiceForm = typeof emptyForm;

export default function ServicesScreen() {
  const colors = useColors();
  const { providers, addService, updateService, deleteService } = useAppData();
  const services = providers[0]?.services || [];
  const [modalVisible, setModalVisible] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);
  const [form, setForm] = useState<ServiceForm>(emptyForm);

  const openAdd = () => {
    setEditingService(null);
    setForm(emptyForm);
    setModalVisible(true);
  };

  const openEdit = (service: Service) => {
    setEditingService(service);
    setForm({ name: service.name, description: service.description, price: String(service.price) });
    setModalVisible(true);
  };

  const handleSave = () => {
    const parsedPrice = Number(form.price.replace(',', '.'));
    if (!form.name.trim() || !form.description.trim() || !Number.isFinite(parsedPrice) || parsedPrice <= 0) {
      Alert.alert('Dados incompletos', 'Preencha nome, descrição e um preço válido para o serviço.');
      return;
    }

    const serviceData = {
      name: form.name.trim(),
      description: form.description.trim(),
      price: parsedPrice,
    };

    if (editingService) {
      updateService(editingService.id, serviceData);
    } else {
      addService(serviceData);
    }

    setModalVisible(false);
    setEditingService(null);
    setForm(emptyForm);
  };

  const confirmDelete = (service: Service) => {
    Alert.alert('Deletar serviço', `Deseja remover "${service.name}"?`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Deletar', style: 'destructive', onPress: () => deleteService(service.id) },
    ]);
  };

  const ServiceCard = ({ service, index }: { service: Service; index: number }) => (
    <Animated.View entering={FadeInDown.delay(index * 50).duration(300)} style={[styles.serviceCard, { backgroundColor: colors.surface, borderColor: colors.border }]}> 
      <View style={styles.serviceHeader}>
        <View style={styles.serviceInfo}>
          <Text style={[styles.serviceName, { color: colors.foreground }]}>{service.name}</Text>
          <Text style={[styles.serviceDescription, { color: colors.muted }]}>{service.description}</Text>
        </View>
        <Text style={[styles.servicePrice, { color: colors.primary }]}>R$ {service.price}</Text>
      </View>
      <View style={styles.actions}>
        <Pressable onPress={() => openEdit(service)} style={({ pressed }) => [styles.actionButton, { opacity: pressed ? 0.7 : 1 }]}> 
          <MaterialIcons name="edit" size={18} color={colors.primary} />
          <Text style={[styles.actionText, { color: colors.primary }]}>Editar</Text>
        </Pressable>
        <Pressable onPress={() => confirmDelete(service)} style={({ pressed }) => [styles.actionButton, { opacity: pressed ? 0.7 : 1 }]}> 
          <MaterialIcons name="delete" size={18} color={colors.error} />
          <Text style={[styles.actionText, { color: colors.error }]}>Deletar</Text>
        </Pressable>
      </View>
    </Animated.View>
  );

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <Animated.View entering={FadeInDown.duration(350)} style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Meus Serviços</Text>
      </Animated.View>

      <FlatList
        data={services}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => <ServiceCard service={item} index={index} />}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={[styles.emptyText, { color: colors.muted }]}>Nenhum serviço cadastrado.</Text>}
      />

      <Button title="Adicionar Novo Serviço" onPress={openAdd} size="large" style={{ marginTop: 16, marginBottom: 24 }} />

      <Modal transparent visible={modalVisible} animationType="slide" onRequestClose={() => setModalVisible(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.background }]}> 
            <Text style={[styles.modalTitle, { color: colors.foreground }]}>{editingService ? 'Editar serviço' : 'Adicionar novo serviço'}</Text>
            <RNTextInput
              style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]}
              placeholder="Nome do serviço"
              placeholderTextColor={colors.muted}
              value={form.name}
              onChangeText={(value) => setForm((current) => ({ ...current, name: value }))}
            />
            <RNTextInput
              style={[styles.input, styles.textArea, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]}
              placeholder="Descrição"
              placeholderTextColor={colors.muted}
              value={form.description}
              onChangeText={(value) => setForm((current) => ({ ...current, description: value }))}
              multiline
            />
            <RNTextInput
              style={[styles.input, { color: colors.foreground, borderColor: colors.border, backgroundColor: colors.surface }]}
              placeholder="Preço"
              placeholderTextColor={colors.muted}
              value={form.price}
              onChangeText={(value) => setForm((current) => ({ ...current, price: value }))}
              keyboardType="numeric"
            />
            <Button title={editingService ? 'Salvar alterações' : 'Adicionar serviço'} onPress={handleSave} size="large" style={{ marginTop: 8 }} />
            <Button title="Cancelar" onPress={() => setModalVisible(false)} variant="secondary" size="large" style={{ marginTop: 10 }} />
          </View>
        </View>
      </Modal>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: { marginBottom: 20 },
  title: { fontSize: 24, fontWeight: '700' },
  listContent: { paddingBottom: 40 },
  serviceCard: { borderRadius: 12, borderWidth: 1, marginBottom: 12, padding: 12 },
  serviceHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 },
  serviceInfo: { flex: 1 },
  serviceName: { fontSize: 14, fontWeight: '600', marginBottom: 4 },
  serviceDescription: { fontSize: 12 },
  servicePrice: { fontSize: 16, fontWeight: '700', marginLeft: 12 },
  actions: { flexDirection: 'row', gap: 12 },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingVertical: 6, paddingHorizontal: 8 },
  actionText: { fontSize: 12, fontWeight: '600' },
  emptyText: { textAlign: 'center', paddingVertical: 32, fontSize: 13 },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  modalContent: { borderTopLeftRadius: 20, borderTopRightRadius: 20, padding: 20 },
  modalTitle: { fontSize: 20, fontWeight: '700', marginBottom: 16 },
  input: { borderWidth: 1, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 14, marginBottom: 10 },
  textArea: { minHeight: 88, textAlignVertical: 'top' },
});
