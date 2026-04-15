import AsyncStorage from '@react-native-async-storage/async-storage';
import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { regions, zones } from '../../data/regions';
import { useRegion } from '../../hooks/useRegion';

const zoneOrder = ['south', 'north', 'west', 'east'];

export default function RegionSelectScreen({ navigation }) {
  const { regionId, saveRegion } = useRegion();
  const [selectedId, setSelectedId] = useState(regionId);

  const grouped = useMemo(() => {
    return zoneOrder.map((zoneKey) => {
      const zoneData = zones[zoneKey];
      return {
        key: zoneKey,
        label: zoneData.label,
        regions: zoneData.regions
          .map((id) => regions.find((region) => region.id === id))
          .filter(Boolean),
      };
    });
  }, []);

  const onContinue = async () => {
    if (!selectedId) {
      return;
    }

    await saveRegion(selectedId);
    await AsyncStorage.setItem('@dastur_onboarding_done', '1');
    navigation.reset({
      index: 0,
      routes: [{ name: 'MainTabs' }],
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Выберите ваш регион</Text>
      <Text style={styles.subtitle}>Традиции отличаются в зависимости от региона</Text>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent}>
        {grouped.map((zone) => (
          <View key={zone.key} style={styles.zoneWrap}>
            <Text style={styles.zoneTitle}>{zone.label}</Text>
            {zone.regions.map((region) => {
              const isSelected = selectedId === region.id;
              return (
                <Pressable
                  key={region.id}
                  style={[styles.row, isSelected && styles.rowSelected]}
                  onPress={() => setSelectedId(region.id)}
                >
                  <Text style={[styles.rowText, isSelected && styles.rowTextSelected]}>{region.name}</Text>
                  <Text style={[styles.check, isSelected && styles.checkSelected]}>
                    {isSelected ? '✓' : ''}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        ))}
      </ScrollView>

      <Pressable
        style={[styles.button, !selectedId && styles.buttonDisabled]}
        disabled={!selectedId}
        onPress={onContinue}
      >
        <Text style={styles.buttonText}>Продолжить</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 24,
    padding: 24,
    backgroundColor: '#FAFAF8',
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    color: '#6B6B6B',
    marginBottom: 16,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 16,
  },
  zoneWrap: {
    marginBottom: 18,
  },
  zoneTitle: {
    fontSize: 14,
    color: '#6B6B6B',
    marginBottom: 8,
    fontWeight: '600',
  },
  row: {
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  rowSelected: {
    borderColor: '#C0392B',
  },
  rowText: {
    color: '#1A1A1A',
    fontSize: 15,
  },
  rowTextSelected: {
    color: '#C0392B',
    fontWeight: '600',
  },
  check: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    textAlign: 'center',
    lineHeight: 20,
    color: '#FFFFFF',
    overflow: 'hidden',
  },
  checkSelected: {
    borderColor: '#C0392B',
    backgroundColor: '#C0392B',
  },
  button: {
    backgroundColor: '#C0392B',
    borderRadius: 12,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  buttonDisabled: {
    backgroundColor: '#CFA19C',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
