import React from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, router, Stack } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { products } from '../../../data/products';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <View style={styles.notFound}>
        <Ionicons name="alert-circle-outline" size={64} color="#E74C3C" />
        <Text style={styles.notFoundText}>Товар не знайдено</Text>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backBtnText}>Назад</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: product.name.length > 25 ? product.name.slice(0, 25) + '…' : product.name }} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <Image source={{ uri: product.image }} style={styles.image} />

        <View style={styles.content}>
          <View style={styles.meta}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{product.category}</Text>
            </View>
            <View style={styles.ratingRow}>
              <Ionicons name="star" size={16} color="#F5A623" />
              <Text style={styles.ratingText}>{product.rating}</Text>
            </View>
          </View>

          <Text style={styles.name}>{product.name}</Text>
          <Text style={styles.price}>{product.price.toLocaleString('uk-UA')} ₴</Text>

          <View style={[styles.stockBadge, { backgroundColor: product.inStock ? '#E8F8F0' : '#FEE8E8' }]}>
            <Ionicons
              name={product.inStock ? 'checkmark-circle' : 'close-circle'}
              size={16}
              color={product.inStock ? '#2ECC71' : '#E74C3C'}
            />
            <Text style={[styles.stockText, { color: product.inStock ? '#2ECC71' : '#E74C3C' }]}>
              {product.inStock ? 'В наявності' : 'Немає в наявності'}
            </Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.descTitle}>Опис</Text>
          <Text style={styles.description}>{product.description}</Text>

          <TouchableOpacity
            style={[styles.cartBtn, !product.inStock && styles.cartBtnDisabled]}
            disabled={!product.inStock}
          >
            <Ionicons name="cart-outline" size={20} color="#fff" />
            <Text style={styles.cartBtnText}>
              {product.inStock ? 'Додати до кошика' : 'Недоступно'}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  image: { width: '100%', height: 280, backgroundColor: '#EEE' },
  content: { padding: 20 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 },
  badge: { backgroundColor: '#EEF4FF', borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  badgeText: { fontSize: 12, fontWeight: '700', color: '#4A90E2', textTransform: 'uppercase', letterSpacing: 0.5 },
  ratingRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  ratingText: { fontSize: 14, fontWeight: '700', color: '#555' },
  name: { fontSize: 22, fontWeight: '800', color: '#1A1A2E', lineHeight: 30, marginBottom: 8 },
  price: { fontSize: 28, fontWeight: '900', color: '#4A90E2', marginBottom: 12 },
  stockBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 10, alignSelf: 'flex-start', marginBottom: 16 },
  stockText: { fontWeight: '600', fontSize: 14 },
  divider: { height: 1, backgroundColor: '#F0F0F0', marginBottom: 16 },
  descTitle: { fontSize: 16, fontWeight: '700', color: '#1A1A2E', marginBottom: 8 },
  description: { fontSize: 15, color: '#555', lineHeight: 24, marginBottom: 24 },
  cartBtn: { backgroundColor: '#4A90E2', borderRadius: 14, paddingVertical: 16, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', gap: 8 },
  cartBtnDisabled: { backgroundColor: '#CCC' },
  cartBtnText: { color: '#fff', fontWeight: '700', fontSize: 16 },
  notFound: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  notFoundText: { fontSize: 18, fontWeight: '700', color: '#1A1A2E' },
  backBtn: { backgroundColor: '#4A90E2', paddingVertical: 12, paddingHorizontal: 24, borderRadius: 10 },
  backBtnText: { color: '#fff', fontWeight: '700' },
});
