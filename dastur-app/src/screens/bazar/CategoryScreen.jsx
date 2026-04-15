import { Ionicons } from '@expo/vector-icons';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { useShop } from '../../hooks/useShop';

export default function CategoryScreen({ route, navigation }) {
  const { category, title, regionId, type } = route?.params || {};
  const { byCategory } = useShop({ regionId, category, type });

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title || 'Категория'}</Text>
      <Text style={styles.subtitle}>
        {type === 'goods' ? 'Товары по выбранной категории' : 'Исполнители по выбранной категории'}
      </Text>

      <FlatList
        data={byCategory}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate('VendorDetail', { vendorId: item.id })}>
            <View style={styles.nameRow}>
              <Ionicons name={item.icon} size={18} color="#1A1A1A" />
              <Text style={styles.name}>{item.name}</Text>
            </View>
            <Text style={styles.meta}>{item.title}</Text>
            <Text style={styles.meta}>Цена от {item.priceFrom.toLocaleString()} ₸ · Рейтинг {item.rating}</Text>
          </Pressable>
        )}
        ListEmptyComponent={<Text style={styles.empty}>Нет карточек в этой категории для выбранного региона.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8', paddingTop: 12 },
  title: { fontSize: 24, fontWeight: '700', color: '#1A1A1A', paddingHorizontal: 16 },
  subtitle: { marginTop: 4, color: '#6B6B6B', paddingHorizontal: 16, marginBottom: 8 },
  list: { paddingHorizontal: 16, gap: 10, paddingBottom: 20 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E8E8E4', padding: 12 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  name: { fontSize: 16, color: '#1A1A1A', fontWeight: '700' },
  meta: { marginTop: 4, color: '#6B6B6B' },
  empty: { color: '#6B6B6B', marginTop: 8 },
});
