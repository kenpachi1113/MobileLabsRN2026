import React from 'react';
import {
  View, Text, FlatList, Image, TouchableOpacity, StyleSheet,
} from 'react-native';
import { Link, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../../context/AuthContext';
import { products } from '../../data/products';

const ProductCard = ({ item }) => (
  <Link href={`/details/${item.id}`} asChild>
    <TouchableOpacity style={styles.card} activeOpacity={0.8}>
      <Image source={{ uri: item.image }} style={styles.cardImage} />
      <View style={styles.cardBody}>
        <View style={styles.cardBadge}>
          <Text style={styles.cardCategory}>{item.category}</Text>
        </View>
        <Text style={styles.cardName} numberOfLines={2}>{item.name}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.cardPrice}>{item.price.toLocaleString('uk-UA')} ₴</Text>
          <View style={styles.ratingRow}>
            <Ionicons name="star" size={12} color="#F5A623" />
            <Text style={styles.rating}>{item.rating}</Text>
          </View>
        </View>
        {!item.inStock && (
          <Text style={styles.outOfStock}>Немає в наявності</Text>
        )}
      </View>
    </TouchableOpacity>
  </Link>
);

export default function CatalogScreen() {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    router.replace('/login');
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Каталог товарів',
          headerRight: () => (
            <TouchableOpacity onPress={handleLogout} style={{ paddingRight: 16 }}>
              <Ionicons name="log-out-outline" size={24} color="#fff" />
            </TouchableOpacity>
          ),
        }}
      />
      <View style={styles.container}>
        <View style={styles.welcome}>
          <Text style={styles.welcomeText}>
            Вітаємо, <Text style={styles.welcomeName}>{user?.name || user?.email}!</Text>
          </Text>
          <Text style={styles.count}>{products.length} товарів</Text>
        </View>

        <FlatList
          data={products}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <ProductCard item={item} />}
          ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F0F4F8' },
  welcome: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  welcomeText: { fontSize: 14, color: '#555' },
  welcomeName: { fontWeight: '700', color: '#1A1A2E' },
  count: { fontSize: 13, color: '#888' },
  list: { paddingHorizontal: 16, paddingBottom: 20 },
  card: {
    backgroundColor: '#fff', borderRadius: 14, overflow: 'hidden',
    elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  cardImage: { width: '100%', height: 180, backgroundColor: '#EEE' },
  cardBody: { padding: 14 },
  cardBadge: {
    alignSelf: 'flex-start', backgroundColor: '#EEF4FF',
    borderRadius: 20, paddingHorizontal: 10, paddingVertical: 3, marginBottom: 6,
  },
  cardCategory: { fontSize: 11, fontWeight: '700', color: '#4A90E2', textTransform: 'uppercase', letterSpacing: 0.5 },
  cardName: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 10, lineHeight: 22 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  cardPrice: { fontSize: 18, fontWeight: '800', color: '#4A90E2' },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 3 },
  rating: { fontSize: 13, fontWeight: '600', color: '#555' },
  outOfStock: { marginTop: 6, fontSize: 12, color: '#E74C3C', fontWeight: '600' },
});
