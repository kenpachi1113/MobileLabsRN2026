import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, Alert, KeyboardAvoidingView, Platform, ScrollView,
} from 'react-native';
import { Link, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const { register } = useAuth();

  const handleRegister = () => {
    if (!name.trim() || !email.trim() || !password.trim() || !confirm.trim()) {
      Alert.alert('Помилка', 'Заповніть всі поля');
      return;
    }
    if (password !== confirm) {
      Alert.alert('Помилка', 'Паролі не збігаються');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Помилка', 'Пароль має бути не менше 6 символів');
      return;
    }
    register(email.trim(), password, name.trim());
    router.replace('/');
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Stack.Screen options={{ title: 'Реєстрація' }} />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.iconBox}>
          <Ionicons name="person-add-outline" size={64} color="#4A90E2" />
          <Text style={styles.title}>Створити акаунт</Text>
          <Text style={styles.subtitle}>Зареєструйтесь, щоб продовжити</Text>
        </View>

        <View style={styles.form}>
          {[
            { label: "Ім'я", value: name, setter: setName, placeholder: "Ваше ім'я", secure: false },
            { label: 'Email', value: email, setter: setEmail, placeholder: 'example@mail.com', secure: false },
            { label: 'Пароль', value: password, setter: setPassword, placeholder: 'Мінімум 6 символів', secure: true },
            { label: 'Підтвердження паролю', value: confirm, setter: setConfirm, placeholder: 'Повторіть пароль', secure: true },
          ].map(({ label, value, setter, placeholder, secure }) => (
            <View key={label}>
              <Text style={styles.label}>{label}</Text>
              <TextInput
                style={styles.input}
                placeholder={placeholder}
                value={value}
                onChangeText={setter}
                secureTextEntry={secure}
                autoCapitalize={label === 'Email' ? 'none' : 'words'}
                autoCorrect={false}
                keyboardType={label === 'Email' ? 'email-address' : 'default'}
              />
            </View>
          ))}

          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Зареєструватися</Text>
          </TouchableOpacity>

          <Link href="/login" style={styles.link}>
            Вже є акаунт? Увійти
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: '#F0F4F8', padding: 24 },
  iconBox: { alignItems: 'center', paddingVertical: 24 },
  title: { fontSize: 26, fontWeight: '800', color: '#1A1A2E', marginTop: 12 },
  subtitle: { fontSize: 15, color: '#888', marginTop: 4 },
  form: { backgroundColor: '#fff', borderRadius: 16, padding: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.08, shadowRadius: 6 },
  label: { fontSize: 13, fontWeight: '600', color: '#555', marginBottom: 6, marginTop: 12 },
  input: { borderWidth: 1, borderColor: '#E0E0E0', borderRadius: 10, paddingHorizontal: 14, paddingVertical: 12, fontSize: 15, backgroundColor: '#FAFAFA' },
  button: { backgroundColor: '#4A90E2', borderRadius: 12, paddingVertical: 14, alignItems: 'center', marginTop: 24 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  link: { textAlign: 'center', color: '#4A90E2', marginTop: 16, fontSize: 14, fontWeight: '600' },
});
