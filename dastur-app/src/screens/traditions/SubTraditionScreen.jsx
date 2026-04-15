import { Ionicons } from '@expo/vector-icons';
import { useMemo } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { regions } from '../../data/regions';
import { traditions } from '../../data/traditions';
import { useRegion } from '../../hooks/useRegion';

export default function SubTraditionScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const { traditionId, stepId } = route?.params || {};
  const tradition = traditions.find((item) => item.id === traditionId) || traditions[0];
  const steps = tradition?.content?.steps || [];
  const index = steps.findIndex((item) => item.id === stepId);
  const currentStep = steps[index] || steps[0];
  const prevStep = index > 0 ? steps[index - 1] : null;
  const nextStep = index >= 0 && index < steps.length - 1 ? steps[index + 1] : null;
  const { regionId, zone } = useRegion();
  const regionName = regions.find((item) => item.id === regionId)?.name || 'Регион не выбран';

  const zoneText = useMemo(() => {
    return tradition.regionalVariations?.[zone] || tradition.regionalVariations?.south;
  }, [tradition, zone]);

  const openRegionSelect = () => {
    navigation.getParent()?.getParent()?.navigate('RegionSelect');
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 120 + insets.bottom }]}>
        <Text style={styles.breadcrumb}>Традиции → {tradition.title} → {currentStep?.title}</Text>
        <Text style={styles.title}>{currentStep?.title || 'Подтрадиция'}</Text>
        <Pressable style={styles.regionBadge} onPress={openRegionSelect}>
          <View style={styles.regionInner}>
            <Ionicons name="location-outline" size={14} color="#E65100" />
            <Text style={styles.regionText}>{regionName}</Text>
          </View>
        </Pressable>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Что такое {currentStep?.title}</Text>
          <Text style={styles.text}>{currentStep?.desc || 'Описание шага будет добавлено.'}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Как проводят в {regionName}</Text>
          <Text style={styles.text}>{zoneText}</Text>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Нужные услуги</Text>
          <View style={styles.servicesRow}>
            {tradition.relatedServices?.slice(0, 3).map((service) => (
              <Pressable
                key={service}
                style={styles.serviceChip}
                onPress={() =>
                  navigation.getParent()?.navigate('BazarTab', {
                    screen: 'Category',
                    params: { category: service, regionId },
                  })
                }
              >
                <Text style={styles.serviceText}>{service}</Text>
              </Pressable>
            ))}
          </View>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: 8 + insets.bottom }]}>
        <Pressable
          style={[styles.bottomBtn, !prevStep && styles.bottomBtnDisabled]}
          disabled={!prevStep}
          onPress={() => prevStep && navigation.replace('SubTradition', { traditionId: tradition.id, stepId: prevStep.id })}
        >
          <Text style={styles.bottomBtnText}>← {prevStep?.title || 'Назад'}</Text>
        </Pressable>
        <Pressable style={styles.bottomBtn} onPress={() => Linking.openURL('https://dastur.kz')}>
          <Text style={styles.bottomBtnText}>На сайте</Text>
        </Pressable>
        <Pressable
          style={[styles.bottomBtn, !nextStep && styles.bottomBtnDisabled]}
          disabled={!nextStep}
          onPress={() => nextStep && navigation.replace('SubTradition', { traditionId: tradition.id, stepId: nextStep.id })}
        >
          <Text style={styles.bottomBtnText}>{nextStep?.title || 'Далее'} →</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  content: { padding: 16, paddingBottom: 110 },
  breadcrumb: { fontSize: 12, color: '#6B6B6B', marginBottom: 8 },
  title: { fontSize: 30, fontWeight: '700', color: '#1A1A1A', marginBottom: 10 },
  regionBadge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF3E0',
    borderColor: '#FFCC80',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  regionInner: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  regionText: { color: '#E65100', fontSize: 12, fontWeight: '600' },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 20, color: '#1A1A1A', fontWeight: '700', marginBottom: 10 },
  text: { fontSize: 16, color: '#1A1A1A', lineHeight: 24 },
  servicesRow: { flexDirection: 'row', gap: 8, flexWrap: 'wrap' },
  serviceChip: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E8E4',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  serviceText: { color: '#1A1A1A', fontWeight: '600' },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E4',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 8,
  },
  bottomBtn: {
    flex: 1,
    height: 36,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  bottomBtnDisabled: { opacity: 0.45 },
  bottomBtnText: { color: '#1A1A1A', fontSize: 12, fontWeight: '600' },
});
