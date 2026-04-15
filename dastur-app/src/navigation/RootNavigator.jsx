import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import RegionSelectScreen from '../screens/onboarding/RegionSelectScreen';
import SplashScreen from '../screens/onboarding/SplashScreen';
import TabNavigator from './TabNavigator';

const Stack = createStackNavigator();

const appTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: '#FAFAF8',
    card: '#FFFFFF',
    text: '#1A1A1A',
    border: '#E8E8E4',
    primary: '#C0392B',
  },
};

export default function RootNavigator() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRouteName, setInitialRouteName] = useState('Splash');

  useEffect(() => {
    const bootstrap = async () => {
      try {
        const [isOnboardingDone, region] = await Promise.all([
          AsyncStorage.getItem('@dastur_onboarding_done'),
          AsyncStorage.getItem('@dastur_region'),
        ]);

        if (isOnboardingDone === '1' && region) {
          setInitialRouteName('MainTabs');
        } else if (region) {
          setInitialRouteName('MainTabs');
        } else {
          setInitialRouteName('Splash');
        }
      } finally {
        setIsLoading(false);
      }
    };

    bootstrap();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FAFAF8' }}>
        <ActivityIndicator size="large" color="#C0392B" />
      </View>
    );
  }

  return (
    <NavigationContainer theme={appTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName={initialRouteName}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="RegionSelect" component={RegionSelectScreen} />
        <Stack.Screen name="MainTabs" component={TabNavigator} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
