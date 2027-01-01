import React from "react";
import { Dimensions, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Gesture, GestureDetector } from "react-native-gesture-handler";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const INTERACTIVE_SPRING = {
  stiffness: 260,
  damping: 20,
  mass: 1,
} as const;

/**
 * Production Reanimated spring sheet following motion.md:
 * - 100% UI-thread worklets (zero JS frame drops)
 * - Gesture velocity forwarded into withSpring
 * - Zero setTimeout chains
 */
export function SpringBottomSheet() {
  const translateY = useSharedValue(0);
  const startY = useSharedValue(0);

  const pan = Gesture.Pan()
    .onStart(() => {
      startY.value = translateY.value;
    })
    .onUpdate((e) => {
      translateY.value = Math.max(-24, startY.value + e.translationY);
    })
    .onEnd((e) => {
      const shouldDismiss = e.translationY > 110 || e.velocityY > 600;
      translateY.value = withSpring(shouldDismiss ? SCREEN_HEIGHT * 0.45 : 0, {
        ...INTERACTIVE_SPRING,
        velocity: e.velocityY,
      });
    });

  const sheetStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <GestureDetector gesture={pan}>
      <Animated.View style={[styles.sheet, sheetStyle]}>
        <View style={styles.handle} />
        <Text style={styles.title}>Apple-Level Spring Physics</Text>
        <Text style={styles.subtitle}>
          Swipe down — momentum carries smoothly into withSpring.
        </Text>
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  sheet: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    borderRadius: 24,
    padding: 20,
    backgroundColor: "#0D1117",
    borderWidth: 1,
    borderColor: "#222936",
  },
  handle: {
    alignSelf: "center",
    width: 44,
    height: 5,
    borderRadius: 999,
    backgroundColor: "#334155",
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: "800",
    color: "#F8FAFC",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    color: "#94A3B8",
  },
});
