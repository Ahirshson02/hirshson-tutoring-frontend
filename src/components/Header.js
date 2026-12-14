import React from 'react';
import { View, Text, Pressable, useWindowDimensions } from 'react-native';
import { navigate, linkProps } from '../navigation/router';
import { requestScroll } from '../navigation/scrollTarget';
import styles from '../styles/headerStyles';

// `section` items scroll to a part of the home page.
// `path` items go to a separate page.
const NAV = [
  { label: 'Availability', section: 'availability' },
  { label: 'About', section: 'about' },
  { label: 'FAQ', section: 'faq' },
  { label: 'Speed Drills', path: '/drills' },
];

export default function Header({ path }) {
  const { width } = useWindowDimensions();
  const wide = width >= 860;
  const pad = wide ? 64 : 24;

  // Ask the home page to scroll, and go there first if we're on another page
  const goToSection = (key) => {
    requestScroll(key);
    if (path !== '/') navigate('/');
  };

  return (
    <View
      style={[
        styles.nav,
        { paddingHorizontal: pad, flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'flex-start' },
      ]}
    >
      <Pressable accessibilityRole="link" accessibilityLabel="Back to top" onPress={() => goToSection('top')}>
        <Text style={styles.brand}>Adam Hirshson</Text>
        <Text style={styles.brandSub}>Math Tutor</Text>
      </Pressable>

      <View style={styles.navLinks}>
        {NAV.map((item) =>
          item.path ? (
            <Text
              key={item.label}
              style={[styles.navText, path === item.path && styles.navTextActive]}
              {...linkProps(item.path)}
            >
              {item.label}
            </Text>
          ) : (
            <Pressable key={item.label} accessibilityRole="link" onPress={() => goToSection(item.section)}>
              <Text style={styles.navText}>{item.label}</Text>
            </Pressable>
          )
        )}
      </View>
    </View>
  );
}