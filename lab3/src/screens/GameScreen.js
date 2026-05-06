import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { GestureDetector, Gesture, Directions } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withSequence,
  runOnJS,
} from 'react-native-reanimated';
import { useGame } from '../context/GameContext';
import { useTheme } from '../context/ThemeContext';

export default function GameScreen() {
  const {
    score, registerTap, registerDoubleTap, registerLongPress,
    registerPan, registerSwipeRight, registerSwipeLeft, registerPinch,
  } = useGame();
  const { theme } = useTheme();

  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const offsetX = useSharedValue(0);
  const offsetY = useSharedValue(0);
  const scale = useSharedValue(1);
  const savedScale = useSharedValue(1);
  const btnScale = useSharedValue(1);

  const doubleTap = Gesture.Tap()
    .numberOfTaps(2)
    .onEnd(() => {
      btnScale.value = withSequence(withSpring(1.3), withSpring(1));
      runOnJS(registerDoubleTap)();
    });

  const singleTap = Gesture.Tap()
    .maxDuration(250)
    .onEnd(() => {
      btnScale.value = withSequence(withSpring(0.85), withSpring(1));
      runOnJS(registerTap)();
    });

  const longPress = Gesture.LongPress()
    .minDuration(3000)
    .onStart(() => {
      runOnJS(registerLongPress)();
    });

  const pan = Gesture.Pan()
    .onBegin(() => {
      offsetX.value = translateX.value;
      offsetY.value = translateY.value;
    })
    .onUpdate((e) => {
      translateX.value = offsetX.value + e.translationX;
      translateY.value = offsetY.value + e.translationY;
    })
    .onEnd(() => {
      runOnJS(registerPan)();
    });

  const flingRight = Gesture.Fling()
    .direction(Directions.RIGHT)
    .onEnd(() => {
      runOnJS(registerSwipeRight)();
    });

  const flingLeft = Gesture.Fling()
    .direction(Directions.LEFT)
    .onEnd(() => {
      runOnJS(registerSwipeLeft)();
    });

  const pinch = Gesture.Pinch()
    .onUpdate((e) => {
      scale.value = Math.max(0.5, Math.min(3, savedScale.value * e.scale));
    })
    .onEnd(() => {
      savedScale.value = scale.value;
      runOnJS(registerPinch)();
    });

  const composed = Gesture.Simultaneous(
    Gesture.Exclusive(doubleTap, singleTap),
    longPress,
    pan,
    Gesture.Exclusive(flingRight, flingLeft),
    pinch,
  );

  const animStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value * btnScale.value },
    ],
  }));

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={[styles.scoreBox, { backgroundColor: theme.surface }]}>
        <Text style={[styles.scoreLabel, { color: theme.textSecondary }]}>SCORE</Text>
        <Text style={[styles.scoreNum, { color: theme.primary }]}>{score}</Text>
      </View>

      <View style={styles.gestureArea}>
        <GestureDetector gesture={composed}>
          <Animated.View style={[styles.button, { backgroundColor: theme.primary }, animStyle]}>
            <Text style={styles.buttonIcon}>👆</Text>
            <Text style={styles.buttonLabel}>TAP ME</Text>
          </Animated.View>
        </GestureDetector>
      </View>

      <View style={[styles.legend, { backgroundColor: theme.surface, borderColor: theme.border }]}>
        <Text style={[styles.legendTitle, { color: theme.text }]}>Жести:</Text>
        {[
          '👆 Tap — +1 очко',
          '👆👆 Подвійний тап — +2 очки',
          '⏱ Утримати 3с — +5 очок',
          '↔️ Свайп — +1-10 очок',
          '🤏 Пінч — +3 очки',
          '✋ Перетягування — переміщення',
        ].map((item, i) => (
          <Text key={i} style={[styles.legendItem, { color: theme.textSecondary }]}>{item}</Text>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', paddingTop: 20 },
  scoreBox: {
    alignItems: 'center', paddingVertical: 16, paddingHorizontal: 48,
    borderRadius: 16, marginBottom: 20, elevation: 2,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08, shadowRadius: 6,
  },
  scoreLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 2, textTransform: 'uppercase' },
  scoreNum: { fontSize: 56, fontWeight: '900', lineHeight: 64 },
  gestureArea: {
    flex: 1, width: '100%', alignItems: 'center', justifyContent: 'center',
  },
  button: {
    width: 120, height: 120, borderRadius: 60,
    alignItems: 'center', justifyContent: 'center',
    elevation: 6, shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.2, shadowRadius: 8,
  },
  buttonIcon: { fontSize: 36 },
  buttonLabel: { color: '#fff', fontWeight: '800', fontSize: 12, marginTop: 4 },
  legend: {
    width: '90%', borderRadius: 14, padding: 14, marginBottom: 20,
    borderWidth: 1,
  },
  legendTitle: { fontWeight: '700', marginBottom: 8, fontSize: 13 },
  legendItem: { fontSize: 12, marginBottom: 4, lineHeight: 18 },
});
