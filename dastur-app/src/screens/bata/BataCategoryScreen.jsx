import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { bata } from '../../data/bata';

export default function BataCategoryScreen({ route, navigation }) {
  const category = route?.params?.category;
  const items = bata.filter((item) => item.category === category);

  return (
    <View style={styles.container}>
      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable style={styles.card} onPress={() => navigation.navigate('BataDetail', { id: item.id })}>
            <Text style={styles.preview} numberOfLines={3}>
              {item.textKaz}
            </Text>
            <Text style={styles.action}>Читать полностью</Text>
          </Pressable>
        )}
        ListEmptyComponent={
          <View style={styles.emptyWrap}>
            <Text style={styles.emptyText}>В этой категории пока нет текстов бата.</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  listContent: { padding: 16, gap: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E8E8E4', padding: 14 },
  preview: { fontSize: 18, lineHeight: 30, color: '#1A1A1A' },
  action: { marginTop: 8, color: '#C0392B', fontWeight: '600' },
  emptyWrap: { marginTop: 24, alignItems: 'center' },
  emptyText: { color: '#6B6B6B' },
});
