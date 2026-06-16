import React, { useState } from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { ScreenContainer } from '@/components/screen-container';
import { TextInput } from '@/components/TextInput';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';
import { useAuth } from '@/contexts/AuthContext';

export default function SignupScreen() {
  const router = useRouter();
  const colors = useColors();
  const { signup, userType } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignup = async () => {
    if (!name || !email || !phone || !password || !confirmPassword) {
      alert('Por favor, preencha todos os campos');
      return;
    }

    if (password !== confirmPassword) {
      alert('As senhas não coincidem');
      return;
    }

    setLoading(true);
    try {
      await signup(
        {
          name,
          email,
          phone,
          address,
          password,
        },
        userType
      );

      if (userType === 'client') {
        router.replace('/(client)/(tabs)');
      } else if (userType === 'provider') {
        router.replace('/(provider)/(tabs)');
      }
    } catch (error) {
      alert('Erro ao fazer cadastro. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer
      containerClassName="bg-background"
      className="flex-1"
    >
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.header}>
          <Pressable onPress={() => router.back()}>
            <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
          </Pressable>
          <Text style={[styles.title, { color: colors.foreground }]}>
            Novo Cadastro
          </Text>
        </View>

        <View style={styles.form}>
          <Text style={[styles.label, { color: colors.foreground }]}>
            Nome Completo
          </Text>
          <TextInput
            placeholder="Seu nome"
            value={name}
            onChangeText={setName}
            icon="person"
          />

          <Text style={[styles.label, { color: colors.foreground }]}>
            Email
          </Text>
          <TextInput
            placeholder="seu@email.com"
            value={email}
            onChangeText={setEmail}
            icon="mail"
            keyboardType="email-address"
          />

          <Text style={[styles.label, { color: colors.foreground }]}>
            Telefone
          </Text>
          <TextInput
            placeholder="(11) 99999-9999"
            value={phone}
            onChangeText={setPhone}
            icon="phone"
            keyboardType="phone-pad"
          />

          <Text style={[styles.label, { color: colors.foreground }]}>
            Endereço
          </Text>
          <TextInput
            placeholder="Rua, número - Cidade"
            value={address}
            onChangeText={setAddress}
            icon="location-on"
          />

          <Text style={[styles.label, { color: colors.foreground }]}>
            Senha
          </Text>
          <TextInput
            placeholder="Sua senha"
            value={password}
            onChangeText={setPassword}
            icon="lock"
            secureTextEntry
          />

          <Text style={[styles.label, { color: colors.foreground }]}>
            Confirmar Senha
          </Text>
          <TextInput
            placeholder="Confirme sua senha"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            icon="lock"
            secureTextEntry
          />

          <Button
            title={loading ? 'Cadastrando...' : 'Cadastrar'}
            onPress={handleSignup}
            disabled={loading}
            size="large"
            style={{ marginTop: 24 }}
          />

          <View style={styles.footer}>
            <Text style={[styles.footerText, { color: '#666666' }]}>
              Já tem conta?{' '}
            </Text>
            <Pressable onPress={() => router.push('/(auth)/login')}>
              <Text style={[styles.footerLink, { color: colors.primary }]}>
                Entrar
              </Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    marginLeft: 16,
    flex: 1,
  },
  form: {
    flex: 1,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
  },
  footerText: {
    fontSize: 14,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '600',
  },
});
