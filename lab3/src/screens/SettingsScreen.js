import React from 'react';
import { View, Text, Switch, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { useGame } from '../context/GameContext';

export default function SettingsScreen() {
  const { theme, isDark, toggleTheme } = useTheme();
  const { score, tapCount, resetGame } = useGame();

  const handleReset = () => {
    Alert.alert('Скинути гру?', 'Всі очки та прогрес буде втрачено.', [
      { text: 'Скасувати', style: 'cancel' },
      { text: 'Скинути', style: 'destructive', onPress: resetGame },
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>ВИГЛЯД</Text>

        <View style={styles.row}>
          <Text style={[styles.rowLabel, { color: theme.text }]}>Темна тема</Text>
          <Switch
            value={isDark}
            onValueChange={toggleTheme}
            trackColor={{ false: theme.border, true: theme.primary }}
            thumbColor="#fff"
          />
        </View>
      </View>

      <View style={[styles.section, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>СТАТИСТИКА</Text>
        <View style={styles.statRow}>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Рахунок</Text>
          <Text style={[styles.statValue, { color: theme.primary }]}>{score}</Text>
        </View>
        <View style={[styles.divider, { backgroundColor: theme.border }]} />
        <View style={styles.statRow}>
          <Text style={[styles.statLabel, { color: theme.textSecondary }]}>Всього тапів</Text>
          <Text style={[styles.statValue, { color: theme.text }]}>{tapCount}</Text>
        </View>
      </View>

      <TouchableOpacity style={[styles.resetBtn, { borderColor: '#FF3B30' }]} onPress={handleReset}>
        <Text style={styles.resetText}>Скинути гру</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  section: {
    borderRadius: 14, marginBottom: 16, borderWidth: 1, overflow: 'hidden',
  },
  sectionTitle: {
    fontSize: 11, fontWeight: '700', letterSpacing: 1,
    paddingHorizontal: 16, paddingTop: 12, paddingBottom: 6,
  },
  row: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  rowLabel: { fontSize: 15 },
  statRow: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    paddingHorizontal: 16, paddingVertical: 12,
  },
  statLabel: { fontSize: 15 },
  statValue: { fontSize: 15, fontWeight: '700' },
  divider: { height: 1, marginLeft: 16 },
  resetBtn: {
    borderWidth: 1, borderRadius: 14, padding: 16,
    alignItems: 'center', marginTop: 8,
  },
  resetText: { color: '#FF3B30', fontWeight: '700', fontSize: 15 },
});
