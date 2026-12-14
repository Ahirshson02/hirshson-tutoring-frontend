import React from 'react';
import { Pressable, Text } from 'react-native';
import styles from '../styles/homeStyles';

export default function BookButton({ onPress }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ hovered }) => [styles.cta, hovered && { backgroundColor: '#F0A055' }]}
    >
      <Text style={styles.ctaText}>Book a Session</Text>
    </Pressable>
  );
}