import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import HomeScreen from '../screens/HomeScreen';
import AddItemScreen from '../screens/AddItemScreen';
import MenuListScreen from '../screens/MenuListScreen';

const Tab = createBottomTabNavigator();

export default function RootNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        // ==== HEADER ====
        headerStyle: { 
          backgroundColor: '#7A4FFF',  // violet principal
          borderBottomLeftRadius: 25,
          borderBottomRightRadius: 25,
          height: 100,
          shadowColor: '#000',
          shadowOpacity: 0.2,
          shadowOffset: { width: 0, height: 2 },
          shadowRadius: 4,
          elevation: 5,
        },
        headerTintColor: '#FFFFFF',
        headerTitleStyle: { 
          fontWeight: '800',
          fontSize: 21,
          letterSpacing: 0.5,
        },

        // ==== TAB BAR ====
        tabBarActiveTintColor: '#7A4FFF',
        tabBarInactiveTintColor: '#AAA',
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 65,
          backgroundColor: '#F8F6FF',
          borderTopWidth: 1,
          borderTopColor: '#E5E0FF',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
          shadowColor: '#7A4FFF',
          shadowOpacity: 0.15,
          shadowOffset: { width: 0, height: -2 },
          shadowRadius: 5,
          elevation: 8,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
          marginBottom: 5,
        },
      }}
    >

      {/* === HOME === */}
      <Tab.Screen 
        name="Home" 
        component={HomeScreen} 
        options={{ 
          tabBarLabel: 'Home',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size + 2} color={color} />
          ),
        }} 
      />

      {/* === ADD ITEM === */}
      <Tab.Screen 
        name="Add" 
        component={AddItemScreen} 
        options={{ 
          tabBarLabel: 'Add',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="add-circle-outline" size={size + 2} color={color} />
          ),
        }} 
      />

      {/* === MENU LIST === */}
      <Tab.Screen 
        name="Menu" 
        component={MenuListScreen} 
        options={{ 
          tabBarLabel: 'Menu',
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="restaurant-outline" size={size + 2} color={color} />
          ),
        }} 
      />

    </Tab.Navigator>
  );
}
