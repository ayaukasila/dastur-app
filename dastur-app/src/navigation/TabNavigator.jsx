import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ChatScreen from '../screens/chat/ChatScreen';
import BataStack from './BataStack';
import BazarStack from './BazarStack';
import TraditionsStack from './TraditionsStack';

const Tab = createBottomTabNavigator();

function getTabIcon(routeName, focused) {
  switch (routeName) {
    case 'TraditionsTab':
      return focused ? 'book' : 'book-outline';
    case 'BataTab':
      return focused ? 'heart' : 'heart-outline';
    case 'BazarTab':
      return focused ? 'storefront' : 'storefront-outline';
    case 'ChatTab':
      return focused ? 'chatbubble' : 'chatbubble-outline';
    default:
      return 'ellipse-outline';
  }
}

export default function TabNavigator() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#C0392B',
        tabBarInactiveTintColor: '#6B6B6B',
        tabBarStyle: {
          height: 70 + insets.bottom,
          paddingTop: 6,
          paddingBottom: 8 + insets.bottom,
          borderTopWidth: 1,
          borderTopColor: '#E8E8E4',
          backgroundColor: '#FFFFFF',
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        tabBarIconStyle: { marginTop: 2 },
        tabBarIcon: ({ focused, color, size }) => (
          <Ionicons name={getTabIcon(route.name, focused)} size={size + 3} color={color} />
        ),
      })}
    >
      <Tab.Screen name="TraditionsTab" component={TraditionsStack} options={{ title: 'Традиции' }} />
      <Tab.Screen name="BataTab" component={BataStack} options={{ title: 'Бата' }} />
      <Tab.Screen name="BazarTab" component={BazarStack} options={{ title: 'Базар' }} />
      <Tab.Screen name="ChatTab" component={ChatScreen} options={{ title: 'Чат' }} />
    </Tab.Navigator>
  );
}
