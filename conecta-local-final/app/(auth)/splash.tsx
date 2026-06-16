import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { ScreenContainer } from '@/components/screen-container';
import { Button } from '@/components/Button';
import { useColors } from '@/hooks/use-colors';

export default function SplashScreen() {
  const router = useRouter();
  const colors = useColors();

  return (
    <ScreenContainer
      containerClassName="bg-background"
      className="flex-1 justify-between p-6"
    >
      <View />

      <View style={styles.center}>
        <Image
          source={require('@/assets/images/icon.png')}
          style={styles.logo}
        />
        <Text style={[styles.title, { color: '#000000' }]}>
          Conecta Local
        </Text>
        <Text style={[styles.subtitle, { color: '#666666' }]}>
          Conectando você aos melhores serviços locais
        </Text>
      </View>

      <View style={styles.buttons}>
        <Button
          title="Entrar"
          onPress={() => router.push('/(auth)/login')}
          variant="primary"
          size="large"
          style={{ borderRadius: 999 }}
        />
        <View style={{ height: 24 }} />
        <Button
          title="Cadastro"
          onPress={() => router.push('/(auth)/select-user-type')}
          variant="secondary"
          size="large"
          style={{ borderRadius: 999 }}
        />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  center: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 24,
    borderRadius: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    marginBottom: 24,
  },
  buttons: {
    width: '100%',
  },
});
