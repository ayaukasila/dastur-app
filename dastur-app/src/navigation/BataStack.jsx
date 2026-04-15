import { createStackNavigator } from '@react-navigation/stack';
import BataCategoryScreen from '../screens/bata/BataCategoryScreen';
import BataDetailScreen from '../screens/bata/BataDetailScreen';
import BataListScreen from '../screens/bata/BataListScreen';

const Stack = createStackNavigator();

export default function BataStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#1A1A1A',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="BataList" component={BataListScreen} options={{ title: 'Бата' }} />
      <Stack.Screen
        name="BataCategory"
        component={BataCategoryScreen}
        options={({ route }) => ({ title: route?.params?.title || 'Категория' })}
      />
      <Stack.Screen name="BataDetail" component={BataDetailScreen} options={{ title: 'Текст бата' }} />
    </Stack.Navigator>
  );
}
