import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function StatusDetailScreen({ route }) {
  const { userName } = route.params;

  return (
    <View style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{userName}'s Status</Text>
        <Text style={styles.subtitle}>
          Status content would appear here
        </Text>
        <View style={styles.infoBox}>
          <Text style={styles.infoText}>
            📸 Photos{'\n'}
            🎥 Videos{'\n'}
            ✍️ Text updates{'\n'}
            would be displayed here
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    padding: 20,
    alignItems: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#ccc',
    marginBottom: 20,
  },
  infoBox: {
    backgroundColor: 'rgba(255,255,255,0.1)',
    padding: 15,
    borderRadius: 10,
  },
  infoText: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
    lineHeight: 24,
  },
});