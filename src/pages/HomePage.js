// import React, { useCallback, useEffect, useRef, useState } from 'react';
// import { ScrollView, View, Text, Image, Pressable, useWindowDimensions, ActivityIndicator, ImageBackground } from 'react-native';
// import { colors } from '../theme';
// import { SUBJECTS, ABOUT_TEXT, FAQ } from '../data/content';
// import api from '../services/ApiService';
// import BookingModal from '../components/BookingModal';
// import ContactModal from '../components/ContactModal';
// import BookButton from '../components/BookButton';
// import { linkProps } from '../navigation/router';
// import styles from '../styles/homeStyles';

// const NAV = [['Availability', 'availability'], ['About', 'about'], ['FAQ', 'faq']];

// function normalizeFaq(FAQ) {
//   if (!Array.isArray(FAQ)) return Object.entries(FAQ).map(([q, a]) => ({ q, a }));
//   return FAQ.map((item) => {
//     if (Array.isArray(item)) return { q: item[0], a: item[1] };
//     if (item.question !== undefined) return { q: item.question, a: item.answer };
//     if (item.q !== undefined) return { q: item.q, a: item.a };
//     return { q: Object.keys(item)[0], a: Object.values(item)[0] };
//   });
// }

// export default function HomePage() {
//   const { width } = useWindowDimensions();
//   const wide = width >= 860;
//   const pad = wide ? 64 : 24;

//   const scrollRef = useRef(null);
//   const sectionRefs = useRef({});
//   const [availabilities, setAvailabilities] = useState(null);
//   const [selectedSlot, setSelectedSlot] = useState(null);
//   const [bookedIds, setBookedIds] = useState([]);
//   const [openFaq, setOpenFaq] = useState(null);
//   const [navHeight, setNavHeight] = useState(0);
//   const [contactOpen, setContactOpen] = useState(false);

//   useEffect(() => {
//     api.getAvailabilities().then(setAvailabilities);
//   }, []);

//   const ref = (key) => (el) => { sectionRefs.current[key] = el; };

//   const goTo = useCallback((key) => {
//     const node = sectionRefs.current[key];
//     const inner = scrollRef.current?.getInnerViewRef?.() ?? scrollRef.current?.getInnerViewNode?.();
//     if (!node || !inner) return;
//     node.measureLayout(
//       inner,
//       (x, y) => scrollRef.current?.scrollTo({ y: Math.max(y - navHeight - 8, 0), animated: true }),
//       () => {}
//     );
//   }, [navHeight]);

//   const goToAvailability = () => goTo('availability');
//   const goToTop = useCallback(() => scrollRef.current?.scrollTo({ y: 0, animated: true }), []);

//   const faqItems = normalizeFaq(FAQ);

//   return (
//     <View style={styles.root}>
//       {/* NAV BAR */}
//       <View
//         onLayout={(e) => setNavHeight(e.nativeEvent.layout.height)}
//         style={[styles.nav, styles.navFixed, { paddingHorizontal: pad, flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'flex-start' }]}
//       >
//         <Pressable accessibilityRole="link" accessibilityLabel="Back to top" onPress={goToTop}>
//           <Text style={styles.brand}>Adam Hirshson</Text>
//           <Text style={styles.brandSub}>Math Tutor</Text>
//         </Pressable>
//         <View style={styles.navLinks}>
//           {NAV.map(([label, key]) => (
//             <Pressable key={key} accessibilityRole="link" onPress={() => goTo(key)}>
//               <Text style={styles.navText}>{label}</Text>
//             </Pressable>
//           ))}
//         </View>
//       </View>

//       <ScrollView ref={scrollRef} contentContainerStyle={{ backgroundColor: colors.paper }}>
//         {/* Hero */}
//         <ImageBackground
//           source={require('../../assets/mathbackground.png')}
//           resizeMode="cover"
//           style={[styles.hero, { paddingTop: navHeight, borderBottomLeftRadius: wide ? 240 : 100 }]}
//           imageStyle={{ borderBottomLeftRadius: wide ? 240 : 100 }}
//         >
//           <View style={[styles.heroBody, { paddingHorizontal: pad, flexDirection: wide ? 'row' : 'column' }]}>
//             <View style={{ flex: 1, gap: 24, paddingVertical: wide ? 40 : 8 }}>
//               <Text style={[styles.h1, { fontSize: wide ? 64 : 42, lineHeight: wide ? 70 : 48 }]}>Level up in math today!</Text>
//               <Text style={styles.lead}>Personalized one-on-one math tutoring for students who want to understand, not just memorize.</Text>
//               <Text style={styles.freeAdvert}>First session free, book it now!</Text>
//               <View style={{ alignSelf: 'flex-start' }}><BookButton onPress={goToAvailability} /></View>
//             </View>
//           </View>
//         </ImageBackground>

