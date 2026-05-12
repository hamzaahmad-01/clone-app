import React from 'react';
import { StatusBar, TouchableOpacity, Text, View, Image, StyleSheet } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';

import ChatsScreen from './screens/ChatsScreen';
import StatusScreen from './screens/StatusScreen';
import CallsScreen from './screens/CallsScreen';
import ChatDetailScreen from './screens/ChatDetailScreen';
import StatusDetailScreen from './screens/StatusDetailScreen';
import Header from './components/Header';
import { chats } from './data/chat';

const Tab = createMaterialTopTabNavigator();
const Stack = createStackNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          backgroundColor: '#075E54',
          elevation: 0,
          shadowOpacity: 0,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          fontWeight: 'bold',
          textTransform: 'none',
        },
        tabBarIndicatorStyle: {
          backgroundColor: '#fff',
          height: 3,
        },
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: 'rgba(255,255,255,0.6)',
      }}
    >
      <Tab.Screen 
        name="Chats" 
        component={ChatsScreen}
        options={{ tabBarLabel: 'CHATS' }}
      />
      <Tab.Screen 
        name="Status" 
        component={StatusScreen}
        options={{ tabBarLabel: 'STATUS' }}
      />
      <Tab.Screen 
        name="Calls" 
        component={CallsScreen}
        options={{ tabBarLabel: 'CALLS' }}
      />
    </Tab.Navigator>
  );
}

function ChatDetailHeader({ route }) {
  const { userId, userName } = route.params;
  const chat = chats.find(c => c.id === userId);

  return {
    headerTitle: () => (
      <View style={chatHeaderStyles.headerContainer}>
        {chat && (
          <Image 
            source={{ uri: chat.avatar }} 
            style={chatHeaderStyles.avatar}
          />
        )}
        <View style={chatHeaderStyles.headerInfo}>
          <Text style={chatHeaderStyles.headerName}>
            {userName || 'Chat'}
          </Text>
          {chat && chat.online && (
            <Text style={chatHeaderStyles.onlineStatus}>online</Text>
          )}
        </View>
      </View>
    ),
    headerStyle: { 
      backgroundColor: '#075E54',
    },
    headerTintColor: '#fff',
    headerRight: () => (
      <View style={chatHeaderStyles.headerIcons}>
        <TouchableOpacity style={chatHeaderStyles.iconBtn}>
          <Text style={chatHeaderStyles.iconText}>📞</Text>
        </TouchableOpacity>
        <TouchableOpacity style={chatHeaderStyles.iconBtn}>
          <Text style={chatHeaderStyles.iconText}>📹</Text>
        </TouchableOpacity>
        <TouchableOpacity style={chatHeaderStyles.iconBtn}>
          <Text style={chatHeaderStyles.iconText}>⋮</Text>
        </TouchableOpacity>
      </View>
    ),
  };
}

export default function App() {
  return (
    <NavigationContainer>
      <StatusBar backgroundColor="#075E54" barStyle="light-content" />
      <Stack.Navigator>
        <Stack.Screen
          name="Main"
          component={MainTabs}
          options={{
            header: () => <Header />,
          }}
        />
        <Stack.Screen
          name="ChatDetail"
          component={ChatDetailScreen}
          options={(props) => ChatDetailHeader(props)}
        />
        <Stack.Screen
          name="StatusDetail"
          component={StatusDetailScreen}
          options={({ route }) => ({
            title: route.params?.userName || 'Status',
            headerStyle: { backgroundColor: '#075E54' },
            headerTintColor: '#fff',
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const chatHeaderStyles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: -10,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: 10,
  },
  headerInfo: {
    justifyContent: 'center',
  },
  headerName: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  onlineStatus: {
    color: '#A9DFBF',
    fontSize: 12,
  },
  headerIcons: {
    flexDirection: 'row',
    marginRight: 10,
  },
  iconBtn: {
    marginLeft: 20,
    padding: 5,
  },
  iconText: {
    fontSize: 20,
    color: '#fff',
  },
});