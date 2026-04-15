import { createStackNavigator } from '@react-navigation/stack';
import SubTraditionScreen from '../screens/traditions/SubTraditionScreen';
import TraditionDetailScreen from '../screens/traditions/TraditionDetailScreen';
import TraditionsListScreen from '../screens/traditions/TraditionsListScreen';

const Stack = createStackNavigator();

export default function TraditionsStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#FFFFFF' },
        headerTintColor: '#1A1A1A',
        headerTitleStyle: { fontWeight: '700' },
      }}
    >
      <Stack.Screen name="TraditionsList" component={TraditionsListScreen} options={{ title: 'Традиции' }} />
      <Stack.Screen name="TraditionDetail" component={TraditionDetailScreen} options={{ title: 'Карточка традиции' }} />
      <Stack.Screen name="SubTradition" component={SubTraditionScreen} options={{ title: 'Подтрадиция' }} />
    </Stack.Navigator>
  );
}
