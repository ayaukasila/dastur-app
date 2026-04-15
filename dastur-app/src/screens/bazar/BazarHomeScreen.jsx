import { Ionicons } from '@expo/vector-icons';
import { useMemo, useState } from 'react';
import { FlatList, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { regions } from '../../data/regions';
import { goodsCategories, serviceCategories } from '../../data/shopData';
import { useRegion } from '../../hooks/useRegion';
import { useShop } from '../../hooks/useShop';

export default function BazarHomeScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('service');
  const { regionId } = useRegion();
  const regionName = regions.find((item) => item.id === regionId)?.name || 'Выбранный регион';
  const { byRegion } = useShop({ regionId, type: activeTab });

  const nearby = useMemo(() => byRegion.slice(0, 5), [byRegion]);
  const activeCategories = activeTab === 'service' ? serviceCategories : goodsCategories;
  const nearByTitle = activeTab === 'service' ? 'Рядом с вами' : 'Популярные товары';

  return (
    <View style={styles.container}>
      <FlatList
        data={nearby}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={styles.regionText}>Регион: {regionName}</Text>

            <View style={styles.tabs}>
              <Pressable style={[styles.tabBtn, activeTab === 'service' && styles.tabBtnActive]} onPress={() => setActiveTab('service')}>
                <Text style={[styles.tabText, activeTab === 'service' && styles.tabTextActive]}>Услуги</Text>
              </Pressable>
              <Pressable style={[styles.tabBtn, activeTab === 'goods' && styles.tabBtnActive]} onPress={() => setActiveTab('goods')}>
                <Text style={[styles.tabText, activeTab === 'goods' && styles.tabTextActive]}>Товары</Text>
              </Pressable>
            </View>

            <Text style={styles.sectionTitle}>{activeTab === 'service' ? 'Категории услуг' : 'Категории товаров'}</Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
              {activeCategories.map((cat) => (
                <Pressable
                  key={cat.id}
                  style={styles.categoryChip}
                  onPress={() => navigation.navigate('Category', { category: cat.id, title: cat.label, regionId, type: activeTab })}
                >
                  <Ionicons name={cat.icon} size={16} color="#1A1A1A" />
                  <Text style={styles.categoryText}>{cat.label}</Text>
                </Pressable>
              ))}
            </ScrollView>

            <Text style={styles.sectionTitle}>{nearByTitle}</Text>
          </>
        }
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}>
            <Ionicons name={item.icon} size={22} color="#1A1A1A" />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.name}</Text>
              <Text style={styles.sub}>{item.title}</Text>
              <Text style={styles.sub}>Цена от {item.priceFrom.toLocaleString()} ₸ · Рейтинг {item.rating}</Text>
            </View>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>В выбранном регионе пока ничего не найдено.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  content: { padding: 16, paddingBottom: 20, gap: 10 },
  regionText: { color: '#6B6B6B', fontSize: 13, marginBottom: 10 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#1A1A1A', marginTop: 8, marginBottom: 8 },
  tabs: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E8E4',
    borderWidth: 1,
    borderRadius: 12,
    padding: 4,
    flexDirection: 'row',
    gap: 4,
  },
  tabBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 34,
    borderRadius: 8,
  },
  tabBtnActive: { backgroundColor: '#FFF2F1' },
  tabText: { color: '#6B6B6B', fontWeight: '600' },
  tabTextActive: { color: '#C0392B' },
  categories: { gap: 8, paddingBottom: 4 },
  categoryChip: {
    backgroundColor: '#FFFFFF',
    borderColor: '#E8E8E4',
    borderWidth: 1,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 8,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  categoryText: { color: '#1A1A1A', fontWeight: '600' },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    padding: 12,
    flexDirection: 'row',
    gap: 10,
    alignItems: 'center',
  },
  name: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  sub: { marginTop: 2, color: '#6B6B6B' },
  empty: { marginTop: 8, color: '#6B6B6B' },
});
