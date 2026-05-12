import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function StatusItem({ status, isMyStatus, onPress }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.avatarContainer}>
        <View style={[
          styles.avatarBorder,
          status.viewed ? styles.viewedBorder : styles.newBorder
        ]}>
          <Image source={{ uri: status.avatar }} style={styles.avatar} />
        </View>
        {isMyStatus && (
          <View style={styles.addButton}>
            <Text style={styles.addText}>+</Text>
          </View>
        )}
      </View>
      <View style={styles.content}>
        <Text style={styles.name}>{status.name}</Text>
        <Text style={styles.time}>{status.time}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    backgroundColor: '#fff',
    alignItems: 'center',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatarBorder: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2.5,
  },
  newBorder: {
    borderColor: '#25D366',
  },
  viewedBorder: {
    borderColor: '#CCC',
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  addButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#25D366',
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#fff',
  },
  addText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    lineHeight: 18,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  time: {
    fontSize: 13,
    color: '#666',
  },
});