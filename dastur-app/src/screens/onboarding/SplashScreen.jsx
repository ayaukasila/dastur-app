import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function SplashScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <View style={styles.patternTop} />
      <Text style={styles.title}>Дәстүр</Text>
      <Text style={styles.slogan}>«Сохраним традиции - они сохранят нас»</Text>
      <Text style={styles.subtitle}>
        Платформа для всех, кто хочет знать традиции и обычаи казахского народа
      </Text>
      <Pressable style={styles.button} onPress={() => navigation.navigate('RegionSelect')}>
        <Text style={styles.buttonText}>Начать</Text>
      </Pressable>
      <View style={styles.patternBottom} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#F5EDD8',
  },
  patternTop: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 90,
    borderBottomWidth: 1,
    borderBottomColor: '#E8D5A3',
  },
  patternBottom: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 90,
    borderTopWidth: 1,
    borderTopColor: '#E8D5A3',
  },
  title: {
    fontSize: 34,
    fontWeight: '700',
    color: '#1A1A1A',
    marginBottom: 12,
    textAlign: 'center',
  },
  slogan: {
    fontSize: 28,
    lineHeight: 38,
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 14,
  },
  subtitle: {
    fontSize: 16,
    color: '#6B6B6B',
    textAlign: 'center',
    marginBottom: 28,
  },
  button: {
    backgroundColor: '#C0392B',
    borderRadius: 12,
    height: 52,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
