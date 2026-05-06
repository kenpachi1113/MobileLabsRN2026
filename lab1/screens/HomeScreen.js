import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import Footer from '../components/Footer';

const NEWS = Array.from({ length: 8 }, (_, i) => ({
  id: String(i + 1),
  title: 'Заголовок новини',
  date: 'Дата новини',
  text: 'Короткий текст новини',
}));

function NewsItem({ item }) {
  return (
    <View style={styles.item}>
      <View style={styles.thumb} />
      <View style={styles.content}>
        <Text style={styles.newsTitle}>{item.title}</Text>
        <Text style={styles.date}>{item.date}</Text>
        <Text style={styles.newsText}>{item.text}</Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={NEWS}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<Text style={styles.header}>Новини</Text>}
        renderItem={({ item }) => <NewsItem item={item} />}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 14,
  },
  item: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    paddingVertical: 10,
  },
  thumb: {
    width: 60,
    height: 60,
    backgroundColor: '#e0e0e0',
    borderRadius: 6,
    marginRight: 12,
  },
  content: { flex: 1, justifyContent: 'center' },
  newsTitle: { fontSize: 15, fontWeight: '600', color: '#000' },
  date: { fontSize: 11, color: '#999', marginTop: 2 },
  newsText: { fontSize: 12, color: '#555', marginTop: 2 },
  separator: { height: 0.5, backgroundColor: '#e5e5e5', marginHorizontal: 16 },
});