//         {/* Services */}
//         <View ref={ref('services')} style={[styles.section, { paddingHorizontal: pad }]}>
//           <Text style={styles.h2}>How I can help</Text>
//           <View style={styles.serviceRow}>
//             {SUBJECTS.map((s) => (
//               <View key={s.name} style={styles.service}>
//                 <Text style={styles.serviceName}>{s.name}</Text>
//                 <Text style={styles.serviceBlurb}>{s.blurb}</Text>
//               </View>
//             ))}
//           </View>
//         </View>

//         {/* Availability */}
//         <View ref={ref('availability')} style={[styles.section, { paddingHorizontal: pad, backgroundColor: colors.mist }]}>
//           <Text style={styles.h2}>Availability</Text>
//           <View style={styles.availbilityRow}>
//             <Text style={styles.sectionNote}>Choose a time to request a session.</Text>
//             <Pressable onPress={() => setContactOpen(true)} accessibilityRole="button">
//               <Text style={styles.contactLink}>Don't see a time, or have problems booking?</Text>
//             </Pressable>
//           </View>

//           <ContactModal visible={contactOpen} onClose={() => setContactOpen(false)} />
//           {!availabilities ? (
//             <ActivityIndicator color={colors.slate} />
//           ) : (
//             <View style={styles.dayRow}>
//               {availabilities.map((d) => (
//                 <View key={d.day} style={styles.dayCol}>
//                   <Text style={styles.dayName}>{d.day}</Text>
//                   {d.slots.map((s) => {
//                     const taken = bookedIds.includes(s.id);
//                     return (
//                       <Pressable
//                         key={s.id}
//                         disabled={taken}
//                         accessibilityRole="button"
//                         accessibilityLabel={`${d.day} ${s.time}`}
//                         onPress={() => setSelectedSlot(s)}
//                         style={({ hovered }) => [styles.slot, hovered && !taken && styles.slotHover, taken && styles.slotTaken]}
//                       >
//                         <Text style={[styles.slotText, taken && { textDecorationLine: 'line-through' }]}>
//                           {taken ? 'Requested' : s.time}
//                         </Text>
//                       </Pressable>
//                     );
//                   })}
//                 </View>
//               ))}
//             </View>
//           )}
//         </View>

//         {/* About */}
//         <View ref={ref('about')} style={[styles.aboutBand, { paddingHorizontal: pad }]}>
//           <Text style={[styles.h2, { color: colors.white }]}>A little about me</Text>
//           <View style={{ flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'flex-start', gap: 40 }}>
//             <Image source={require('../../assets/adam-about.jpg')} style={styles.aboutPhoto} resizeMode="cover" accessibilityLabel="Portrait of Adam Hirshson" />
//             <View style={{ flex: 1, gap: 16, maxWidth: 620 }}>
//               {ABOUT_TEXT.map((t, i) => <Text key={i} style={styles.aboutText}>{t}</Text>)}
//             </View>
//           </View>
//         </View>

//         {/* FAQ */}
//         <View ref={ref('faq')} style={[styles.section, { paddingHorizontal: pad, backgroundColor: colors.mist }]}>
//           <Text style={styles.h2}>Frequently asked questions</Text>
//           <View style={styles.faqList}>
//             {faqItems.map((item, i) => {
//               const open = openFaq === i;
//               return (
//                 <View key={i} style={styles.faqItem}>
//                   <Pressable
//                     accessibilityRole="button"
//                     accessibilityState={{ expanded: open }}
//                     onPress={() => setOpenFaq(open ? null : i)}
//                     style={({ hovered }) => [styles.faqHeader, hovered && styles.faqHeaderHover]}
//                   >
//                     <Text style={styles.faqQuestion}>{item.q}</Text>
//                     <Text style={[styles.faqChevron, { transform: [{ rotate: open ? '180deg' : '0deg' }] }]}>▾</Text>
//                   </Pressable>
//                   {open && <Text style={styles.faqAnswer}>{item.a}</Text>}
//                 </View>
//               );
//             })}
//           </View>
//         </View>
        
