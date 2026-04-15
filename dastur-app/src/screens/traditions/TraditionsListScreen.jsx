import { Ionicons } from '@expo/vector-icons';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { stageMeta } from '../../constants/stages';
import { regions } from '../../data/regions';
import { traditions } from '../../data/traditions';
import { useRegion } from '../../hooks/useRegion';

export default function TraditionsListScreen({ navigation }) {
  const { regionId } = useRegion();
  const regionName = regions.find((item) => item.id === regionId)?.name || 'Регион не выбран';
  const sortedTraditions = [...traditions].sort((a, b) => a.id - b.id);

  const openRegionSelect = () => {
    navigation.getParent()?.getParent()?.navigate('RegionSelect');
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.screenTitle}>Дәстүр</Text>
        <Pressable style={styles.regionBadge} onPress={openRegionSelect}>
          <Ionicons name="location-outline" size={14} color="#E65100" />
          <Text style={styles.regionText} numberOfLines={1}>
            {regionName}
          </Text>
        </Pressable>
      </View>

      <FlatList
        data={sortedTraditions}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.hero}>
            <Text style={styles.slogan}>«Сохраним традиции — они сохранят нас»</Text>
            <Text style={styles.heroText}>Все традиции казахского народа: от рождения до похорон</Text>
          </View>
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() => navigation.navigate('TraditionDetail', { id: item.id })}
          >
            <View style={[styles.stageStripe, { backgroundColor: stageMeta[item.stage]?.color || '#C0392B' }]} />
            <View style={styles.cardContent}>
              <View style={styles.cardTopRow}>
                <Ionicons name={stageMeta[item.stage]?.icon || 'book-outline'} size={20} color="#1A1A1A" style={styles.icon} />
                <View style={styles.titleWrap}>
                  <Text style={styles.title}>{item.title}</Text>
                  <Text style={styles.subtitle}>{item.titleRu}</Text>
                </View>
                <Ionicons name="chevron-forward" size={18} color="#A0A0A0" />
              </View>
              <Text style={styles.desc} numberOfLines={1}>
                {item.shortDesc}
              </Text>
              <View style={styles.tagWrap}>
                <Text style={styles.tagText}>{stageMeta[item.stage]?.label || 'Традиция'}</Text>
              </View>
            </View>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  headerRow: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  screenTitle: {
    fontSize: 26,
    fontWeight: '700',
    color: '#1A1A1A',
    flex: 1,
  },
  regionBadge: {
    maxWidth: 180,
    backgroundColor: '#FFF3E0',
    borderColor: '#FFCC80',
    borderWidth: 1,
    borderRadius: 16,
    paddingHorizontal: 10,
    paddingVertical: 6,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  regionText: {
    color: '#E65100',
    fontSize: 12,
    fontWeight: '600',
    flexShrink: 1,
  },
  hero: {
    marginBottom: 10,
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E8E4',
    borderWidth: 1,
    borderRadius: 12,
    padding: 12,
  },
  slogan: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1A1A1A',
    lineHeight: 26,
  },
  heroText: {
    marginTop: 6,
    fontSize: 14,
    color: '#6B6B6B',
  },
  listContent: { paddingHorizontal: 16, paddingBottom: 20, gap: 12 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    overflow: 'hidden',
    flexDirection: 'row',
  },
  stageStripe: {
    width: 3,
  },
  cardContent: {
    flex: 1,
    padding: 12,
  },
  cardTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: { marginRight: 10 },
  titleWrap: { flex: 1 },
  title: { fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  subtitle: { marginTop: 2, color: '#6B6B6B', fontSize: 13 },
  desc: { marginTop: 8, color: '#6B6B6B' },
  tagWrap: {
    alignSelf: 'flex-start',
    marginTop: 10,
    backgroundColor: '#F6F6F3',
    borderColor: '#E8E8E4',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  tagText: {
    color: '#6B6B6B',
    fontSize: 12,
    fontWeight: '600',
  },
});
