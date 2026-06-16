import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Switch } from 'react-native';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';

export default function ProviderSettingsScreen() {
  const colors = useColors();
  const { logout } = useAuth();
  const router = useRouter();
  const [notifications, setNotifications] = useState(true);
  const [availability, setAvailability] = useState(true);

  const handleLogout = async () => {
    await logout();
    router.replace('/(auth)/splash');
  };

  return (
    <ScreenContainer
      containerClassName="bg-background"
      className="flex-1"
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Configurações
          </Text>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Notificações
          </Text>
          <View
            style={[
              styles.settingItem,
              { borderBottomColor: colors.border },
            ]}
          >
            <View style={styles.settingContent}>
              <MaterialIcons name="notifications" size={20} color={colors.primary} />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, { color: colors.foreground }]}>
                  Novos Pedidos
                </Text>
                <Text style={[styles.settingDescription, { color: colors.muted }]}>
                  Receba alertas de novos pedidos
                </Text>
              </View>
            </View>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={notifications ? colors.primary : colors.muted}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Disponibilidade
          </Text>
          <View
            style={[
              styles.settingItem,
              { borderBottomColor: colors.border },
            ]}
          >
            <View style={styles.settingContent}>
              <MaterialIcons name="schedule" size={20} color={colors.primary} />
              <View style={styles.settingText}>
                <Text style={[styles.settingLabel, { color: colors.foreground }]}>
                  Disponível para Pedidos
                </Text>
                <Text style={[styles.settingDescription, { color: colors.muted }]}>
                  Apareça nos resultados de busca
                </Text>
              </View>
            </View>
            <Switch
              value={availability}
              onValueChange={setAvailability}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor={availability ? colors.primary : colors.muted}
            />
          </View>
        </View>

        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.foreground }]}>
            Sobre
          </Text>
          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <MaterialIcons name="info" size={20} color={colors.primary} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>
              Sobre o Conecta Local
            </Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.muted} />
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <MaterialIcons name="description" size={20} color={colors.primary} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>
              Termos de Serviço
            </Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.muted} />
          </Pressable>
          <Pressable
            style={({ pressed }) => [
              styles.menuItem,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <MaterialIcons name="privacy-tip" size={20} color={colors.primary} />
            <Text style={[styles.menuText, { color: colors.foreground }]}>
              Política de Privacidade
            </Text>
            <MaterialIcons name="chevron-right" size={20} color={colors.muted} />
          </Pressable>
        </View>

        <Button
          title="Sair da Conta"
          onPress={handleLogout}
          variant="tertiary"
          size="large"
          style={{ marginTop: 24 }}
          textStyle={{ color: colors.error }}
        />
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 12,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  settingContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 12,
    flex: 1,
  },
  settingLabel: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  settingDescription: {
    fontSize: 12,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  menuText: {
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 12,
    flex: 1,
  },
});
