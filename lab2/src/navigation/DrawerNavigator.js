import React from 'react';
import { createDrawerNavigator } from '@react-navigation/drawer';
import NewsStackNavigator from './NewsStackNavigator';
import ContactsScreen from '../screens/ContactsScreen';
import CustomDrawerContent from './CustomDrawerContent';

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        // Стиль header для Drawer (використовується лише для ContactsScreen)
        headerStyle: { backgroundColor: '#4A90E2' },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { fontWeight: '700', fontSize: 17 },
        drawerActiveTintColor: '#4A90E2',
        drawerInactiveTintColor: '#555',
        swipeEnabled: true,
        swipeEdgeWidth: 50,
      }}
    >
      {/*
        News: headerShown: false — прибираємо header Drawer'а,
        щоб уникнути подвійного header'а (Stack має власний)
      */}
      <Drawer.Screen
        name="News"
        component={NewsStackNavigator}
        options={{ headerShown: false, title: 'Новини' }}
      />

      {/*
        Contacts: header від Drawer — тут Stack немає,
        тому подвійного header'а не буде
      */}
      <Drawer.Screen
        name="Contacts"
        component={ContactsScreen}
        options={{ title: 'Контакти' }}
      />
    </Drawer.Navigator>
  );
}
