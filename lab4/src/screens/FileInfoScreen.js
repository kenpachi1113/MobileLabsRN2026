import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

function formatBytes(bytes) {
  if (!bytes || bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${(bytes / Math.pow(k, i)).toFixed(1)} ${sizes[i]}`;
}

function formatDate(ts) {
  if (!ts) return '—';
  return new Date(ts * 1000).toLocaleString('uk-UA');
}

function getFileType(name, isDirectory) {
  if (isDirectory) return 'Папка';
  const ext = name.split('.').pop()?.toUpperCase();
  return ext ? `${ext} файл` : 'Файл';
}

export default function FileInfoScreen({ route }) {
  const { item } = route.params;

  const rows = [
    { label: 'Назва', value: item.name, icon: 'document-text-outline' },
    { label: 'Тип', value: getFileType(item.name, item.isDirectory), icon: 'information-circle-outline' },
    { label: 'Розмір', value: item.isDirectory ? '—' : formatBytes(item.size), icon: 'scale-outline' },
    { label: 'Остання зміна', value: formatDate(item.modificationTime), icon: 'time-outline' },
    { label: 'Шлях', value: item.uri, icon: 'link-outline' },
  ];

  const isDir = item.isDirectory;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.iconBox}>
        <Ionicons
          name={isDir ? 'folder' : 'document-text'}
          size={64}
          color={isDir ? '#F5A623' : '#4A90E2'}
        />
        <Text style={styles.fileName}>{item.name}</Text>
      </View>

      <View style={styles.card}>
        {rows.map((row, i) => (
          <View key={i}>
            {i > 0 && <View style={styles.divider} />}
            <View style={styles.row}>
              <View style={styles.rowLeft}>
                <Ionicons name={row.icon} size={18} color="#4A90E2" style={{ marginRight: 8 }} />
                <Text style={styles.rowLabel}>{row.label}</Text>
              </View>
              <Text style={styles.rowValue} numberOfLines={row.label === 'Шлях' ? 3 : 1}>
                {row.value}
              </Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  content: { padding: 16 },
  iconBox: { alignItems: 'center', paddingVertical: 24 },
  fileName: { fontSize: 18, fontWeight: '700', color: '#1A1A2E', marginTop: 12, textAlign: 'center' },
  card: {
    backgroundColor: '#fff', borderRadius: 14,
    overflow: 'hidden', elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  row: {
    flexDirection: 'row', alignItems: 'flex-start',
    justifyContent: 'space-between', padding: 14,
  },
  rowLeft: { flexDirection: 'row', alignItems: 'center', flex: 0.4 },
  rowLabel: { fontSize: 14, color: '#888' },
  rowValue: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', flex: 0.6, textAlign: 'right' },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginLeft: 14 },
});
