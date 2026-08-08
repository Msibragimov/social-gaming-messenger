import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../../src/api';

type FriendRow = {
  id: string;
  status: string;
  direction: string;
  user: {
    id: string;
    username: string;
    displayName: string;
    presence?: { online: boolean; lobbyId?: string | null };
  };
};

export default function FriendsScreen() {
  const [friends, setFriends] = useState<FriendRow[]>([]);
  const [username, setUsername] = useState('');
  const router = useRouter();

  const load = useCallback(async () => {
    const rows = await api<FriendRow[]>('/friends');
    setFriends(rows);
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load().catch((e) =>
        Alert.alert('Error', e instanceof Error ? e.message : 'Failed'),
      );
    }, [load]),
  );

  async function addFriend() {
    try {
      await api('/friends/request', {
        method: 'POST',
        body: JSON.stringify({ username }),
      });
      setUsername('');
      await load();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Failed');
    }
  }

  async function accept(id: string) {
    await api(`/friends/${id}/accept`, { method: 'POST' });
    await load();
  }

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TextInput
          style={styles.input}
          autoCapitalize="none"
          placeholder="Add by username"
          placeholderTextColor="#64748b"
          value={username}
          onChangeText={setUsername}
        />
        <Pressable style={styles.add} onPress={addFriend}>
          <Text style={styles.addText}>Add</Text>
        </Pressable>
      </View>
      <FlatList
        data={friends}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 16, gap: 10 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{item.user.displayName}</Text>
              <Text style={styles.meta}>
                @{item.user.username} · {item.status}
                {item.user.presence?.online ? ' · online' : ''}
                {item.user.presence?.lobbyId ? ' · in lobby' : ''}
              </Text>
            </View>
            {item.status === 'pending' && item.direction === 'incoming' ? (
              <Pressable style={styles.accept} onPress={() => accept(item.id)}>
                <Text style={styles.acceptText}>Accept</Text>
              </Pressable>
            ) : null}
            {item.status === 'accepted' ? (
              <Pressable
                style={styles.dm}
                onPress={() =>
                  router.push({
                    pathname: '/(app)/dm',
                    params: {
                      peerId: item.user.id,
                      peerName: item.user.displayName,
                    },
                  })
                }
              >
                <Text style={styles.dmText}>DM</Text>
              </Pressable>
            ) : null}
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f141c' },
  row: { flexDirection: 'row', gap: 8, padding: 16, paddingBottom: 0 },
  input: {
    flex: 1,
    backgroundColor: '#1e293b',
    color: '#fff',
    borderRadius: 12,
    padding: 12,
  },
  add: {
    backgroundColor: '#38bdf8',
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  addText: { color: '#0f172a', fontWeight: '700' },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  name: { color: '#f8fafc', fontWeight: '600' },
  meta: { color: '#94a3b8', marginTop: 2 },
  accept: {
    backgroundColor: '#22c55e',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  acceptText: { color: '#052e16', fontWeight: '700' },
  dm: {
    backgroundColor: '#334155',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
  },
  dmText: { color: '#e2e8f0', fontWeight: '600' },
});
