import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useGame } from '../context/GameContext';
import { useTheme } from '../context/ThemeContext';

const ChallengeItem = ({ item, theme }) => {
  const progress = item.total === 1
    ? item.done ? '✓' : '○'
    : `${item.progress}/${item.total}`;

  const progressPct = Math.min(item.progress / item.total, 1);

  return (
    <View style={[styles.card, { backgroundColor: theme.surface, borderColor: theme.border }]}>
      <View style={styles.cardTop}>
        <View style={styles.cardLeft}>
          <Text style={[styles.cardTitle, { color: theme.text }]}>{item.title}</Text>
          <Text style={[styles.cardDesc, { color: theme.textSecondary }]}>{item.desc}</Text>
        </View>
        <View style={[styles.statusCircle, { borderColor: item.done ? theme.success : theme.border, backgroundColor: item.done ? theme.success : 'transparent' }]}>
          {item.done && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </View>
      <View style={[styles.progressBar, { backgroundColor: theme.border }]}>
        <View style={[styles.progressFill, { width: `${progressPct * 100}%`, backgroundColor: item.done ? theme.success : theme.primary }]} />
      </View>
      <Text style={[styles.progressText, { color: theme.textSecondary }]}>{progress}</Text>
    </View>
  );
};

export default function ChallengesScreen() {
  const { challenges } = useGame();
  const { theme } = useTheme();
  const done = challenges.filter(c => c.done).length;

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.header, { backgroundColor: theme.surface, borderBottomColor: theme.border }]}>
        <Text style={[styles.headerText, { color: theme.text }]}>Виконано: {done}/{challenges.length}</Text>
        <View style={[styles.headerBar, { backgroundColor: theme.border }]}>
          <View style={[styles.headerBarFill, { width: `${(done / challenges.length) * 100}%`, backgroundColor: theme.primary }]} />
        </View>
      </View>
      <FlatList
        data={challenges}
        keyExtractor={item => item.id}
        renderItem={({ item }) => <ChallengeItem item={item} theme={theme} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    padding: 16, borderBottomWidth: 1,
  },
  headerText: { fontWeight: '700', fontSize: 15, marginBottom: 8 },
  headerBar: { height: 6, borderRadius: 3, overflow: 'hidden' },
  headerBarFill: { height: '100%', borderRadius: 3 },
  list: { padding: 16 },
  card: {
    borderRadius: 12, padding: 14, borderWidth: 1,
  },
  cardTop: { flexDirection: 'row', alignItems: 'center', marginBottom: 10 },
  cardLeft: { flex: 1, marginRight: 12 },
  cardTitle: { fontWeight: '700', fontSize: 14, marginBottom: 2 },
  cardDesc: { fontSize: 12, lineHeight: 16 },
  statusCircle: {
    width: 28, height: 28, borderRadius: 14, borderWidth: 2,
    alignItems: 'center', justifyContent: 'center',
  },
  checkmark: { color: '#fff', fontWeight: '900', fontSize: 14 },
  progressBar: { height: 4, borderRadius: 2, overflow: 'hidden', marginBottom: 4 },
  progressFill: { height: '100%', borderRadius: 2 },
  progressText: { fontSize: 11, textAlign: 'right' },
});
