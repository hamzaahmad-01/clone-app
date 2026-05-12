import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import ChatListItem from '../components/ChatListItem';
import FAB from '../components/FAB';
import { chats } from '../data/chat';

export default function ChatsScreen({ navigation }) {
  const handleChatPress = (chat) => {
    navigation.navigate('ChatDetail', {
      userId: chat.id,
      userName: chat.name,
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={chats}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ChatListItem
            user={item}
            onPress={() => handleChatPress(item)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
      <FAB icon="💬" onPress={() => alert('New Chat')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  separator: {
    height: 0.5,
    backgroundColor: '#E0E0E0',
    marginLeft: 82,
  },
});