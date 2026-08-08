import { Tabs } from 'expo-router';
import { Text } from 'react-native';

function TabLabel({ label, focused }: { label: string; focused: boolean }) {
  return (
    <Text style={{ color: focused ? '#7dd3fc' : '#64748b', fontSize: 12 }}>
      {label}
    </Text>
  );
}

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: { backgroundColor: '#0f141c' },
        headerTintColor: '#f8fafc',
        tabBarStyle: { backgroundColor: '#0f141c', borderTopColor: '#1e293b' },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarLabel: ({ focused }) => <TabLabel label="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="friends"
        options={{
          title: 'Friends',
          tabBarLabel: ({ focused }) => (
            <TabLabel label="Friends" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="lobby"
        options={{
          title: 'Lobby',
          href: null,
          tabBarLabel: ({ focused }) => (
            <TabLabel label="Lobby" focused={focused} />
          ),
        }}
      />
      <Tabs.Screen
        name="dm"
        options={{
          title: 'DM',
          tabBarLabel: ({ focused }) => <TabLabel label="DM" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="game"
        options={{
          title: 'Game',
          href: null,
          headerShown: false,
        }}
      />
    </Tabs>
  );
}
