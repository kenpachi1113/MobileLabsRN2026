import React, { useState, useEffect, useLayoutEffect } from 'react';
import { View, TextInput, StyleSheet, TouchableOpacity, Alert, Text, ActivityIndicator } from 'react-native';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';

export default function FileViewerScreen({ route, navigation }) {
  const { uri, name } = route.params;
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(true);
  const [modified, setModified] = useState(false);

  useEffect(() => {
    FileSystem.readAsStringAsync(uri)
      .then(text => { setContent(text); setLoading(false); })
      .catch(e => { Alert.alert('Помилка', e.message); setLoading(false); });
  }, [uri]);

  const handleSave = async () => {
    try {
      await FileSystem.writeAsStringAsync(uri, content);
      setModified(false);
      Alert.alert('Збережено', 'Файл успішно збережено.');
    } catch (e) {
      Alert.alert('Помилка збереження', e.message);
    }
  };

  useLayoutEffect(() => {
    navigation.setOptions({
      title: name,
      headerRight: () => (
        <TouchableOpacity onPress={handleSave} style={{ paddingRight: 16 }}>
          <Ionicons name="save-outline" size={24} color="#fff" />
        </TouchableOpacity>
      ),
    });
  }, [navigation, name, content]);

  if (loading) {
    return <ActivityIndicator style={{ flex: 1 }} color="#4A90E2" size="large" />;
  }

  return (
    <View style={styles.container}>
      {modified && (
        <View style={styles.banner}>
          <Ionicons name="alert-circle-outline" size={14} color="#856404" />
          <Text style={styles.bannerText}>Незбережені зміни — натисніть 💾 щоб зберегти</Text>
        </View>
      )}
      <TextInput
        style={styles.editor}
        value={content}
        onChangeText={(text) => { setContent(text); setModified(true); }}
        multiline
        textAlignVertical="top"
        placeholder="Файл порожній..."
        placeholderTextColor="#CCC"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  banner: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    backgroundColor: '#FFF3CD', paddingVertical: 6, paddingHorizontal: 14,
  },
  bannerText: { color: '#856404', fontSize: 12, flex: 1 },
  editor: {
    flex: 1, padding: 16, fontSize: 15,
    color: '#1A1A2E', lineHeight: 24,
    fontFamily: 'monospace',
  },
});
