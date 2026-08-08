import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  Alert,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { io, Socket } from 'socket.io-client';
import { api, getToken } from '../../src/api';
import { API_URL } from '../../src/config';
import { useAuth } from '../../src/auth-context';

type Lobby = {
  id: string;
  name: string;
  hostId: string;
  privacy: string;
  selectedGameId?: string | null;
  status: string;
  members: { role: string; user: { id: string; displayName: string } }[];
  joinRequests: { id: string; user: { displayName: string; username: string } }[];
  games: { id: string; name: string; minPlayers: number }[];
};

type ChatMsg = {
  id: string;
  body: string;
  sender: { displayName: string; id: string };
};

export default function LobbyScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const router = useRouter();
  const [lobby, setLobby] = useState<Lobby | null>(null);
  const [messages, setMessages] = useState<ChatMsg[]>([]);
  const [text, setText] = useState('');
  const [inviteUser, setInviteUser] = useState('');
  const [socket, setSocket] = useState<Socket | null>(null);

  const load = useCallback(async () => {
    if (!id) return;
    const [l, history] = await Promise.all([
      api<Lobby>(`/lobbies/${id}`),
      api<ChatMsg[]>(`/chat/lobby/${id}`),
    ]);
    setLobby(l);
    setMessages(history);
  }, [id]);

  useEffect(() => {
    void load().catch((e) =>
      Alert.alert('Error', e instanceof Error ? e.message : 'Failed'),
    );
  }, [load]);

  useEffect(() => {
    let s: Socket | undefined;
    (async () => {
      const token = await getToken();
      if (!token || !id) return;
      s = io(API_URL, { auth: { token } });
      s.emit('lobby.subscribe', { lobbyId: id });
      s.on('lobby.updated', (payload: Lobby) => setLobby(payload));
      s.on('chat.message', (msg: ChatMsg) =>
        setMessages((prev) => [...prev, msg]),
      );
      s.on('game.started', (payload: { sessionId: string; gameId: string }) => {
        router.push({
          pathname: '/(app)/game',
          params: {
            lobbyId: id,
            sessionId: payload.sessionId,
            gameId: payload.gameId,
          },
        });
      });
      setSocket(s);
    })();
    return () => {
      s?.disconnect();
    };
  }, [id, router]);

  if (!lobby) {
    return (
      <View style={styles.container}>
        <Text style={styles.meta}>Loading lobby…</Text>
      </View>
    );
  }

  const isHost = lobby.hostId === user?.id;

  async function invite() {
    try {
      await api(`/lobbies/${id}/invite`, {
        method: 'POST',
        body: JSON.stringify({ username: inviteUser }),
      });
      setInviteUser('');
      Alert.alert('Invited', 'Invite sent (works even if offline)');
      await load();
    } catch (e) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Failed');
    }
  }

  async function selectGame(gameId: string) {
    await api(`/lobbies/${id}/select-game`, {
      method: 'POST',
      body: JSON.stringify({ gameId }),
    });
  }

  async function start() {
    try {
      await api(`/lobbies/${id}/start`, { method: 'POST' });
    } catch (e) {
      Alert.alert('Cannot start', e instanceof Error ? e.message : 'Failed');
    }
  }

  async function sendChat() {
    if (!text.trim()) return;
    await api('/chat', {
      method: 'POST',
      body: JSON.stringify({ lobbyId: id, body: text.trim() }),
    });
    setText('');
  }

  async function leave() {
    await api(`/lobbies/${id}/leave`, { method: 'POST' });
    router.replace('/(app)');
  }

  async function acceptJoin(requestId: string) {
    await api(`/lobbies/join-requests/${requestId}/accept`, { method: 'POST' });
    await load();
  }

  async function togglePrivacy() {
    const privacy = lobby.privacy === 'private' ? 'open_friends' : 'private';
    await api(`/lobbies/${id}/privacy`, {
      method: 'POST',
      body: JSON.stringify({ privacy }),
    });
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{lobby.name}</Text>
      <Text style={styles.meta}>
        {lobby.privacy} · host {isHost ? '(you)' : ''} · voice: UI stub (LiveKit next)
      </Text>

      <Text style={styles.section}>Games</Text>
      <View style={styles.gamesRow}>
        {lobby.games.map((g) => (
          <Pressable
            key={g.id}
            style={[
              styles.gameChip,
              lobby.selectedGameId === g.id && styles.gameChipOn,
            ]}
            onPress={() => isHost && selectGame(g.id)}
          >
            <Text style={styles.gameChipText}>{g.name}</Text>
          </Pressable>
        ))}
      </View>

      {isHost ? (
        <Pressable style={styles.start} onPress={start}>
          <Text style={styles.startText}>Start game</Text>
        </Pressable>
      ) : null}

      <Text style={styles.section}>Participants</Text>
      {lobby.members.map((m) => (
        <Text key={m.user.id} style={styles.member}>
          {m.role === 'host' ? '👑 ' : '• '}
          {m.user.displayName}
        </Text>
      ))}

      {isHost && lobby.joinRequests?.length ? (
        <>
          <Text style={styles.section}>Join requests</Text>
          {lobby.joinRequests.map((r) => (
            <Pressable
              key={r.id}
              style={styles.card}
              onPress={() => acceptJoin(r.id)}
            >
              <Text style={styles.member}>
                {r.user.displayName} · tap to accept
              </Text>
            </Pressable>
          ))}
        </>
      ) : null}

      {isHost ? (
        <View style={styles.inviteRow}>
          <TextInput
            style={styles.input}
            autoCapitalize="none"
            placeholder="Invite username"
            placeholderTextColor="#64748b"
            value={inviteUser}
            onChangeText={setInviteUser}
          />
          <Pressable style={styles.smallBtn} onPress={invite}>
            <Text style={styles.smallBtnText}>Invite</Text>
          </Pressable>
        </View>
      ) : null}

      {isHost ? (
        <Pressable onPress={togglePrivacy}>
          <Text style={styles.link}>Toggle privacy (now {lobby.privacy})</Text>
        </Pressable>
      ) : null}

      <Text style={styles.section}>Room chat</Text>
      <FlatList
        style={{ flex: 1 }}
        data={messages}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <Text style={styles.chatLine}>
            <Text style={{ fontWeight: '700' }}>{item.sender.displayName}: </Text>
            {item.body}
          </Text>
        )}
      />
      <View style={styles.inviteRow}>
        <TextInput
          style={styles.input}
          placeholder="Message"
          placeholderTextColor="#64748b"
          value={text}
          onChangeText={setText}
        />
        <Pressable style={styles.smallBtn} onPress={sendChat}>
          <Text style={styles.smallBtnText}>Send</Text>
        </Pressable>
      </View>

      <Pressable style={styles.leave} onPress={leave}>
        <Text style={styles.leaveText}>Leave lobby</Text>
      </Pressable>
      {/* keep socket referenced to avoid unused lint in some setups */}
      {socket ? null : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f141c', padding: 16 },
  title: { color: '#f8fafc', fontSize: 22, fontWeight: '700' },
  meta: { color: '#94a3b8', marginBottom: 8 },
  section: { color: '#7dd3fc', marginTop: 12, marginBottom: 6, fontWeight: '600' },
  gameRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  gameChip: {
    backgroundColor: '#1e293b',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
  },
  gameChipOn: { backgroundColor: '#0369a1' },
  gameChipText: { color: '#e2e8f0', fontWeight: '600' },
  start: {
    backgroundColor: '#22c55e',
    borderRadius: 12,
    padding: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  startText: { color: '#052e16', fontWeight: '800' },
  member: { color: '#e2e8f0', marginBottom: 4 },
  card: { backgroundColor: '#1e293b', borderRadius: 10, padding: 10, marginBottom: 6 },
  inviteRow: { flexDirection: 'row', gap: 8, marginTop: 8 },
  input: {
    flex: 1,
    backgroundColor: '#1e293b',
    color: '#fff',
    borderRadius: 12,
    padding: 12,
  },
  smallBtn: {
    backgroundColor: '#38bdf8',
    borderRadius: 12,
    paddingHorizontal: 14,
    justifyContent: 'center',
  },
  smallBtnText: { color: '#0f172a', fontWeight: '700' },
  link: { color: '#94a3b8', marginTop: 8 },
  chatLine: { color: '#cbd5e1', marginBottom: 6 },
  leave: { marginTop: 8, alignItems: 'center', padding: 10 },
  leaveText: { color: '#f87171' },
});
