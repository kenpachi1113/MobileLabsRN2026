import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function NotFoundScreen() {
  return (
    <View style={styles.container}>
      <Ionicons name="alert-circle-outline" size={80} color="#4A90E2" />
      <Text style={styles.title}>Екран не знайдено</Text>
      <Text style={styles.subtitle}>Запитуваний маршрут не існує</Text>
      <Link href="/" asChild>
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>На головну</Text>
        </TouchableOpacity>
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F0F4F8', padding: 24 },
  title: { fontSize: 24, fontWeight: '800', color: '#1A1A2E', marginTop: 16, marginBottom: 8 },
  subtitle: { fontSize: 15, color: '#888', marginBottom: 32 },
  button: { backgroundColor: '#4A90E2', paddingVertical: 14, paddingHorizontal: 32, borderRadius: 12 },
  buttonText: { color: '#fff', fontWeight: '700', fontSize: 16 },
});
