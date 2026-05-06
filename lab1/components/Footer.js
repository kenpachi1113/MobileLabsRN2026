import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Footer() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Божко Кирило, ВТ-22-2</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    borderTopWidth: 0.5,
    borderTopColor: '#ccc',
    paddingVertical: 8,
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 12,
    fontStyle: 'italic',
    color: '#666',
  },
});
