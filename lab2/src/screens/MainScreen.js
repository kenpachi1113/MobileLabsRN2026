import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { generateNews, initialNews } from '../data/newsData';

// ─── Компонент картки новини ───────────────────────────────────────────────
const NewsCard = ({ item, onPress }) => (
  <TouchableOpacity style={styles.card} onPress={() => onPress(item)} activeOpacity={0.8}>
    <Image source={{ uri: item.image }} style={styles.cardImage} />
    <View style={styles.cardBody}>
      <View style={styles.cardMeta}>
        <Text style={styles.category}>{item.category}</Text>
        <Text style={styles.date}>{item.date}</Text>
      </View>
      <Text style={styles.cardTitle} numberOfLines={2}>
        {item.title}
      </Text>
      <Text style={styles.cardDescription} numberOfLines={3}>
        {item.description}
      </Text>
    </View>
  </TouchableOpacity>
);

// ─── Шапка списку ─────────────────────────────────────────────────────────
const ListHeader = () => (
  <View style={styles.listHeader}>
    <Text style={styles.listHeaderTitle}>📰 Стрічка новин</Text>
    <Text style={styles.listHeaderSub}>Останні події у світі</Text>
  </View>
);

// ─── Футер списку ─────────────────────────────────────────────────────────
const ListFooter = ({ loading }) => (
  <View style={styles.listFooter}>
    {loading ? (
      <ActivityIndicator size="small" color="#4A90E2" />
    ) : (
      <Text style={styles.listFooterText}>— більше немає —</Text>
    )}
  </View>
);

// ─── Роздільник між елементами ────────────────────────────────────────────
const ItemSeparator = () => <View style={styles.separator} />;

// ─── Головний екран ───────────────────────────────────────────────────────
export default function MainScreen({ navigation }) {
  const [news, setNews] = useState(initialNews);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [nextId, setNextId] = useState(11);

  // Pull-to-Refresh: імітуємо мережевий запит через setTimeout
  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setNews(generateNews(1, 10));
      setNextId(11);
      setRefreshing(false);
    }, 1500);
  }, []);

  // Infinite Scroll: підвантаження наступної порції новин
  const onEndReached = useCallback(() => {
    if (loadingMore) return;
    setLoadingMore(true);
    setTimeout(() => {
      const more = generateNews(nextId, 10);
      setNews((prev) => [...prev, ...more]);
      setNextId((prev) => prev + 10);
      setLoadingMore(false);
    }, 1000);
  }, [loadingMore, nextId]);

  const handlePress = useCallback(
    (item) => {
      navigation.navigate('Details', { item });
    },
    [navigation]
  );

  return (
    <FlatList
      data={news}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <NewsCard item={item} onPress={handlePress} />}
      // ─── Візуальні компоненти списку ───────────────────────────────────
      ListHeaderComponent={<ListHeader />}
      ListFooterComponent={<ListFooter loading={loadingMore} />}
      ItemSeparatorComponent={ItemSeparator}
      // ─── Pull-to-Refresh ────────────────────────────────────────────────
      refreshing={refreshing}
      onRefresh={onRefresh}
      // ─── Infinite Scroll ────────────────────────────────────────────────
      onEndReached={onEndReached}
      onEndReachedThreshold={0.5}
      // ─── Оптимізація рендерингу ─────────────────────────────────────────
      initialNumToRender={5}
      maxToRenderPerBatch={5}
      windowSize={10}
      removeClippedSubviews={true}
      style={styles.list}
      contentContainerStyle={styles.listContent}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
    backgroundColor: '#F0F4F8',
  },
  listContent: {
    paddingBottom: 16,
  },
  // Шапка
  listHeader: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  listHeaderTitle: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1A1A2E',
  },
  listHeaderSub: {
    fontSize: 14,
    color: '#888',
    marginTop: 4,
  },
  // Картка
  card: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 14,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
  },
  cardImage: {
    width: '100%',
    height: 180,
    backgroundColor: '#DDE',
  },
  cardBody: {
    padding: 14,
  },
  cardMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  category: {
    fontSize: 12,
    fontWeight: '700',
    color: '#4A90E2',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  date: {
    fontSize: 12,
    color: '#AAA',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A2E',
    marginBottom: 6,
    lineHeight: 22,
  },
  cardDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  // Роздільник
  separator: {
    height: 12,
  },
  // Футер
  listFooter: {
    paddingVertical: 20,
    alignItems: 'center',
  },
  listFooterText: {
    color: '#BBB',
    fontSize: 13,
  },
});
