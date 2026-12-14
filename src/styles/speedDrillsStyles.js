import { StyleSheet } from 'react-native';
import { colors, fonts } from '../theme';

export default StyleSheet.create({
  root: { flex: 1, backgroundColor: colors.paper },

  body: { flexGrow: 1, alignItems: 'center', padding: 24, paddingTop: 48 },
  card: { width: '100%', maxWidth: 560, backgroundColor: colors.white, borderRadius: 20, padding: 32, gap: 24 },

  h2: { fontFamily: fonts.display, fontSize: 30, fontWeight: '700', color: colors.slateDeep },
  note: { fontFamily: fonts.body, fontSize: 17, lineHeight: 26, color: colors.slateDeep },

  // Option chips (operations + negatives)
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  chip: { backgroundColor: colors.white, borderWidth: 1.5, borderColor: colors.slate, borderRadius: 999, paddingVertical: 10, paddingHorizontal: 20 },
  chipHover: { backgroundColor: colors.mist },
  chipOn: { backgroundColor: colors.slate },
  chipOptional: { borderStyle: 'dashed' },
  chipText: { fontFamily: fonts.body, fontSize: 17, fontWeight: '500', color: colors.slateDeep },
  chipTextOn: { color: colors.white },

  // Buttons
  cta: { alignSelf: 'flex-start', backgroundColor: colors.sun, paddingHorizontal: 28, paddingVertical: 14, borderRadius: 999,},
  ctaDisabled: { opacity: 0.4 },
  ctaText: { fontFamily: fonts.body, fontSize: 17, fontWeight: '700', color: colors.black, userSelect: 'none'},
  ctaSecondary: { alignSelf: 'flex-start', borderWidth: 1.5, borderColor: colors.slate, paddingHorizontal: 28, paddingVertical: 12.5, borderRadius: 999 },
  ctaSecondaryText: { fontFamily: fonts.body, fontSize: 17, fontWeight: '700', color: colors.slateDeep, userSelect: 'none' },

  // Drill
  statusRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  status: { fontFamily: fonts.body, fontSize: 17, color: colors.slateDeep },
  timer: { fontFamily: fonts.display, fontSize: 30, fontWeight: '700', color: colors.slateDeep },
  timerLow: { color: '#C0392B' },
  problem: { fontFamily: fonts.display, fontSize: 64, fontWeight: '700', color: colors.slateDeep, textAlign: 'center', paddingVertical: 12 },
  input: { fontFamily: fonts.display, fontSize: 48, fontWeight: '700', color: colors.slateDeep, textAlign: 'center', borderBottomWidth: 3, borderBottomColor: colors.slate, paddingVertical: 8 },
  inputWrong: { borderBottomColor: '#C0392B' },
  hint: { fontFamily: fonts.body, fontSize: 15, color: colors.slate, textAlign: 'center' },

  controls: { flexDirection: 'row', justifyContent: 'center', gap: 12, marginTop: 8 },
  controlBtn: { borderWidth: 1.5, borderColor: colors.slate, borderRadius: 999, paddingHorizontal: 18, paddingVertical: 8 },
  controlBtnText: { fontFamily: fonts.body, fontSize: 15, fontWeight: '600', color: colors.slateDeep },

  // Results
  resultText: { fontFamily: fonts.display, fontSize: 34, lineHeight: 42, fontWeight: '700', color: colors.slateDeep },
  resultActions: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
});