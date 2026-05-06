import React from 'react';
import {
  View,
  Text,
  SectionList,
  StyleSheet,
} from 'react-native';
import { contactsData } from '../data/contactsData';

// ─── Елемент контакту ─────────────────────────────────────────────────────
const ContactItem = ({ item }) => (
  <View style={styles.contactRow}>
    <View style={styles.avatar}>
      <Text style={styles.avatarLetter}>{item.avatar}</Text>
    </View>
    <View style={styles.contactInfo}>
      <Text style={styles.contactName}>{item.name}</Text>
      <Text style={styles.contactPhone}>{item.phone}</Text>
    </View>
  </View>
);

// ─── Заголовок секції ─────────────────────────────────────────────────────
const SectionHeader = ({ title }) => (
  <View style={styles.sectionHeader}>
    <Text style={styles.sectionTitle}>{title}</Text>
  </View>
);

// ─── Роздільник між елементами ────────────────────────────────────────────
const ItemSeparator = () => <View style={styles.separator} />;

// ─── Екран контактів ──────────────────────────────────────────────────────
export default function ContactsScreen() {
  return (
    <SectionList
      sections={contactsData}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => <ContactItem item={item} />}
      renderSectionHeader={({ section: { title } }) => (
        <SectionHeader title={title} />
      )}
      ItemSeparatorComponent={ItemSeparator}
      stickySectionHeadersEnabled={true}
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
    paddingBottom: 20,
  },
  // Заголовок секції
  sectionHeader: {
    backgroundColor: '#E8F0FE',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderLeftWidth: 4,
    borderLeftColor: '#4A90E2',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#4A90E2',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  // Рядок контакту
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  avatar: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: '#4A90E2',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  avatarLetter: {
    color: '#FFFFFF',
    fontWeight: '800',
    fontSize: 20,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1A1A2E',
  },
  contactPhone: {
    fontSize: 13,
    color: '#999',
    marginTop: 2,
  },
  // Роздільник
  separator: {
    height: 1,
    backgroundColor: '#F0F0F0',
    marginLeft: 76,
  },
});
