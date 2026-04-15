import { useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const categories = [
  { id: 'question', label: 'Задать вопрос о традиции', icon: 'chatbubble-ellipses-outline' },
  { id: 'improvement', label: 'Предложить улучшение', icon: 'bulb-outline' },
  { id: 'bug', label: 'Сообщить об ошибке', icon: 'bug-outline' },
];

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const [type, setType] = useState(null);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const onSend = () => {
    if (!type || !message.trim()) {
      Alert.alert('Заполните форму', 'Выберите категорию и напишите сообщение.');
      return;
    }
    console.log('feedback', { type, name: name.trim(), message: message.trim() });
    setSent(true);
    setName('');
    setMessage('');
  };

  if (sent) {
    return (
      <View style={[styles.container, { paddingTop: 10 + insets.top }]}>
        <Text style={styles.title}>Спасибо!</Text>
        <Text style={styles.subtitle}>Мы прочитаем и ответим.</Text>
        <Pressable style={styles.button} onPress={() => setSent(false)}>
          <Text style={styles.buttonText}>Отправить еще</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingTop: 10 + insets.top }]}>
      <Text style={styles.title}>Связь с командой Дәстүр</Text>
      <Text style={styles.subtitle}>
        Задайте вопрос, оставьте предложение или сообщите об ошибке
      </Text>

      <View style={styles.block}>
        {categories.map((item) => (
          <Pressable
            key={item.id}
            style={[styles.categoryBtn, type === item.id && styles.categoryBtnActive]}
            onPress={() => setType(item.id)}
          >
            <View style={styles.categoryRow}>
              <Ionicons name={item.icon} size={18} color="#1A1A1A" />
              <Text style={styles.categoryText}>{item.label}</Text>
            </View>
          </Pressable>
        ))}
      </View>

      <View style={styles.block}>
        <TextInput
          style={styles.input}
          placeholder="Имя (опционально)"
          placeholderTextColor="#8B8B86"
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={[styles.input, styles.messageInput]}
          placeholder="Введите сообщение"
          placeholderTextColor="#8B8B86"
          multiline
          value={message}
          onChangeText={setMessage}
        />
        <Pressable style={styles.button} onPress={onSend}>
          <Text style={styles.buttonText}>Отправить</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8', padding: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#1A1A1A' },
  subtitle: { marginTop: 8, color: '#6B6B6B' },
  block: { marginTop: 16, gap: 10 },
  categoryBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E4',
    borderRadius: 12,
    padding: 12,
  },
  categoryBtnActive: { borderColor: '#C0392B', backgroundColor: '#FFF2F1' },
  categoryRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  categoryText: { color: '#1A1A1A', fontWeight: '600' },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E4',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: '#1A1A1A',
  },
  messageInput: { minHeight: 120, textAlignVertical: 'top' },
  button: {
    marginTop: 6,
    backgroundColor: '#C0392B',
    borderRadius: 12,
    height: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#FFFFFF', fontWeight: '700' },
});
