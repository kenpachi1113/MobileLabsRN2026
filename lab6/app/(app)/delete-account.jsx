import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  KeyboardAvoidingView, Platform, Alert,
} from 'react-native';
import { router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

export default function DeleteAccountScreen() {
  const { deleteAccount } = useAuth();
  const [password, setPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDelete = () => {
    if (!password) {
      Alert.alert('Помилка', 'Введіть ваш пароль для підтвердження');
      return;
    }
    Alert.alert(
      'Видалити акаунт?',
      'Ця дія незворотна. Всі ваші дані будуть видалені назавжди.',
      [
        { text: 'Скасувати', style: 'cancel' },
        {
          text: 'Видалити',
          style: 'destructive',
          onPress: async () => {
            setLoading(true);
            try {
              await deleteAccount(password);
              router.replace('/login');
            } catch (e) {
              const msg = e.code === 'auth/wrong-password' || e.code === 'auth/invalid-credential'
                ? 'Невірний пароль'
                : e.code === 'auth/requires-recent-login'
                ? 'Потрібна повторна автентифікація'
                : e.message;
              Alert.alert('Помилка', msg);
            } finally {
              setLoading(false);
            }
          },
        },
      ],
    );
  };

  return (
    <>
      <Stack.Screen options={{ title: 'Видалення акаунту' }} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <View style={styles.container}>
          <View style={styles.warningBox}>
            <Ionicons name="warning-outline" size={48} color="#E74C3C" />
            <Text style={styles.warningTitle}>Увага!</Text>
            <Text style={styles.warningText}>
              Видалення акаунту — незворотна дія. Усі ваші дані профілю будуть повністю видалені. Для підтвердження введіть ваш поточний пароль.
            </Text>
          </View>

          <View style={styles.form}>
            <Text style={styles.label}>Поточний пароль</Text>
            <View style={styles.passwordRow}>
              <TextInput
                style={[styles.input, { flex: 1 }]}
                value={password}
                onChangeText={setPassword}
                placeholder="Введіть пароль"
                secureTextEntry={!showPass}
              />
              <TouchableOpacity onPress={() => setShowPass(p => !p)} style={styles.eyeBtn}>
                <Ionicons name={showPass ? 'eye-off-outline' : 'eye-outline'} size={22} color="#888" />
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.dangerBtn, loading && styles.btnDisabled]}
              onPress={handleDelete}
              disabled={loading}
            >
              <Ionicons name="trash-outline" size={20} color="#fff" />
              <Text style={styles.dangerBtnText}>{loading ? 'Видалення…' : 'Видалити акаунт'}</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.back()} style={styles.cancelBtn}>
              <Text style={styles.cancelText}>Скасувати</Text>
            </TouchableOpacity>
          </View>
        </View>
      </KeyboardAvoidingView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 24, backgroundColor: '#F0F4F8', justifyContent: 'center' },
  warningBox: { backgroundColor: '#FEF2F2', borderRadius: 20, padding: 24, alignItems: 'center', gap: 12, marginBottom: 24, borderWidth: 1, borderColor: '#FECACA' },
  warningTitle: { fontSize: 22, fontWeight: '800', color: '#E74C3C' },
  warningText: { fontSize: 14, color: '#7B241C', textAlign: 'center', lineHeight: 22 },
  form: { backgroundColor: '#fff', borderRadius: 20, padding: 24, elevation: 3, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 8 },
  label: { fontSize: 14, fontWeight: '600', color: '#444', marginBottom: 8 },
  passwordRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 20 },
  input: { borderWidth: 1.5, borderColor: '#E0E0E0', borderRadius: 12, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, backgroundColor: '#FAFAFA' },
  eyeBtn: { padding: 10 },
  dangerBtn: { backgroundColor: '#E74C3C', borderRadius: 14, paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnDisabled: { backgroundColor: '#F1948A' },
  dangerBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  cancelBtn: { alignItems: 'center', marginTop: 16, paddingVertical: 10 },
  cancelText: { color: '#888', fontSize: 15, fontWeight: '600' },
});
