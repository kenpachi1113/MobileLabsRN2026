import React from 'react';
import { TouchableOpacity } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import MainScreen from '../screens/MainScreen';
import DetailsScreen from '../screens/DetailsScreen';

const Stack = createStackNavigator();

// Отримуємо navigation від DrawerNavigator, щоб відкривати drawer
export default function NewsStackNavigator({ navigation }) {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: '#4A90E2' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700', fontSize: 17 },
      }}
    >
      {/* Головний екран: кнопка "бургер" відкриває Drawer */}
      <Stack.Screen
        name="Main"
        component={MainScreen}
        options={{
          title: 'Новини',
          headerLeft: () => (
            <TouchableOpacity
              onPress={() => navigation.openDrawer()}
              style={{ paddingLeft: 16, paddingRight: 8 }}
              hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
            >
              <Ionicons name="menu" size={26} color="#FFFFFF" />
            </TouchableOpacity>
          ),
        }}
      />
      {/* Екран деталей: заголовок встановлюється динамічно через useLayoutEffect */}
      <Stack.Screen
        name="Details"
        component={DetailsScreen}
        options={{ title: 'Деталі' }}
      />
    </Stack.Navigator>
  );
}
