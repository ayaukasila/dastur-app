import { useMemo, useState } from 'react';
import { Ionicons } from '@expo/vector-icons';
import { Alert, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { regions } from '../../data/regions';
import { vendors } from '../../data/shopData';

export default function VendorDetailScreen({ route }) {
  const vendorId = route?.params?.vendorId;
  const vendor = vendors.find((item) => item.id === vendorId) || vendors[0];
  const isGoods = vendor.type === 'goods';
  const regionName = regions.find((r) => r.id === vendor.regionId)?.name || vendor.regionId;
  const [reviews, setReviews] = useState(vendor.reviews || []);
  const [reviewText, setReviewText] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [comment, setComment] = useState('');

  const formattedPrice = useMemo(() => vendor.priceFrom.toLocaleString(), [vendor.priceFrom]);

  const addReview = () => {
    if (!reviewText.trim()) {
      return;
    }
    setReviews((prev) => [reviewText.trim(), ...prev]);
    setReviewText('');
  };

  const submitBooking = () => {
    Alert.alert('Заявка отправлена', 'Спасибо! Исполнитель свяжется с вами.');
    setName('');
    setPhone('');
    setDate('');
    setComment('');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.hero}>
        <Ionicons name={vendor.icon} size={52} color="#1A1A1A" />
      </View>
      <Text style={styles.title}>{vendor.name}</Text>
      <Text style={styles.subtitle}>{vendor.title}</Text>
      <Text style={styles.meta}>Регион: {regionName}</Text>
      <Text style={styles.meta}>Цена от {formattedPrice} ₸</Text>
      <Text style={styles.meta}>Рейтинг: {vendor.rating}</Text>

      <Text style={styles.sectionTitle}>Описание</Text>
      <Text style={styles.text}>{vendor.description}</Text>

      <Text style={styles.sectionTitle}>Почему выбирают</Text>
      {vendor.whyChoose.map((item) => (
        <Text key={item} style={styles.bullet}>• {item}</Text>
      ))}

      <Text style={styles.sectionTitle}>Отзывы</Text>
      {reviews.map((item, idx) => (
        <View key={`${item}-${idx}`} style={styles.reviewCard}>
          <Text style={styles.text}>{item}</Text>
        </View>
      ))}
      <TextInput
        style={styles.input}
        placeholder="Добавить отзыв"
        placeholderTextColor="#8B8B86"
        value={reviewText}
        onChangeText={setReviewText}
      />
      <Pressable style={styles.secondaryBtn} onPress={addReview}>
        <Text style={styles.secondaryBtnText}>Добавить отзыв</Text>
      </Pressable>

      <View style={styles.actions}>
        <Pressable style={styles.primaryBtn} onPress={() => Linking.openURL(`https://wa.me/${vendor.whatsapp}`)}>
          <Text style={styles.primaryBtnText}>WhatsApp</Text>
        </Pressable>
        <Pressable style={styles.secondaryBtn} onPress={() => Linking.openURL(`tel:${vendor.phone}`)}>
          <Text style={styles.secondaryBtnText}>Позвонить</Text>
        </Pressable>
      </View>

      <Text style={styles.sectionTitle}>{isGoods ? 'Оформить заказ' : 'Забронировать'}</Text>
      <TextInput style={styles.input} placeholder="Имя" placeholderTextColor="#8B8B86" value={name} onChangeText={setName} />
      <TextInput style={styles.input} placeholder="Телефон" placeholderTextColor="#8B8B86" keyboardType="phone-pad" value={phone} onChangeText={setPhone} />
      <TextInput style={styles.input} placeholder={isGoods ? 'Дата доставки' : 'Дата'} placeholderTextColor="#8B8B86" value={date} onChangeText={setDate} />
      <TextInput
        style={[styles.input, styles.inputMultiline]}
        placeholder="Комментарий"
        placeholderTextColor="#8B8B86"
        value={comment}
        onChangeText={setComment}
        multiline
      />
      <Pressable style={styles.primaryBtn} onPress={submitBooking}>
        <Text style={styles.primaryBtnText}>{isGoods ? 'Оформить заказ' : 'Отправить заявку'}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FAFAF8' },
  content: { padding: 16, paddingBottom: 24 },
  hero: { height: 180, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8E8E4', alignItems: 'center', justifyContent: 'center', marginBottom: 12 },
  title: { fontSize: 26, fontWeight: '700', color: '#1A1A1A' },
  subtitle: { marginTop: 6, color: '#6B6B6B' },
  meta: { marginTop: 4, color: '#1A1A1A' },
  sectionTitle: { marginTop: 16, marginBottom: 8, fontSize: 18, fontWeight: '700', color: '#1A1A1A' },
  text: { color: '#1A1A1A', lineHeight: 22 },
  bullet: { color: '#1A1A1A', marginBottom: 4 },
  reviewCard: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E8E8E4', borderRadius: 10, padding: 10, marginBottom: 8 },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E8E8E4',
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 10,
    color: '#1A1A1A',
  },
  inputMultiline: { minHeight: 90, textAlignVertical: 'top' },
  actions: { flexDirection: 'row', gap: 10, marginTop: 8 },
  primaryBtn: { backgroundColor: '#C0392B', borderRadius: 10, height: 44, alignItems: 'center', justifyContent: 'center', flex: 1, marginTop: 8 },
  primaryBtnText: { color: '#FFFFFF', fontWeight: '700' },
  secondaryBtn: { backgroundColor: '#FFFFFF', borderRadius: 10, borderWidth: 1, borderColor: '#E8E8E4', height: 44, alignItems: 'center', justifyContent: 'center', flex: 1, marginTop: 8 },
  secondaryBtnText: { color: '#1A1A1A', fontWeight: '700' },
});
