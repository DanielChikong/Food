import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './screens/HomeScreen';
import ManageMenuScreen from './screens/ManageMenuScreen';
import GuestFilterScreen from './screens/GuestFilterScreen';

export type MenuItem = {
  dishName: string;
  description: string;
  course: string;
  price: number;
};

export type RootStackParamList = {
  Home: undefined;
  ManageMenu: undefined;
  GuestFilter: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);

  return (
    <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
    <Stack.Screen name="Home">
    {(props) => (
      <HomeScreen
      {...props}
      menuItems={menuItems}
      setMenuItems={setMenuItems}
      />
    )}
    </Stack.Screen>
    <Stack.Screen name="ManageMenu" options={{ title: 'Manage Menu' }}>
    {(props) => (
      <ManageMenuScreen
      {...props}
      menuItems={menuItems}
      setMenuItems={setMenuItems}
      />
    )}
    </Stack.Screen>
    <Stack.Screen name="GuestFilter" options={{ title: 'Filter by Course' }}>
    {(props) => <GuestFilterScreen {...props} menuItems={menuItems} />}
    </Stack.Screen>
    </Stack.Navigator>
    </NavigationContainer>
  );
}