//         {/* Reviews */}
//         {/* <View onLayout={track('reviews')} style={[styles.section, { paddingHorizontal: pad }]}>
//         <View ref={ref('reviews')} style={[styles.section, { paddingHorizontal : pad}]}>
//           <Text style={styles.h2}>What parents &amp; students say</Text>
//           <View style={[styles.reviewRow, { flexDirection: wide ? 'row' : 'column' }]}>
//             {REVIEWS.map((r, i) => (
//               <View key={i} style={styles.review}>
//                 <View style={styles.quoteMark}><Text style={styles.quoteGlyph}>“</Text></View>
//                 <Text style={styles.reviewText}>{r.quote}</Text>
//                 <Text style={styles.reviewAuthor}>{r.author}</Text>
//               </View>
//             ))}
//           </View>
//         </View> */}


//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerText}>© {new Date().getFullYear()} Adam Hirshson. All rights reserved.</Text>
//           <Text style={styles.footerLink} {...linkProps('/privacy')}>Privacy</Text>
//         </View>
//       </ScrollView>

//       <BookingModal
//         slot={selectedSlot}
//         onClose={() => setSelectedSlot(null)}
//         onBooked={(slot) => setBookedIds((ids) => [...ids, slot.id])}
//       />
//     </View>
//   );
// }
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ScrollView, View, Text, Image, Pressable, useWindowDimensions, ActivityIndicator, ImageBackground } from 'react-native';
import { colors } from '../theme';
import { SUBJECTS, ABOUT_TEXT, FAQ } from '../data/content';
import api from '../services/ApiService';
import BookingModal from '../components/BookingModal';
import ContactModal from '../components/ContactModal';
import BookButton from '../components/BookButton';
import { linkProps } from '../navigation/router';
import { useScrollRequest } from '../navigation/scrollTarget';
import styles from '../styles/homeStyles';

function normalizeFaq(FAQ) {
  if (!Array.isArray(FAQ)) return Object.entries(FAQ).map(([q, a]) => ({ q, a }));
  return FAQ.map((item) => {
    if (Array.isArray(item)) return { q: item[0], a: item[1] };
    if (item.question !== undefined) return { q: item.question, a: item.answer };
    if (item.q !== undefined) return { q: item.q, a: item.a };
    return { q: Object.keys(item)[0], a: Object.values(item)[0] };
  });
}

