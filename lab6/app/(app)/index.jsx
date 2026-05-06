import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { router, Stack, Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';

export default function HomeScreen() {
  const { user, profile, logout } = useAuth();

  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  const displayName = profile?.name || user?.email || 'Користувач';

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Головна',
          headerRight: () => (
            <TouchableOpacity onPress={handleLogout} style={{ paddingRight: 16 }}>
              <Ionicons name="log-out-outline" size={24} color="#fff" />
            </TouchableOpacity>
          ),
        }}
      />
      <ScrollView style={styles.container} contentContainerStyle={styles.content}>
        <View style={styles.avatarBox}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {displayName.charAt(0).toUpperCase()}
            </Text>
          </View>
          <Text style={styles.greeting}>Вітаємо, {displayName}!</Text>
          <Text style={styles.email}>{user?.email}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Профіль</Text>
          <InfoRow icon="person-outline" label="Ім'я" value={profile?.name || '—'} />
          <InfoRow icon="mail-outline" label="Email" value={user?.email || '—'} />
          <InfoRow icon="calendar-outline" label="Вік" value={profile?.age ? `${profile.age} р.` : '—'} />
          <InfoRow icon="location-outline" label="Місто" value={profile?.city || '—'} />
        </View>

        <Link href="/profile" asChild>
          <TouchableOpacity style={styles.btn}>
            <Ionicons name="create-outline" size={20} color="#fff" />
            <Text style={styles.btnText}>Редагувати профіль</Text>
          </TouchableOpacity>
        </Link>

        <Link href="/delete-account" asChild>
          <TouchableOpacity style={styles.dangerBtn}>
            <Ionicons name="trash-outline" size={20} color="#E74C3C" />
            <Text style={styles.dangerBtnText}>Видалити акаунт</Text>
          </TouchableOpacity>
        </Link>
      </ScrollView>
    </>
  );
}

function InfoRow({ icon, label, value }) {
  return (
    <View style={styles.infoRow}>
      <Ionicons name={icon} size={18} color="#4A90E2" />
      <Text style={styles.infoLabel}>{label}:</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  content: { padding: 20, gap: 16 },
  avatarBox: { alignItems: 'center', paddingVertical: 24, backgroundColor: '#fff', borderRadius: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6 },
  avatar: { width: 80, height: 80, borderRadius: 40, backgroundColor: '#4A90E2', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  avatarText: { color: '#fff', fontSize: 32, fontWeight: '800' },
  greeting: { fontSize: 20, fontWeight: '800', color: '#1A1A2E', marginBottom: 4 },
  email: { fontSize: 14, color: '#888' },
  card: { backgroundColor: '#fff', borderRadius: 20, padding: 20, elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.06, shadowRadius: 6 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 16 },
  infoRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: '#F5F5F5' },
  infoLabel: { fontSize: 14, color: '#888', width: 60 },
  infoValue: { fontSize: 14, fontWeight: '600', color: '#1A1A2E', flex: 1 },
  btn: { backgroundColor: '#4A90E2', borderRadius: 14, paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  dangerBtn: { borderWidth: 1.5, borderColor: '#E74C3C', borderRadius: 14, paddingVertical: 14, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8, backgroundColor: '#FEF2F2' },
  dangerBtnText: { color: '#E74C3C', fontWeight: '700', fontSize: 16 },
});
