import React from 'react';
import { View, Text } from 'react-native';
import { colors, fonts } from '../theme';
import { linkProps } from '../navigation/router';

export default function NotFoundPage() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, backgroundColor: colors.paper }}>
      <Text style={{ fontFamily: fonts.display, fontSize: 36, color: colors.slateDeep }}>Page not found</Text>
      <Text style={{ fontFamily: fonts.body, fontSize: 17, color: colors.slateDeep, textDecorationLine: 'underline' }} {...linkProps('/')}>
        Back to home
      </Text>
    </View>
  );
}