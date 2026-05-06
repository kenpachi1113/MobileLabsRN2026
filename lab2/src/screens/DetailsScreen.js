import React, { useLayoutEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
} from 'react-native';

export default function DetailsScreen({ route, navigation }) {
  const { item } = route.params;

  // Динамічний заголовок екрану деталей
  useLayoutEffect(() => {
    navigation.setOptions({
      title: item.title.length > 30 ? item.title.slice(0, 30) + '…' : item.title,
    });
  }, [navigation, item]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Зображення */}
      <Image source={{ uri: item.image }} style={styles.image} />

      <View style={styles.content}>
        {/* Метадані */}
        <View style={styles.meta}>
          <View style={styles.categoryBadge}>
            <Text style={styles.categoryText}>{item.category}</Text>
          </View>
          <Text style={styles.date}>{item.date}</Text>
        </View>

        {/* Заголовок */}
        <Text style={styles.title}>{item.title}</Text>

        {/* Автор */}
        <Text style={styles.author}>✍️ {item.author}</Text>

        {/* Розділювач */}
        <View style={styles.divider} />

        {/* Текст статті */}
        <Text style={styles.paragraph}>{item.description}</Text>
        <Text style={styles.paragraph}>
          Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
          aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in
          voluptate velit esse cillum dolore eu fugiat nulla pariatur.
        </Text>
        <Text style={styles.paragraph}>
          Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia
          deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus
          error sit voluptatem accusantium doloremque laudantium.
        </Text>
        <Text style={styles.paragraph}>
          Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed
          quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque
          porro quisquam est.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  image: {
    width: '100%',
    height: 260,
    backgroundColor: '#DDE',
  },
  content: {
    padding: 20,
  },
  meta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  categoryBadge: {
    backgroundColor: '#EEF4FF',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  categoryText: {
    color: '#4A90E2',
    fontWeight: '700',
    fontSize: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  date: {
    color: '#AAA',
    fontSize: 13,
  },
  title: {
    fontSize: 22,
    fontWeight: '800',
    color: '#1A1A2E',
    lineHeight: 30,
    marginBottom: 10,
  },
  author: {
    fontSize: 13,
    color: '#888',
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginBottom: 16,
  },
  paragraph: {
    fontSize: 16,
    color: '#444',
    lineHeight: 26,
    marginBottom: 14,
  },
});
