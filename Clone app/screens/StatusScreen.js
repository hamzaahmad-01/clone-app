import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import StatusItem from '../components/StatusItem';
import FAB from '../components/FAB';
import { myStatus, recentStatus, viewedStatus } from '../data/status';

export default function StatusScreen({ navigation }) {
  const allData = [
    { type: 'myStatus', data: myStatus },
    ...recentStatus.map(item => ({ type: 'recent', data: item })),
    { type: 'header', text: 'Viewed updates' },
    ...viewedStatus.map(item => ({ type: 'viewed', data: item })),
  ];

  return (
    <View style={styles.container}>
      <FlatList
        data={allData}
        keyExtractor={(item, index) => item.data?.id || index.toString()}
        renderItem={({ item }) => {
          if (item.type === 'header') {
            return (
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionText}>{item.text}</Text>
              </View>
            );
          }
          return (
            <StatusItem
              status={item.data}
              isMyStatus={item.type === 'myStatus'}
              onPress={() => navigation.navigate('StatusDetail', { userName: item.data.name })}
            />
          );
        }}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
      <FAB icon="📷" onPress={() => alert('New Status')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  sectionHeader: {
    backgroundColor: '#F0F2F5',
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  sectionText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
    textTransform: 'uppercase',
  },
  separator: {
    height: 0.5,
    backgroundColor: '#E0E0E0',
    marginLeft: 82,
  },
});