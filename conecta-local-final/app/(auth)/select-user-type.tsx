import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';

export default function SelectUserTypeScreen() {
  const router = useRouter();
  const colors = useColors();
  const { setUserType } = useAuth();

  const handleSelectType = (type: 'client' | 'provider') => {
    setUserType(type);
    router.push('/(auth)/signup');
  };

  return (
    <ScreenContainer
      containerClassName="bg-background"
      className="flex-1 justify-center p-6"
    >
      <View style={styles.header}>
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <Text style={[styles.title, { color: colors.foreground }]}>
          Qual é seu perfil?
        </Text>
      </View>

      <View style={styles.options}>
        <Pressable
          onPress={() => handleSelectType('client')}
          style={({ pressed }) => [
            styles.option,
            {
              backgroundColor: colors.surface,
              borderColor: colors.primary,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: colors.primary },
            ]}
          >
            <MaterialIcons name="person" size={40} color="#FFFFFF" />
          </View>
          <Text style={[styles.optionTitle, { color: colors.foreground }]}>
            Sou Cliente
          </Text>
          <Text style={[styles.optionDescription, { color: '#666666' }]}>
            Procurando por serviços
          </Text>
        </Pressable>

        <Pressable
          onPress={() => handleSelectType('provider')}
          style={({ pressed }) => [
            styles.option,
            {
              backgroundColor: colors.surface,
              borderColor: colors.primary,
              opacity: pressed ? 0.7 : 1,
            },
          ]}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: colors.primary },
            ]}
          >
            <MaterialIcons name="build" size={40} color="#FFFFFF" />
          </View>
          <Text style={[styles.optionTitle, { color: colors.foreground }]}>
            Sou Prestador
          </Text>
          <Text style={[styles.optionDescription, { color: '#666666' }]}>
            Oferecendo serviços
          </Text>
        </Pressable>
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginLeft: 16,
    flex: 1,
  },
  options: {
    gap: 16,
  },
  option: {
    alignItems: 'center',
    padding: 24,
    borderRadius: 12,
    borderWidth: 2,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  optionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  optionDescription: {
    fontSize: 14,
  },
});
