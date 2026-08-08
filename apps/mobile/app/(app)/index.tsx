import { useRouter } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../../src/api';
import { useAuth } from '../../src/auth-context';

type FriendLobby = {
  id: string;
  name: string;
  host: { displayName: string; username: string };
  memberCount: number;
  selectedGameId?: string | null;
  status: string;
};

type Invite = {
  id: string;
  lobbyId: string;
  lobbyName: string;
  fromUser: { displayName: string };
};

export default function HomeScreen() {
  const { user, setUser } = useAuth();
  const router = useRouter();
  const [openLobbies, setOpenLobbies] = useState<FriendLobby[]>([]);
  const [invites, setInvites] = useState<Invite[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async () => {
    try {
      const [lobbies, inv] = await Promise.all([
        api<FriendLobby[]>('/lobbies/friends-open'),
        api<Invite[]>('/lobbies/invites'),
      ]);
      setOpenLobbies(lobbies);
      setInvites(inv);
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Failed to load');
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  async function play() {
    try {
      const lobby = await api<{ id: string }>('/lobbies', {
        method: 'POST',
        body: JSON.stringify({ privacy: 'open_friends' }),
      });
      router.push({ pathname: '/(app)/lobby', params: { id: lobby.id } });
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Cannot create lobby');
    }
  }

  async function acceptInvite(inviteId: string) {
    const lobby = await api<{ id: string }>(`/lobbies/invites/${inviteId}/accept`, {
      method: 'POST',
    });
    router.push({ pathname: '/(app)/lobby', params: { id: lobby.id } });
  }

  async function requestJoin(lobbyId: string) {
    await api(`/lobbies/${lobbyId}/join-request`, { method: 'POST' });
    Alert.alert('Sent', 'Join request sent to host');
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={{ padding: 16, gap: 12 }}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={async () => {
            setRefreshing(true);
            await load();
            setRefreshing(false);
          }}
          tintColor="#7dd3fc"
        />
      }
    >
      <Text style={styles.hello}>Hey, {user?.displayName}</Text>
      <Pressable style={styles.play} onPress={play}>
        <Text style={styles.playText}>▶  Play</Text>
        <Text style={styles.playSub}>Open a lobby · invite friends · pick a game</Text>
      </Pressable>

      <Text style={styles.section}>Invites</Text>
      {invites.length === 0 ? (
        <Text style={styles.empty}>No pending invites</Text>
      ) : (
        invites.map((i) => (
          <Pressable
            key={i.id}
            style={styles.card}
            onPress={() => acceptInvite(i.id)}
          >
            <Text style={styles.cardTitle}>
              {i.fromUser.displayName} invited you
            </Text>
            <Text style={styles.cardSub}>{i.lobbyName} · tap to join</Text>
          </Pressable>
        ))
      )}

      <Text style={styles.section}>Friends' open lobbies</Text>
      {openLobbies.length === 0 ? (
        <Text style={styles.empty}>Nobody is hanging out yet</Text>
      ) : (
        openLobbies.map((l) => (
          <Pressable
            key={l.id}
            style={styles.card}
            onPress={() => requestJoin(l.id)}
          >
            <Text style={styles.cardTitle}>{l.host.displayName}'s lobby</Text>
            <Text style={styles.cardSub}>
              {l.memberCount} in lobby · {l.selectedGameId || 'no game yet'} · request join
            </Text>
          </Pressable>
        ))
      )}

      <Pressable
        style={styles.logout}
        onPress={() => {
          setUser(null);
          router.replace('/(auth)/login');
        }}
      >
        <Text style={styles.logoutText}>Log out</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f141c' },
  hello: { color: '#f8fafc', fontSize: 22, fontWeight: '700' },
  play: {
    backgroundColor: '#38bdf8',
    borderRadius: 18,
    padding: 20,
    marginTop: 8,
  },
  playText: { color: '#0f172a', fontSize: 24, fontWeight: '800' },
  playSub: { color: '#0f172a', opacity: 0.75, marginTop: 4 },
  section: {
    color: '#94a3b8',
    marginTop: 16,
    marginBottom: 4,
    fontWeight: '600',
  },
  empty: { color: '#64748b' },
  card: {
    backgroundColor: '#1e293b',
    borderRadius: 14,
    padding: 14,
  },
  cardTitle: { color: '#f8fafc', fontWeight: '600' },
  cardSub: { color: '#94a3b8', marginTop: 4 },
  logout: { marginTop: 24, alignItems: 'center', padding: 12 },
  logoutText: { color: '#f87171' },
});
