import { Redirect, Stack } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

export default function ProviderLayout() {
  const { user, userType, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!user || userType !== 'provider') {
    return <Redirect href="/(auth)/splash" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="chat/[id]" />
    </Stack>
  );
}
