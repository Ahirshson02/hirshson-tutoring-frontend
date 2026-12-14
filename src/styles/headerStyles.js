import { StyleSheet } from 'react-native';
import { colors, fonts } from '../theme';

export default StyleSheet.create({
  nav: { paddingTop: 24, paddingBottom: 16, justifyContent: 'space-between', gap: 12, backgroundColor: colors.slate, zIndex: 10 },
  brand: { fontFamily: fonts.display, fontSize: 26, fontWeight: '700', color: colors.white },
  brandSub: { fontFamily: fonts.body, fontSize: 15, color: colors.mist },
  navLinks: { flexDirection: 'row', flexWrap: 'wrap', gap: 24 },
  navText: { fontFamily: fonts.body, fontSize: 22, fontWeight: '500', color: colors.white },
  navTextActive: { textDecorationLine: 'underline' },
});
