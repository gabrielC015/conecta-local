import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { ConversationCard } from '@/components/ConversationCard';
import { useColors } from '@/hooks/use-colors';
import { useRouter } from 'expo-router';
import { useAppData } from '@/contexts/AppDataContext';

export default function ProviderChatScreen() {
  const router = useRouter();
  const colors = useColors();
  const { conversations } = useAppData();

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1">
      <Animated.View entering={FadeInDown.duration(350)} style={styles.header}>
        <Text style={[styles.title, { color: colors.foreground }]}>Mensagens</Text>
      </Animated.View>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 45).duration(300)}>
            <ConversationCard
              {...item}
              timestamp={new Date(item.timestamp)}
              onPress={() => router.push(`/(provider)/chat/${item.id}`)}
            />
          </Animated.View>
        )}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.border }]} />}
      />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    marginBottom: 20,
    paddingHorizontal: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
  },
  listContent: {
    paddingBottom: 110,
  },
  separator: {
    height: 1,
  },
});
