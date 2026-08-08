import { useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { api } from '../../src/api';
import { useAuth } from '../../src/auth-context';

type Msg = {
  id: string;
  body: string;
  sender: { id: string; displayName: string };
};

export default function DmScreen() {
  const { peerId, peerName } = useLocalSearchParams<{
    peerId?: string;
    peerName?: string;
  }>();
  const { user } = useAuth();
  const [messages, setMessages] = useState<Msg[]>([]);
  const [text, setText] = useState('');
  const [target, setTarget] = useState(peerId ?? '');

  const load = useCallback(async () => {
    if (!target) return;
    const rows = await api<Msg[]>(`/chat/dm?peerId=${target}`);
    setMessages(rows);
  }, [target]);

  useFocusEffect(
    useCallback(() => {
      void load();
    }, [load]),
  );

  async function send() {
    if (!target || !text.trim()) return;
    await api('/chat', {
      method: 'POST',
      body: JSON.stringify({ dmPeerId: target, body: text.trim() }),
    });
    setText('');
    await load();
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>DM {peerName ? `· ${peerName}` : ''}</Text>
      {!peerId ? (
        <TextInput
          style={styles.input}
          placeholder="Peer user id"
          placeholderTextColor="#64748b"
          value={target}
          onChangeText={setTarget}
        />
      ) : null}
      <FlatList
        style={{ flex: 1 }}
        data={messages}
        keyExtractor={(m) => m.id}
        contentContainerStyle={{ padding: 16 }}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.sender.id === user?.id ? styles.mine : styles.theirs,
            ]}
          >
            <Text style={styles.bubbleText}>{item.body}</Text>
          </View>
        )}
      />
      <View style={styles.row}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          placeholder="Message"
          placeholderTextColor="#64748b"
          value={text}
          onChangeText={setText}
        />
        <Pressable style={styles.send} onPress={send}>
          <Text style={styles.sendText}>Send</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f141c' },
  title: {
    color: '#f8fafc',
    fontWeight: '700',
    fontSize: 18,
    padding: 16,
    paddingBottom: 8,
  },
  row: { flexDirection: 'row', gap: 8, padding: 16 },
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
  },
  send: {
    backgroundColor: '#38bdf8',
    borderRadius: 12,
    paddingHorizontal: 16,
    justifyContent: 'center',
  },
  sendText: { color: '#0f172a', fontWeight: '700' },
  bubble: {
    borderRadius: 14,
    padding: 10,
    marginBottom: 8,
    maxWidth: '80%',
  },
  mine: { backgroundColor: '#0369a1', alignSelf: 'flex-end' },
  theirs: { backgroundColor: '#1e293b', alignSelf: 'flex-start' },
  bubbleText: { color: '#f8fafc' },
});
