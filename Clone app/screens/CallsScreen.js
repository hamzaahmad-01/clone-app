import React from 'react';
import { View, FlatList, StyleSheet, Text } from 'react-native';
import CallItem from '../components/CallItem';
import FAB from '../components/FAB';
import { calls } from '../data/calls';

export default function CallsScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <FlatList
        ListHeaderComponent={
          <View>
            <View style={styles.linkContainer}>
              <View style={styles.linkIcon}>
                <Text style={styles.linkEmoji}>🔗</Text>
              </View>
              <View>
                <Text style={styles.linkTitle}>Create call link</Text>
                <Text style={styles.linkSubtitle}>Share a link for your WhatsApp call</Text>
              </View>
            </View>
            <View style={styles.recentHeader}>
              <Text style={styles.recentText}>Recent</Text>
            </View>
          </View>
        }
        data={calls}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <CallItem
            call={item}
            onPress={() => alert(`Call ${item.name}`)}
          />
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
      <FAB icon="📞" onPress={() => alert('New Call')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F0F2F5',
  },
  linkIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#008069',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  linkEmoji: {
    fontSize: 18,
  },
  linkTitle: {
    fontSize: 16,
    fontWeight: '500',
  },
  linkSubtitle: {
    fontSize: 13,
    color: '#666',
    marginTop: 2,
  },
  recentHeader: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    backgroundColor: '#fff',
  },
  recentText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666',
  },
  separator: {
    height: 0.5,
    backgroundColor: '#E0E0E0',
    marginLeft: 82,
  },
});