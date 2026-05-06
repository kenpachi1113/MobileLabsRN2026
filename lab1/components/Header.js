import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function Header() {
  return (
    <SafeAreaView edges={['top']} style={styles.safe}>
      <View style={styles.container}>
        <View style={styles.logoBlock}>
          <View style={styles.logoIcon} />
          <Text style={styles.logoText}>{'ЖИТОМИРСЬКА\nПОЛІТЕХНІКА'}</Text>
        </View>
        <Text style={styles.title}>FirstMobileApp</Text>
        <View style={styles.spacer} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    backgroundColor: '#fff',
    borderBottomWidth: 0.5,
    borderBottomColor: '#ccc',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    height: 52,
  },
  logoBlock: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  logoIcon: {
    width: 30,
    height: 30,
    backgroundColor: '#d0e8ff',
    borderRadius: 4,
    marginRight: 6,
    borderWidth: 1,
    borderColor: '#90c0f0',
  },
  logoText: {
    fontSize: 8,
    fontWeight: '700',
    color: '#1a4a8a',
    lineHeight: 11,
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#000',
    textAlign: 'center',
    flex: 1,
  },
  spacer: { flex: 1 },
});
