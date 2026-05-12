import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
} from 'react-native';
import { chats } from '../data/chat';

export default function ChatDetailScreen({ route }) {
  // Safe check for route params
  const userId = route.params?.userId;
  const userName = route.params?.userName || 'Chat';
  
  const [messageText, setMessageText] = useState('');
  const [messages, setMessages] = useState([]);
  const flatListRef = useRef(null);

  useEffect(() => {
    if (userId) {
      const chatData = chats.find(chat => chat.id === userId);
      if (chatData && chatData.messages) {
        setMessages(chatData.messages);
      }
    }
  }, [userId]);

  const sendMessage = () => {
    if (messageText.trim().length === 0) return;

    const newMessage = {
      id: Date.now().toString(),
      text: messageText.trim(),
      sender: 'me',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages(prevMessages => [...prevMessages, newMessage]);
    setMessageText('');

    setTimeout(() => {
      const replies = [
        'That sounds great! 👍',
        'I agree with you',
        'Let me think about it',
        'Sure, no problem!',
        '😊',
        'Thanks for letting me know!',
        'See you soon!',
        'Okay, got it!',
      ];
      const randomReply = replies[Math.floor(Math.random() * replies.length)];
      
      const autoReply = {
        id: (Date.now() + 1).toString(),
        text: randomReply,
        sender: 'other',
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      
      setMessages(prevMessages => [...prevMessages, autoReply]);
    }, 1500);
  };

  const renderMessage = ({ item }) => {
    const isMyMessage = item.sender === 'me';
    
    return (
      <View style={[
        styles.messageWrapper,
        isMyMessage ? styles.myMessageWrapper : styles.otherMessageWrapper
      ]}>
        <View style={[
          styles.messageBubble,
          isMyMessage ? styles.myBubble : styles.otherBubble
        ]}>
          <Text style={styles.messageText}>
            {item.text}
          </Text>
          <View style={styles.messageFooter}>
            <Text style={styles.timeText}>
              {item.time}
            </Text>
            {isMyMessage && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </View>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          renderItem={renderMessage}
          keyExtractor={item => item.id}
          style={styles.messageList}
          contentContainerStyle={styles.messageContent}
          onContentSizeChange={() => {
            if (messages.length > 0) {
              flatListRef.current?.scrollToEnd({ animated: true });
            }
          }}
          onLayout={() => {
            if (messages.length > 0) {
              flatListRef.current?.scrollToEnd({ animated: false });
            }
          }}
          ListHeaderComponent={
            <View style={styles.dateHeader}>
              <View style={styles.dateBadge}>
                <Text style={styles.dateText}>TODAY</Text>
              </View>
            </View>
          }
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No messages yet</Text>
              <Text style={styles.emptySubtext}>
                Send a message to start the conversation
              </Text>
            </View>
          }
        />

        <View style={styles.inputBar}>
          <TouchableOpacity style={styles.attachBtn}>
            <Text style={styles.attachIcon}>📎</Text>
          </TouchableOpacity>
          
          <View style={styles.inputWrapper}>
            <TextInput
              style={styles.textInput}
              placeholder="Message"
              placeholderTextColor="#999"
              value={messageText}
              onChangeText={setMessageText}
              multiline
              maxLength={500}
            />
          </View>
          
          {messageText.trim().length > 0 ? (
            <TouchableOpacity 
              style={styles.sendBtn} 
              onPress={sendMessage}
              activeOpacity={0.7}
            >
              <Text style={styles.sendIcon}>➤</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.mediaBtns}>
              <TouchableOpacity style={styles.mediaBtn}>
                <Text style={styles.mediaIcon}>📷</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.mediaBtn}>
                <Text style={styles.mediaIcon}>🎤</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ECE5DD',
  },
  messageList: {
    flex: 1,
  },
  messageContent: {
    padding: 10,
    paddingBottom: 20,
  },
  dateHeader: {
    alignItems: 'center',
    marginVertical: 10,
  },
  dateBadge: {
    backgroundColor: '#E1F3FB',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 7,
  },
  dateText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#54656F',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 100,
  },
  emptyText: {
    fontSize: 18,
    color: '#999',
    fontWeight: '500',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#999',
    marginTop: 5,
  },
  messageWrapper: {
    marginVertical: 2,
    flexDirection: 'row',
  },
  myMessageWrapper: {
    justifyContent: 'flex-end',
  },
  otherMessageWrapper: {
    justifyContent: 'flex-start',
  },
  messageBubble: {
    maxWidth: '75%',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    marginVertical: 1,
  },
  myBubble: {
    backgroundColor: '#DCF8C6',
    borderTopRightRadius: 2,
  },
  otherBubble: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 2,
  },
  messageText: {
    fontSize: 15,
    lineHeight: 20,
    color: '#303030',
  },
  messageFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    marginTop: 2,
  },
  timeText: {
    fontSize: 11,
    color: '#7F8C8D',
    marginRight: 3,
  },
  checkmark: {
    fontSize: 11,
    color: '#4FC3F7',
  },
  inputBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    backgroundColor: '#F0F0F0',
    borderTopWidth: 0.5,
    borderTopColor: '#D5D5D5',
  },
  attachBtn: {
    padding: 8,
    marginRight: 5,
  },
  attachIcon: {
    fontSize: 22,
    transform: [{ rotate: '45deg' }],
  },
  inputWrapper: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 25,
    borderWidth: 0.5,
    borderColor: '#E8E8E8',
    marginHorizontal: 5,
  },
  textInput: {
    fontSize: 15,
    paddingHorizontal: 15,
    paddingVertical: 10,
    maxHeight: 100,
    color: '#000',
  },
  sendBtn: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#008069',
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 5,
  },
  sendIcon: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  mediaBtns: {
    flexDirection: 'row',
    marginLeft: 5,
  },
  mediaBtn: {
    padding: 8,
  },
  mediaIcon: {
    fontSize: 22,
  },
});