export default function HomePage() {
  const { width } = useWindowDimensions();
  const wide = width >= 860;
  const pad = wide ? 64 : 24;

  const scrollRef = useRef(null);
  const sectionRefs = useRef({});
  const [availabilities, setAvailabilities] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [bookedIds, setBookedIds] = useState([]);
  const [openFaq, setOpenFaq] = useState(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    api.getAvailabilities().then(setAvailabilities);
  }, []);

  const ref = (key) => (el) => { sectionRefs.current[key] = el; };

  // The header is no longer overlaid on the scroll area, so no offset is needed
  const goTo = useCallback((key) => {
    if (key === 'top') {
      scrollRef.current?.scrollTo({ y: 0, animated: true });
      return;
    }
    const node = sectionRefs.current[key];
    const inner = scrollRef.current?.getInnerViewRef?.() ?? scrollRef.current?.getInnerViewNode?.();
    if (!node || !inner) return;
    node.measureLayout(
      inner,
      (x, y) => scrollRef.current?.scrollTo({ y: Math.max(y - 8, 0), animated: true }),
      () => {}
    );
  }, []);

  // Header clicks arrive here. The short delay lets layout finish when we
  // just arrived from another page.
  useScrollRequest(useCallback((key) => { setTimeout(() => goTo(key), 50); }, [goTo]));

  const goToAvailability = () => goTo('availability');
  const faqItems = normalizeFaq(FAQ);

  return (
    <View style={styles.root}>
      <ScrollView ref={scrollRef} contentContainerStyle={{ backgroundColor: colors.paper }}>
        {/* Hero */}
        <ImageBackground
          source={require('../../assets/mathbackground.png')}
          resizeMode="cover"
          style={[styles.hero, { borderBottomLeftRadius: wide ? 240 : 100 }]}
          imageStyle={{ borderBottomLeftRadius: wide ? 240 : 100 }}
        >
          <View style={[styles.heroBody, { paddingHorizontal: pad, flexDirection: wide ? 'row' : 'column' }]}>
            <View style={{ flex: 1, gap: 24, paddingVertical: wide ? 40 : 8 }}>
              <Text style={[styles.h1, { fontSize: wide ? 64 : 42, lineHeight: wide ? 70 : 48 }]}>Level up in math today!</Text>
              <Text style={styles.lead}>Personalized one-on-one math tutoring for students who want to understand, not just memorize.</Text>
              <Text style={styles.freeAdvert}>First session free, book it now!</Text>
              <View style={{ alignSelf: 'flex-start' }}><BookButton onPress={goToAvailability} /></View>
            </View>
          </View>
        </ImageBackground>

        {/* Services */}
        <View ref={ref('services')} style={[styles.section, { paddingHorizontal: pad }]}>
          <Text style={styles.h2}>How I can help</Text>
          <View style={styles.serviceRow}>
            {SUBJECTS.map((s) => (
              <View key={s.name} style={styles.service}>
                <Text style={styles.serviceName}>{s.name}</Text>
                <Text style={styles.serviceBlurb}>{s.blurb}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Availability */}
        <View ref={ref('availability')} style={[styles.section, { paddingHorizontal: pad, backgroundColor: colors.mist }]}>
          <Text style={styles.h2}>Availability</Text>
          <View style={styles.availbilityRow}>
            <Text style={styles.sectionNote}>Choose a time to request a session.</Text>
            <Pressable onPress={() => setContactOpen(true)} accessibilityRole="button">
              <Text style={styles.contactLink}>Don't see a time, or have problems booking?</Text>
            </Pressable>
          </View>

          <ContactModal visible={contactOpen} onClose={() => setContactOpen(false)} />
          {!availabilities ? (
            <ActivityIndicator color={colors.slate} />
          ) : (
            <View style={styles.dayRow}>
              {availabilities.map((d) => (
                <View key={d.day} style={styles.dayCol}>
                  <Text style={styles.dayName}>{d.day}</Text>
                  {d.slots.map((s) => {
                    const taken = bookedIds.includes(s.id);
                    return (
                      <Pressable
                        key={s.id}
                        disabled={taken}
                        accessibilityRole="button"
                        accessibilityLabel={`${d.day} ${s.time}`}
                        onPress={() => setSelectedSlot(s)}
                        style={({ hovered }) => [styles.slot, hovered && !taken && styles.slotHover, taken && styles.slotTaken]}
                      >
                        <Text style={[styles.slotText, taken && { textDecorationLine: 'line-through' }]}>
                          {taken ? 'Requested' : s.time}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              ))}
            </View>
          )}
        </View>

        {/* About */}
        <View ref={ref('about')} style={[styles.aboutBand, { paddingHorizontal: pad }]}>
          <Text style={[styles.h2, { color: colors.white }]}>A little about me</Text>
          <View style={{ flexDirection: wide ? 'row' : 'column', alignItems: wide ? 'center' : 'flex-start', gap: 40 }}>
            <Image source={require('../../assets/adam-about.jpg')} style={styles.aboutPhoto} resizeMode="cover" accessibilityLabel="Portrait of Adam Hirshson" />
            <View style={{ flex: 1, gap: 16, maxWidth: 620 }}>
              {ABOUT_TEXT.map((t, i) => <Text key={i} style={styles.aboutText}>{t}</Text>)}
            </View>
          </View>
        </View>

        {/* FAQ */}
        <View ref={ref('faq')} style={[styles.section, { paddingHorizontal: pad, backgroundColor: colors.mist }]}>
          <Text style={styles.h2}>Frequently asked questions</Text>
          <View style={styles.faqList}>
            {faqItems.map((item, i) => {
              const open = openFaq === i;
              return (
                <View key={i} style={styles.faqItem}>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityState={{ expanded: open }}
                    onPress={() => setOpenFaq(open ? null : i)}
                    style={({ hovered }) => [styles.faqHeader, hovered && styles.faqHeaderHover]}
                  >
                    <Text style={styles.faqQuestion}>{item.q}</Text>
                    <Text style={[styles.faqChevron, { transform: [{ rotate: open ? '180deg' : '0deg' }] }]}>▾</Text>
                  </Pressable>
                  {open && <Text style={styles.faqAnswer}>{item.a}</Text>}
                </View>
              );
            })}
          </View>
        </View>

        {/* Footer */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© {new Date().getFullYear()} Adam Hirshson. All rights reserved.</Text>
          <Text style={styles.footerLink} {...linkProps('/privacy')}>Privacy</Text>
        </View>
      </ScrollView>

      <BookingModal
        slot={selectedSlot}
        onClose={() => setSelectedSlot(null)}
        onBooked={(slot) => setBookedIds((ids) => [...ids, slot.id])}
      />
    </View>
  );
}