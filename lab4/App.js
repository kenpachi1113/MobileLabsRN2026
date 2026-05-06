import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import FileManagerScreen from './src/screens/FileManagerScreen';
import FileViewerScreen from './src/screens/FileViewerScreen';
import FileInfoScreen from './src/screens/FileInfoScreen';

const Stack = createStackNavigator();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: { backgroundColor: '#4A90E2' },
            headerTintColor: '#fff',
            headerTitleStyle: { fontWeight: '700' },
          }}
        >
          <Stack.Screen
            name="FileManager"
            component={FileManagerScreen}
            options={{ title: 'Файловий менеджер' }}
          />
          <Stack.Screen
            name="FileViewer"
            component={FileViewerScreen}
            options={{ title: 'Переглянути файл' }}
          />
          <Stack.Screen
            name="FileInfo"
            component={FileInfoScreen}
            options={{ title: 'Інформація про файл' }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}
