import { createStackNavigator } from '@react-navigation/stack';
import BazarHomeScreen from '../screens/bazar/BazarHomeScreen';
import CategoryScreen from '../screens/bazar/CategoryScreen';
import VendorDetailScreen from '../screens/bazar/VendorDetailScreen';

const Stack = createStackNavigator();

export default function BazarStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#1A1A1A',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="BazarHome" component={BazarHomeScreen} options={{ title: 'Базар' }} />
      <Stack.Screen
        name="Category"
        component={CategoryScreen}
        options={({ route }) => ({ title: route?.params?.title || 'Категория' })}
      />
      <Stack.Screen name="VendorDetail" component={VendorDetailScreen} options={{ title: 'Карточка' }} />
    </Stack.Navigator>
  );
}
