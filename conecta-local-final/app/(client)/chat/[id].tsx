import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, StyleSheet, Pressable, TextInput as RNTextInput, KeyboardAvoidingView, Platform } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';
import { ScreenContainer } from '@/components/screen-container';
import { useColors } from '@/hooks/use-colors';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { MaterialIcons } from '@expo/vector-icons';
import { useAuth } from '@/contexts/AuthContext';
import { useAppData } from '@/contexts/AppDataContext';

export default function ChatDetailScreen() {
  const router = useRouter();
  const colors = useColors();
  const { id } = useLocalSearchParams();
  const { user } = useAuth();
  const { conversations, messagesByConversation, sendMessage } = useAppData();
  const [message, setMessage] = useState('');

  const conversationId = Array.isArray(id) ? id[0] : id;
  const conversation = conversations.find((c) => c.id === conversationId);
  const messages = useMemo(() => messagesByConversation[conversationId || ''] || [], [messagesByConversation, conversationId]);

  if (!conversation || !conversationId) {
    return (
      <ScreenContainer>
        <Text style={{ color: colors.foreground }}>Conversa não encontrada</Text>
      </ScreenContainer>
    );
  }

  const handleSendMessage = () => {
    if (message.trim()) {
      sendMessage(conversationId, message, 'client', user?.name || 'Você', user?.id);
      console.log('[CHAT CLIENT] Mensagem enviada:', { userId: user?.id, conversationId, message });
      setMessage('');
    }
  };

  return (
    <ScreenContainer containerClassName="bg-background" className="flex-1" edges={['top', 'left', 'right']}>
      <View style={[styles.header, { borderBottomColor: colors.border }]}> 
        <Pressable onPress={() => router.back()}>
          <MaterialIcons name="arrow-back" size={24} color={colors.foreground} />
        </Pressable>
        <View style={styles.headerInfo}>
          <Text style={[styles.headerName, { color: colors.foreground }]}>{conversation.name}</Text>
          <Text style={[styles.headerStatus, { color: colors.muted }]}>Online</Text>
        </View>
        <Pressable>
          <MaterialIcons name="call" size={24} color={colors.primary} />
        </Pressable>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => {
          const isSent = item.senderId === 'client' || item.senderId === user?.id;
          return (
            <Animated.View
              entering={FadeInDown.delay(index < 5 ? index * 40 : 0).duration(280)}
              style={[styles.messageContainer, isSent ? styles.sentMessage : styles.receivedMessage]}
            >
              {!isSent && (
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>{item.senderName.charAt(0)}</Text>
                </View>
              )}
              <View style={[styles.messageBubble, { backgroundColor: isSent ? colors.primary : colors.surface }]}> 
                <Text style={[styles.messageText, { color: isSent ? '#FFFFFF' : colors.foreground }]}>{item.message}</Text>
                <Text style={[styles.messageTime, { color: isSent ? 'rgba(255,255,255,0.7)' : colors.muted }]}> 
                  {new Date(item.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}
                </Text>
              </View>
            </Animated.View>
          );
        }}
        inverted
        contentContainerStyle={styles.messagesList}
        keyboardShouldPersistTaps="handled"
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={[styles.inputContainer, { borderTopColor: colors.border }]}
      >
        <View style={styles.inputWrapper}>
          <RNTextInput
            style={[styles.input, { backgroundColor: colors.surface, color: colors.foreground, borderColor: colors.border }]}
            placeholder="Digite uma mensagem..."
            placeholderTextColor={colors.muted}
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <Pressable
            onPress={handleSendMessage}
            style={({ pressed }) => [
              styles.sendButton,
              { backgroundColor: colors.primary, opacity: pressed ? 0.8 : 1 },
            ]}
          >
            <MaterialIcons name="send" size={20} color="#FFFFFF" />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  headerInfo: {
    flex: 1,
    marginLeft: 12,
  },
  headerName: {
    fontSize: 16,
    fontWeight: '600',
  },
  headerStatus: {
    fontSize: 12,
  },
  messagesList: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  messageContainer: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-end',
  },
  sentMessage: {
    justifyContent: 'flex-end',
  },
  receivedMessage: {
    justifyContent: 'flex-start',
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#FF7A3D',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  messageBubble: {
    maxWidth: '80%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  messageText: {
    fontSize: 14,
  },
  messageTime: {
    fontSize: 11,
    marginTop: 4,
  },
  inputContainer: {
    borderTopWidth: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
  },
  input: {
    flex: 1,
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 14,
    borderWidth: 1,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
