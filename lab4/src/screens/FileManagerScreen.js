import React, { useState, useEffect, useCallback, useLayoutEffect } from 'react';
import {
  View, Text, FlatList, TouchableOpacity, StyleSheet,
  Modal, TextInput, Alert, ActivityIndicator, BackHandler,
} from 'react-native';
import * as FileSystem from 'expo-file-system';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

const ROOT = FileSystem.documentDirectory;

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

function getIcon(name, isDir) {
  if (isDir) return { name: 'folder', color: '#F5A623' };
  const ext = name.split('.').pop()?.toLowerCase();
  const map = {
    txt: { name: 'document-text', color: '#4A90E2' },
    pdf: { name: 'document', color: '#E74C3C' },
    jpg: { name: 'image', color: '#2ECC71' },
    jpeg: { name: 'image', color: '#2ECC71' },
    png: { name: 'image', color: '#2ECC71' },
    json: { name: 'code-slash', color: '#9B59B6' },
    js: { name: 'code-slash', color: '#F39C12' },
  };
  return map[ext] || { name: 'document-outline', color: '#888' };
}

export default function FileManagerScreen({ navigation }) {
  const [pathStack, setPathStack] = useState([ROOT]);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [storage, setStorage] = useState({ total: 0, free: 0 });

  const [folderModal, setFolderModal] = useState(false);
  const [folderName, setFolderName] = useState('');

  const [fileModal, setFileModal] = useState(false);
  const [fileName, setFileName] = useState('');
  const [fileContent, setFileContent] = useState('');

  const currentDir = pathStack[pathStack.length - 1];

  const loadDirectory = useCallback(async (dir) => {
    setLoading(true);
    try {
      const names = await FileSystem.readDirectoryAsync(dir);
      const withInfo = await Promise.all(
        names.map(async (name) => {
          const uri = dir + name;
          const info = await FileSystem.getInfoAsync(uri, { size: true });
          return {
            name,
            uri,
            isDirectory: info.isDirectory,
            size: info.size,
            modificationTime: info.modificationTime,
          };
        })
      );
      withInfo.sort((a, b) => {
        if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
      setItems(withInfo);
    } catch (e) {
      Alert.alert('Помилка', e.message);
    }
    setLoading(false);
  }, []);

  const loadStorage = useCallback(async () => {
    try {
      const free = await FileSystem.getFreeDiskStorageAsync();
      const total = await FileSystem.getTotalDiskCapacityAsync();
      setStorage({ total, free });
    } catch {}
  }, []);

  useEffect(() => {
    loadDirectory(currentDir);
  }, [currentDir]);

  useEffect(() => {
    loadStorage();
  }, []);

  // Reload on screen focus (after returning from FileViewer)
  useFocusEffect(
    useCallback(() => {
      loadDirectory(currentDir);
    }, [currentDir])
  );

  // Android back button — go up directory
  useEffect(() => {
    const handler = BackHandler.addEventListener('hardwareBackPress', () => {
      if (pathStack.length > 1) {
        goUp();
        return true;
      }
      return false;
    });
    return () => handler.remove();
  }, [pathStack]);

  const goUp = () => setPathStack(prev => prev.slice(0, -1));

  // Update header
  useLayoutEffect(() => {
    const name = pathStack.length === 1
      ? 'Файловий менеджер'
      : decodeURI(currentDir.replace(/\/$/, '').split('/').filter(Boolean).pop());

    navigation.setOptions({
      title: name,
      headerLeft: pathStack.length > 1
        ? () => (
          <TouchableOpacity onPress={goUp} style={{ paddingLeft: 16, paddingRight: 8 }}>
            <Ionicons name="chevron-up" size={24} color="#fff" />
          </TouchableOpacity>
        )
        : undefined,
    });
  }, [pathStack, navigation]);

  const handleItemPress = (item) => {
    if (item.isDirectory) {
      setPathStack(prev => [...prev, item.uri + '/']);
    } else if (item.name.toLowerCase().endsWith('.txt')) {
      navigation.navigate('FileViewer', { uri: item.uri, name: item.name });
    } else {
      navigation.navigate('FileInfo', { item });
    }
  };

  const handleDelete = (item) => {
    Alert.alert('Видалити?', `Видалити "${item.name}"?`, [
      { text: 'Скасувати', style: 'cancel' },
      {
        text: 'Видалити', style: 'destructive',
        onPress: async () => {
          try {
            await FileSystem.deleteAsync(item.uri, { idempotent: true });
            loadDirectory(currentDir);
          } catch (e) {
            Alert.alert('Помилка', e.message);
          }
        },
      },
    ]);
  };

  const handleCreateFolder = async () => {
    if (!folderName.trim()) return;
    try {
      await FileSystem.makeDirectoryAsync(currentDir + folderName.trim(), { intermediates: true });
      setFolderModal(false);
      setFolderName('');
      loadDirectory(currentDir);
    } catch (e) {
      Alert.alert('Помилка', e.message);
    }
  };

  const handleCreateFile = async () => {
    if (!fileName.trim()) return;
    let name = fileName.trim();
    if (!name.toLowerCase().endsWith('.txt')) name += '.txt';
    try {
      await FileSystem.writeAsStringAsync(currentDir + name, fileContent);
      setFileModal(false);
      setFileName('');
      setFileContent('');
      loadDirectory(currentDir);
    } catch (e) {
      Alert.alert('Помилка', e.message);
    }
  };

  const used = storage.total - storage.free;
  const usedPct = storage.total > 0 ? used / storage.total : 0;

  const breadcrumb = pathStack
    .map((p, i) => i === 0 ? '~' : decodeURI(p.replace(/\/$/, '').split('/').filter(Boolean).pop()))
    .join(' / ');

  const renderItem = ({ item }) => {
    const icon = getIcon(item.name, item.isDirectory);
    return (
      <TouchableOpacity style={styles.item} onPress={() => handleItemPress(item)} activeOpacity={0.7}>
        <Ionicons name={icon.name} size={28} color={icon.color} style={styles.itemIcon} />
        <View style={styles.itemInfo}>
          <Text style={styles.itemName} numberOfLines={1}>{item.name}</Text>
          <Text style={styles.itemMeta}>
            {item.isDirectory ? 'Папка' : formatBytes(item.size)}
            {' · '}{formatDate(item.modificationTime)}
          </Text>
        </View>
        <TouchableOpacity onPress={() => navigation.navigate('FileInfo', { item })} style={styles.actionBtn}>
          <Ionicons name="information-circle-outline" size={22} color="#4A90E2" />
        </TouchableOpacity>
        <TouchableOpacity onPress={() => handleDelete(item)} style={styles.actionBtn}>
          <Ionicons name="trash-outline" size={22} color="#E74C3C" />
        </TouchableOpacity>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Storage stats */}
      <View style={styles.storageCard}>
        <View style={styles.storageRow}>
          <StorageStat label="Всього" value={formatBytes(storage.total)} color="#1A1A2E" />
          <StorageStat label="Вільно" value={formatBytes(storage.free)} color="#2ECC71" />
          <StorageStat label="Зайнято" value={formatBytes(used)} color="#E74C3C" />
        </View>
        <View style={styles.storageBar}>
          <View style={[styles.storageBarFill, { width: `${Math.min(usedPct * 100, 100)}%` }]} />
        </View>
      </View>

      {/* Breadcrumb */}
      <View style={styles.breadcrumb}>
        <Ionicons name="folder-open-outline" size={13} color="#888" />
        <Text style={styles.breadcrumbText} numberOfLines={1}>{breadcrumb}</Text>
      </View>

      {/* File list */}
      {loading ? (
        <ActivityIndicator style={{ flex: 1 }} color="#4A90E2" size="large" />
      ) : (
        <FlatList
          data={items}
          keyExtractor={item => item.uri}
          renderItem={renderItem}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Ionicons name="folder-open-outline" size={48} color="#DDD" />
              <Text style={styles.emptyText}>Папка порожня</Text>
            </View>
          }
          contentContainerStyle={items.length === 0 && { flex: 1 }}
        />
      )}

      {/* FAB */}
      <View style={styles.fab}>
        <TouchableOpacity style={[styles.fabBtn, { backgroundColor: '#4A90E2' }]} onPress={() => setFileModal(true)}>
          <Ionicons name="document-text-outline" size={20} color="#fff" />
          <Text style={styles.fabLabel}>Файл</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.fabBtn, { backgroundColor: '#F5A623' }]} onPress={() => setFolderModal(true)}>
          <Ionicons name="folder-outline" size={20} color="#fff" />
          <Text style={styles.fabLabel}>Папка</Text>
        </TouchableOpacity>
      </View>

      {/* Create folder modal */}
      <Modal visible={folderModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Нова папка</Text>
            <TextInput
              style={styles.input}
              placeholder="Назва папки"
              value={folderName}
              onChangeText={setFolderName}
              autoFocus
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.btnCancel} onPress={() => { setFolderModal(false); setFolderName(''); }}>
                <Text style={styles.btnCancelText}>Скасувати</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnConfirm} onPress={handleCreateFolder}>
                <Text style={styles.btnConfirmText}>Створити</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Create file modal */}
      <Modal visible={fileModal} transparent animationType="fade">
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Новий файл .txt</Text>
            <TextInput
              style={styles.input}
              placeholder="Назва файлу"
              value={fileName}
              onChangeText={setFileName}
              autoFocus
            />
            <TextInput
              style={[styles.input, { height: 100, textAlignVertical: 'top' }]}
              placeholder="Початковий вміст..."
              value={fileContent}
              onChangeText={setFileContent}
              multiline
            />
            <View style={styles.modalBtns}>
              <TouchableOpacity style={styles.btnCancel} onPress={() => { setFileModal(false); setFileName(''); setFileContent(''); }}>
                <Text style={styles.btnCancelText}>Скасувати</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnConfirm} onPress={handleCreateFile}>
                <Text style={styles.btnConfirmText}>Створити</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const StorageStat = ({ label, value, color }) => (
  <View style={{ alignItems: 'center', flex: 1 }}>
    <Text style={{ fontSize: 11, color: '#888', marginBottom: 2 }}>{label}</Text>
    <Text style={{ fontSize: 14, fontWeight: '700', color }}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  storageCard: {
    backgroundColor: '#fff', margin: 12, borderRadius: 14, padding: 14,
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  storageRow: { flexDirection: 'row', marginBottom: 10 },
  storageBar: { height: 6, backgroundColor: '#F0F0F0', borderRadius: 3, overflow: 'hidden' },
  storageBarFill: { height: '100%', backgroundColor: '#4A90E2', borderRadius: 3 },
  breadcrumb: {
    flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16,
    paddingBottom: 6, gap: 6,
  },
  breadcrumbText: { fontSize: 12, color: '#888', flex: 1 },
  item: {
    flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff',
    paddingHorizontal: 14, paddingVertical: 12,
  },
  itemIcon: { marginRight: 12 },
  itemInfo: { flex: 1 },
  itemName: { fontSize: 15, fontWeight: '600', color: '#1A1A2E' },
  itemMeta: { fontSize: 11, color: '#888', marginTop: 2 },
  actionBtn: { padding: 6 },
  separator: { height: 1, backgroundColor: '#F0F0F0', marginLeft: 54 },
  emptyContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingBottom: 80 },
  emptyText: { color: '#BBB', fontSize: 15, marginTop: 10 },
  fab: {
    position: 'absolute', right: 16, bottom: 20,
    flexDirection: 'row', gap: 10,
  },
  fabBtn: {
    flexDirection: 'row', alignItems: 'center', gap: 6,
    paddingVertical: 12, paddingHorizontal: 16, borderRadius: 28,
    elevation: 4, shadowColor: '#000', shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2, shadowRadius: 6,
  },
  fabLabel: { color: '#fff', fontWeight: '700', fontSize: 14 },
  overlay: {
    flex: 1, backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center', alignItems: 'center', padding: 24,
  },
  modalBox: { backgroundColor: '#fff', borderRadius: 16, padding: 20, width: '100%' },
  modalTitle: { fontSize: 18, fontWeight: '700', color: '#1A1A2E', marginBottom: 14 },
  input: {
    borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10,
    paddingHorizontal: 14, paddingVertical: 10, fontSize: 15, marginBottom: 12,
  },
  modalBtns: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
  btnCancel: {
    paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10,
    borderWidth: 1, borderColor: '#E0E0E0',
  },
  btnCancelText: { color: '#888', fontWeight: '600' },
  btnConfirm: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, backgroundColor: '#4A90E2' },
  btnConfirmText: { color: '#fff', fontWeight: '700' },
});
