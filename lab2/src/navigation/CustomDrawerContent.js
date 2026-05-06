import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { DrawerContentScrollView } from '@react-navigation/drawer';

export default function CustomDrawerContent(props) {
  const { navigation, state } = props;
  const activeRoute = state.routeNames[state.index];

  const menuItems = [
    { name: 'News', label: 'Новини', icon: '📰' },
    { name: 'Contacts', label: 'Контакти', icon: '👥' },
  ];

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.container}>
      {/* ─── Блок профілю ──────────────────────────────────────────────── */}
      <View style={styles.profileSection}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>БКД</Text>
        </View>
        {/* ПІБ та Група — замініть на свої дані */}
        <Text style={styles.fullName}>Божко Кирило Дмитрович</Text>
        <Text style={styles.group}>Група: ВТ-22-2</Text>
      </View>

      {/* ─── Пункти меню ───────────────────────────────────────────────── */}
      <View style={styles.menuSection}>
        {menuItems.map((item) => {
          const isActive = activeRoute === item.name;
          return (
            <TouchableOpacity
              key={item.name}
              style={[styles.menuItem, isActive && styles.menuItemActive]}
              onPress={() => navigation.navigate(item.name)}
              activeOpacity={0.7}
            >
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
                {item.label}
              </Text>
              {isActive && <View style={styles.activeIndicator} />}
            </TouchableOpacity>
          );
        })}
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  // Блок профілю
  profileSection: {
    backgroundColor: '#4A90E2',
    paddingTop: 48,
    paddingBottom: 28,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  avatarText: {
    color: '#4A90E2',
    fontWeight: '800',
    fontSize: 22,
    letterSpacing: 1,
  },
  fullName: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: '700',
    textAlign: 'center',
  },
  group: {
    color: '#D0E8FF',
    fontSize: 13,
    marginTop: 4,
  },
  // Меню
  menuSection: {
    paddingTop: 12,
    paddingHorizontal: 10,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderRadius: 12,
    marginVertical: 2,
    position: 'relative',
  },
  menuItemActive: {
    backgroundColor: '#EEF4FF',
  },
  menuIcon: {
    fontSize: 22,
    marginRight: 14,
  },
  menuLabel: {
    fontSize: 15,
    color: '#555',
    fontWeight: '500',
    flex: 1,
  },
  menuLabelActive: {
    color: '#4A90E2',
    fontWeight: '700',
  },
  activeIndicator: {
    width: 5,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#4A90E2',
  },
});
