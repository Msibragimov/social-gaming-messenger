import { useLocalSearchParams, useRouter } from 'expo-router';
import { useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { WebView } from 'react-native-webview';
import { API_URL } from '../../src/config';
import { useAuth } from '../../src/auth-context';
import { getToken } from '../../src/api';
import { useEffect, useState } from 'react';

export default function GameScreen() {
  const { gameId, sessionId, lobbyId } = useLocalSearchParams<{
    gameId: string;
    sessionId: string;
    lobbyId: string;
  }>();
  const { user } = useAuth();
  const router = useRouter();
  const [token, setToken] = useState('');

  useEffect(() => {
    void getToken().then((t) => setToken(t ?? ''));
  }, []);

  const uri = useMemo(() => {
    const q = new URLSearchParams({
      userId: user?.id ?? '',
      sessionId: sessionId ?? '',
      apiBase: API_URL,
      token,
    });
    return `${API_URL}/games/${gameId}/index.html?${q.toString()}`;
  }, [gameId, sessionId, token, user?.id]);

  return (
    <View style={styles.container}>
      <View style={styles.bar}>
        <Text style={styles.title}>{gameId}</Text>
        <Pressable
          onPress={() =>
            router.replace({ pathname: '/(app)/lobby', params: { id: lobbyId } })
          }
        >
          <Text style={styles.back}>Back to lobby</Text>
        </Pressable>
      </View>
      <WebView
        source={{ uri }}
        style={{ flex: 1, backgroundColor: '#0f141c' }}
        onMessage={(event) => {
          try {
            const data = JSON.parse(event.nativeEvent.data);
            if (data.type === 'game.ended') {
              router.replace({
                pathname: '/(app)/lobby',
                params: { id: lobbyId },
              });
            }
          } catch {
            /* ignore */
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0f141c' },
  bar: {
    paddingTop: 54,
    paddingHorizontal: 16,
    paddingBottom: 10,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { color: '#f8fafc', fontWeight: '700', fontSize: 16 },
  back: { color: '#7dd3fc' },
});
