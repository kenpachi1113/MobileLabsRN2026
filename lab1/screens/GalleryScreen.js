import React from 'react';
import { View, FlatList, StyleSheet, Dimensions } from 'react-native';
import Footer from '../components/Footer';

const { width } = Dimensions.get('window');
const GAP = 16;
const ITEM_SIZE = (width - GAP * 3) / 2;

const PHOTOS = Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }));

export default function GalleryScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={PHOTOS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.list}
        renderItem={() => (
          <View style={[styles.photo, { width: ITEM_SIZE, height: ITEM_SIZE }]} />
        )}
      />
      <Footer />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  list: { padding: GAP },
  row: { justifyContent: 'space-between', marginBottom: GAP },
  photo: {
    backgroundColor: '#f2f2f2',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ddd',
  },
});
