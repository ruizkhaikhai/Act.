import React from 'react';
import { Text } from 'react-native';

// Import NavigationContainer to manage navigation between screens
import { NavigationContainer } from '@react-navigation/native';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import AppProvider from './AppContext';

// Import the Shop and Cart screen components
import ShopTab from './ShopTab';
import CartTab from './CartTab';

const Tab = createBottomTabNavigator();

export default function App() {

  return (

    // Provides global state to the entire application
    <AppProvider>

      {/* Manages the application's navigation */}
      <NavigationContainer>

        <Tab.Navigator
          screenOptions={{
            headerShown: false,

            tabBarActiveTintColor: '#3867D6',

            tabBarInactiveTintColor: '#999',

            tabBarStyle: {
              height: 65,
              paddingBottom: 8,
              paddingTop: 8,
            },
          }}
        >

          {/* First tab: Shop */}
          <Tab.Screen
            name="Shop"
            component={ShopTab}
            options={{
              title: 'Shop',
              tabBarIcon: () => <TextIcon symbol="🛍️" />,
            }}
          />

          {/* Second tab: Cart */}
          <Tab.Screen
            name="Cart"
            component={CartTab}
            options={{
              title: 'Cart',
              tabBarIcon: () => <TextIcon symbol="🛒" />,
            }}
          />

        </Tab.Navigator>

      </NavigationContainer>

    </AppProvider>
  );
}

// Simple component for tab icons
function TextIcon({ symbol }) {
  return (
    <Text style={{ fontSize: 20 }}>
      {symbol}
    </Text>
  );
}
