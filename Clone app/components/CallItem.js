import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function CallItem({ call, onPress }) {
  const getArrow = () => {
    if (call.type === 'incoming') return { icon: '↙', color: '#25D366' };
    if (call.type === 'outgoing') return { icon: '↗', color: '#25D366' };
    return { icon: '↗', color: '#FF0000' };
  };

  const arrow = getArrow();

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <Image source={{ uri: call.avatar }} style={styles.avatar} />
      <View style={styles.content}>
        <Text style={styles.name}>{call.name}</Text>
        <View style={styles.callInfo}>
          <Text style={[styles.arrow, { color: arrow.color }]}>{arrow.icon}</Text>
          <Text style={[styles.type, call.type === 'missed' && styles.missed]}>
            {call.type === 'missed' ? 'Missed' : call.type}
          </Text>
          <Text style={styles.duration}> • {call.duration}</Text>
        </View>
      </View>
      <TouchableOpacity style={styles.callBtn}>
        <Text style={styles.callIcon}>📞</Text>
      </TouchableOpacity>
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
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
    marginRight: 15,
  },
  content: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  callInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  arrow: {
    fontSize: 16,
    marginRight: 4,
  },
  type: {
    fontSize: 13,
    color: '#666',
    textTransform: 'capitalize',
  },
  missed: {
    color: '#FF0000',
  },
  duration: {
    fontSize: 13,
    color: '#666',
  },
  callBtn: {
    padding: 8,
  },
  callIcon: {
    fontSize: 22,
  },
});