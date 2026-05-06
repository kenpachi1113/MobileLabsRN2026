import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function NotFound() {
  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle-outline" size={72} color="#E74C3C" />
      <Text style={styles.title}>Екран не знайдено</Text>
      <Link href="/" asChild>
        <TouchableOpacity style={styles.btn}>
          <Text style={styles.btnText}>На головну</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16 },
  title: { fontSize: 20, fontWeight: '700', color: '#1A1A2E' },
  btn: { backgroundColor: '#4A90E2', paddingVertical: 12, paddingHorizontal: 28, borderRadius: 12 },
  btnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
