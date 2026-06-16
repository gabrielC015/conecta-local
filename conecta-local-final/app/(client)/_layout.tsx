import { Redirect, Stack } from 'expo-router';
import { useAuth } from '@/contexts/AuthContext';

export default function ClientLayout() {
  const { user, userType, isLoading } = useAuth();

  if (isLoading) {
    return null;
  }

  if (!user || userType !== 'client') {
    return <Redirect href="/(auth)/splash" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="categories" />
      <Stack.Screen name="provider/[id]" />
      <Stack.Screen name="chat/[id]" />
      <Stack.Screen name="category/[id]" />
    </Stack>
  );
}
