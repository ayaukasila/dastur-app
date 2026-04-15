import * as Clipboard from 'expo-clipboard';
import { useState } from 'react';
import { Alert, Pressable, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { bata } from '../../data/bata';

export default function BataDetailScreen({ route }) {
  const insets = useSafeAreaInsets();
  const id = route?.params?.id;
  const item = bata.find((entry) => entry.id === id) || bata[0];
  const [isCopied, setIsCopied] = useState(false);

  const onShare = async () => {
    try {
      await Share.share({
        message: `${item.textKaz}\n\n${item.textRu}`,
      });
    } catch (error) {
      Alert.alert('Ошибка', 'Не удалось открыть меню шаринга.');
    }
  };

  const onCopy = async () => {
    await Clipboard.setStringAsync(`${item.textKaz}\n\n${item.textRu}`);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 1400);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: 100 + insets.bottom }]}>
        <Text style={styles.kaz}>{item.textKaz}</Text>
        <Text style={styles.ru}>{item.textRu}</Text>
      </ScrollView>
      <View style={[styles.actions, { paddingBottom: 10 + insets.bottom }]}>
        <Pressable style={styles.actionBtn} onPress={onShare}>
          <Text style={styles.actionText}>Поделиться</Text>
        </Pressable>
        <Pressable style={styles.actionBtn} onPress={onCopy}>
          <Text style={styles.actionText}>{isCopied ? 'Скопировано' : 'Скопировать'}</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  content: { padding: 16, paddingBottom: 90 },
  kaz: { fontSize: 28, lineHeight: 50, color: '#1A1A1A' },
  ru: { marginTop: 16, fontSize: 16, lineHeight: 26, color: '#6B6B6B' },
  actions: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopColor: '#E8E8E4',
    borderTopWidth: 1,
    padding: 10,
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    height: 44,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#E8E8E4',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
  actionText: { color: '#1A1A1A', fontWeight: '700' },
});
