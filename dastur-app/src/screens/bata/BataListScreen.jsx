import { Ionicons } from '@expo/vector-icons';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { bata } from '../../data/bata';

export default function BataListScreen({ navigation }) {
  const categories = [...new Map(bata.map((item) => [item.category, item])).values()];

  return (
    <View style={styles.container}>
      <FlatList
        data={categories}
        keyExtractor={(item) => item.category}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            onPress={() =>
              navigation.navigate('BataCategory', {
                category: item.category,
                title: item.categoryLabel,
              })
            }
          >
            <Ionicons name="accessibility-outline" size={20} color="#1A1A1A" style={styles.icon} />
            <Text style={styles.label}>{item.categoryLabel}</Text>
            <Text style={styles.hint}>Благословения и напутствия по теме</Text>
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  listContent: { padding: 16, gap: 12 },
  card: { backgroundColor: '#FFFFFF', borderRadius: 12, borderWidth: 1, borderColor: '#E8E8E4', padding: 14 },
  icon: { marginBottom: 8 },
  label: { fontSize: 16, fontWeight: '700', color: '#1A1A1A' },
  hint: { marginTop: 4, fontSize: 13, color: '#6B6B6B' },
});
