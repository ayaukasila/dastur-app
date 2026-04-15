import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { Linking, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { stageMeta } from '../../constants/stages';
import { regions, zones } from '../../data/regions';
import { traditions } from '../../data/traditions';
import { useRegion } from '../../hooks/useRegion';

const serviceLabel = {
  tamada: 'Тамада',
  musicians: 'Музыканты',
  'photo-video': 'Фото/Видео',
  stylist: 'Стилист / Визаж',
  decor: 'Декор',
  kasapshi: 'Қасапшы',
};

const stagePlaybook = {
  birth: {
    prep: [
      'Определите круг близких, которых обязательно нужно пригласить.',
      'Подготовьте спокойный формат и комфорт для матери и ребенка.',
      'Согласуйте короткий сценарий с учетом времени благословения старших.',
    ],
    run: [
      'Сначала приветствуют старших и дают слово для бата.',
      'Основной акцент делается на смысле обряда, а не на длительной программе.',
      'Завершение проводится в семейной форме с четкими договоренностями по следующему этапу.',
    ],
  },
  childhood: {
    prep: [
      'Подготовьте символические атрибуты обряда заранее.',
      'Назначьте ответственного за фото/видео и тайминг.',
      'Продумайте короткий семейный сценарий без перегрузки программы.',
    ],
    run: [
      'Начните с приветствия семьи и объяснения смысла традиции.',
      'Проведите главный ритуал в центре программы, чтобы все гости его увидели.',
      'После ритуала дайте слово старшим для напутствий ребенку.',
    ],
  },
  youth: {
    prep: [
      'Согласуйте формат мероприятия: семейный или расширенный.',
      'Подготовьте блок напутствий и образовательный/смысловой акцент.',
      'Заранее определите порядок выступлений старших.',
    ],
    run: [
      'Откройте мероприятие разъяснением значения переходного этапа.',
      'Сохраните баланс между праздничной частью и наставлениями.',
      'Завершите обряд четкими пожеланиями и бата.',
    ],
  },
  family: {
    prep: [
      'Определите общий бюджет и распределите расходы между сторонами.',
      'Соберите список гостей и закрепите ответственных за логистику.',
      'Заранее согласуйте порядок обрядов, ведущего и временные окна.',
    ],
    run: [
      'Соблюдайте последовательность этапов без перестановки ключевых ритуалов.',
      'Отдельно выделите время для старших родственников и благословения.',
      'Держите темп программы ровным: ритуал, поздравления, затем развлекательная часть.',
    ],
  },
  maturity: {
    prep: [
      'Согласуйте формат встречи: семейный или родовой круг.',
      'Подготовьте блок благодарности и напутствий младшим.',
      'Определите, кто из старших будет говорить первым.',
    ],
    run: [
      'Начните с уважительного приветствия и обозначения смысла события.',
      'Сделайте акцент на преемственности поколений и ответственности.',
      'Завершите мероприятие благословением и спокойной семейной частью.',
    ],
  },
  old: {
    prep: [
      'Организуйте комфортные условия для старших участников.',
      'Продумайте более спокойный темп мероприятия.',
      'Подготовьте блок благодарности за жизненный путь старшего поколения.',
    ],
    run: [
      'Выделите старшим центральную роль в сценарии.',
      'Сделайте акцент на семейной памяти и традиционной передаче опыта.',
      'Завершите событие напутствием потомкам и бата.',
    ],
  },
  farewell: {
    prep: [
      'Согласуйте порядок действий семьи и общины без спешки.',
      'Определите ответственных за организационные и бытовые вопросы.',
      'Соблюдайте уважительный формат и единый регламент проведения.',
    ],
    run: [
      'Сохраните строгую последовательность прощального обряда.',
      'Поддерживайте близких через понятные и спокойные организационные шаги.',
      'Завершите мероприятия в форме уважительного поминального порядка.',
    ],
  },
  holiday: {
    prep: [
      'Согласуйте общий формат праздника для семьи и гостей.',
      'Подготовьте традиционные элементы, которые обязательны для этой даты.',
      'Определите блок благословений и культурной программы.',
    ],
    run: [
      'Начните с традиционного приветствия и объяснения смысла праздника.',
      'Сделайте центральным элементом общий обряд или праздничный ритуал.',
      'Завершите мероприятие коллективными пожеланиями и встречей гостей.',
    ],
  },
};

const regionalPattern = {
  south: [
    'Формат обычно более масштабный: чаще зовут расширенный круг родственников.',
    'В сценарии выделяют больше времени на обрядовую часть и благословения старших.',
    'Практика: закладывайте запас по времени, чтобы сохранить торжественность без спешки.',
  ],
  north: [
    'Чаще выбирают структурированный и сдержанный формат проведения.',
    'Важен четкий тайминг этапов и удобство для всех гостей.',
    'Практика: заранее фиксируйте длительность каждого блока и роли участников.',
  ],
  west: [
    'Выражен акцент на гостеприимстве и активной роли родни в поздравлениях.',
    'Нередко больше музыкальных и публичных поздравительных блоков.',
    'Практика: синхронизируйте развлекательную часть с ритуальной, чтобы не потерять смысл.',
  ],
  east: [
    'Сильный фокус на традиционной последовательности и уважительном формате обряда.',
    'Большое значение придают смысловой части, напутствиям и порядку выступлений.',
    'Практика: заранее согласуйте порядок действий, чтобы сохранить канон традиции.',
  ],
};

export default function TraditionDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();
  const id = route?.params?.id;
  const tradition = traditions.find((item) => item.id === id) || traditions[0];
  const prevTradition = traditions.find((item) => item.id === tradition.prevTraditionId) || null;
  const nextTradition = traditions.find((item) => item.id === tradition.nextTraditionId) || null;
  const [showAllRegions, setShowAllRegions] = useState(false);
  const { regionId, zone } = useRegion();

  const regionName = regions.find((item) => item.id === regionId)?.name || 'Регион не выбран';
  const stageInfo = stageMeta[tradition.stage];
  const regionalGuide = tradition.regionalGuide || null;
  const defaultPlaybook = stagePlaybook[tradition.stage] || stagePlaybook.family;
  const detailedInstruction = tradition.content?.detailedInstruction || {
    preparation: defaultPlaybook.prep,
    weddingDay: defaultPlaybook.run,
  };

  const steps = useMemo(() => {
    if (tradition?.content?.steps?.length) {
      return tradition.content.steps;
    }
    return [];
  }, [tradition]);

  const openRegionSelect = () => {
    navigation.getParent()?.getParent()?.navigate('RegionSelect');
  };

  const openBazarCategory = (category) => {
    navigation.getParent()?.navigate('BazarTab', {
      screen: 'Category',
      params: {
        category,
        regionId,
      },
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 120 + insets.bottom }]}>
        <Text style={styles.title}>{tradition.title}</Text>
        <Text style={styles.subtitle}>{tradition.titleRu}</Text>

        <View style={styles.metaRow}>
          <View style={[styles.stageTag, { backgroundColor: stageInfo?.color || '#C0392B' }]}>
            <Text style={styles.stageText}>{stageInfo?.label || 'Традиция'}</Text>
          </View>
          <Pressable style={styles.regionBadge} onPress={openRegionSelect}>
            <View style={styles.regionInner}>
              <Ionicons name="location-outline" size={14} color="#E65100" />
              <Text style={styles.regionBadgeText}>{regionName}</Text>
            </View>
          </Pressable>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Описание</Text>
          <Text style={styles.paragraph}>{tradition.content?.intro}</Text>
          <Text style={styles.paragraph}>{tradition.content?.meaning}</Text>
          <View style={styles.detailCard}>
            <Text style={styles.detailTitle}>Подробная инструкция</Text>
            <Text style={styles.detailSubtitle}>Подготовка</Text>
            {detailedInstruction.preparation.map((line) => (
              <Text key={line} style={styles.detailPoint}>• {line}</Text>
            ))}
            <Text style={styles.detailSubtitle}>Проведение</Text>
            {detailedInstruction.weddingDay.map((line) => (
              <Text key={line} style={styles.detailPoint}>• {line}</Text>
            ))}
          </View>
        </View>

        {steps.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Этапы проведения</Text>
            {steps.map((step) => (
              <Pressable
                key={step.id}
                style={styles.row}
                onPress={() => navigation.navigate('SubTradition', { traditionId: tradition.id, stepId: step.id })}
              >
                <View style={{ flex: 1 }}>
                  <Text style={styles.rowTitle}>{step.title}</Text>
                  <Text style={styles.rowSub}>{step.desc}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#A0A0A0" />
              </Pressable>
            ))}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Как проводят в {regionName}</Text>
          <Text style={styles.paragraph}>{tradition.regionalVariations?.[zone] || tradition.regionalVariations?.south}</Text>
          {!!regionalGuide?.[zone] && (
            <View style={styles.detailCard}>
              <Text style={styles.detailTitle}>{regionalGuide[zone].title}</Text>
              {regionalGuide[zone].points.map((line) => (
                <Text key={line} style={styles.detailPoint}>• {line}</Text>
              ))}
            </View>
          )}
          {!regionalGuide?.[zone] && (
            <View style={styles.detailCard}>
              <Text style={styles.detailTitle}>Региональные особенности</Text>
              {(regionalPattern[zone] || regionalPattern.south).map((line) => (
                <Text key={line} style={styles.detailPoint}>• {line}</Text>
              ))}
            </View>
          )}
          <Pressable onPress={() => setShowAllRegions((prev) => !prev)}>
            <Text style={styles.otherRegions}>Другие регионы</Text>
          </Pressable>
          {showAllRegions && (
            <View style={styles.zonesWrap}>
              {Object.entries(zones).map(([key, z]) => (
                <View key={key} style={styles.zoneItem}>
                  <Text style={styles.zoneLabel}>{z.label}</Text>
                  <Text style={styles.zoneText}>{tradition.regionalVariations?.[key]}</Text>
                  {!!regionalGuide?.[key] && (
                    <View style={{ marginTop: 6 }}>
                      {regionalGuide[key].points.map((line) => (
                        <Text key={line} style={styles.zonePoint}>• {line}</Text>
                      ))}
                    </View>
                  )}
                  {!regionalGuide?.[key] && (
                    <View style={{ marginTop: 6 }}>
                      {(regionalPattern[key] || regionalPattern.south).map((line) => (
                        <Text key={line} style={styles.zonePoint}>• {line}</Text>
                      ))}
                    </View>
                  )}
                </View>
              ))}
            </View>
          )}
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Что организовать</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.servicesWrap}>
            {tradition.relatedServices.map((service) => (
              <Pressable key={service} style={styles.serviceCard} onPress={() => openBazarCategory(service)}>
                <Text style={styles.serviceTitle}>{serviceLabel[service] || service}</Text>
                <Text style={styles.serviceSub}>Перейти в Базар</Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: 8 + insets.bottom }]}>
        <Pressable
          style={[styles.bottomBtn, !prevTradition && styles.bottomBtnDisabled]}
          disabled={!prevTradition}
          onPress={() => prevTradition && navigation.replace('TraditionDetail', { id: prevTradition.id })}
        >
          <Text style={styles.bottomBtnText}>← Предыдущая</Text>
        </Pressable>
        <Pressable style={styles.bottomBtn} onPress={() => Linking.openURL('https://dastur.kz')}>
          <Text style={styles.bottomBtnText}>На сайте</Text>
        </Pressable>
        <Pressable
          style={[styles.bottomBtn, !nextTradition && styles.bottomBtnDisabled]}
          disabled={!nextTradition}
          onPress={() => nextTradition && navigation.replace('TraditionDetail', { id: nextTradition.id })}
        >
          <Text style={styles.bottomBtnText}>Следующая →</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  content: { padding: 16, paddingBottom: 110 },
  title: { fontSize: 30, fontWeight: '700', color: '#1A1A1A' },
  subtitle: { marginTop: 4, fontSize: 16, color: '#6B6B6B' },
  metaRow: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 8 },
  stageTag: { borderRadius: 999, paddingHorizontal: 10, paddingVertical: 6 },
  stageText: { color: '#FFFFFF', fontWeight: '700', fontSize: 12 },
  regionBadge: {
    backgroundColor: '#FFF3E0',
    borderColor: '#FFCC80',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  regionInner: { flexDirection: 'row', alignItems: 'center', gap: 5 },
  regionBadgeText: { color: '#E65100', fontSize: 12, fontWeight: '600' },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', marginBottom: 10 },
  paragraph: { color: '#1A1A1A', fontSize: 16, lineHeight: 24, marginBottom: 10 },
  detailCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E4',
    borderRadius: 12,
    padding: 12,
    marginTop: 4,
  },
  detailTitle: { color: '#1A1A1A', fontWeight: '700', marginBottom: 8, fontSize: 15 },
  detailSubtitle: { color: '#6B6B6B', fontWeight: '700', marginTop: 6, marginBottom: 4, fontSize: 13 },
  detailPoint: { color: '#1A1A1A', lineHeight: 21, marginBottom: 2 },
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    padding: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowTitle: { fontSize: 15, fontWeight: '700', color: '#1A1A1A' },
  rowSub: { marginTop: 4, color: '#6B6B6B' },
  otherRegions: { color: '#C0392B', fontWeight: '600' },
  zonesWrap: { marginTop: 10, gap: 8 },
  zoneItem: { backgroundColor: '#FFFFFF', borderRadius: 10, borderWidth: 1, borderColor: '#E8E8E4', padding: 10 },
  zoneLabel: { color: '#6B6B6B', fontWeight: '700', marginBottom: 4 },
  zoneText: { color: '#1A1A1A' },
  zonePoint: { color: '#1A1A1A', lineHeight: 20, marginBottom: 2 },
  servicesWrap: { gap: 10 },
  serviceCard: {
    width: 170,
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E8E4',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  serviceTitle: { color: '#1A1A1A', fontWeight: '700', marginBottom: 4 },
  serviceSub: { color: '#6B6B6B', fontSize: 12 },
  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    flexDirection: 'row',
    paddingHorizontal: 8,
    paddingVertical: 8,
    gap: 6,
    borderTopWidth: 1,
    borderTopColor: '#E8E8E4',
    backgroundColor: '#FFFFFF',
  },
  bottomBtn: {
    flex: 1,
    height: 36,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  bottomBtnDisabled: { opacity: 0.45 },
  bottomBtnText: { color: '#1A1A1A', fontSize: 12, fontWeight: '600' },
});
