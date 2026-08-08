import { Link, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { api, setSession, type AuthUser } from '../../src/api';
import { useAuth } from '../../src/auth-context';

export default function LoginScreen() {
  const [username, setUsername] = useState('alice');
  const [password, setPassword] = useState('password123');
  const [busy, setBusy] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();

  async function onLogin() {
    try {
      setBusy(true);
      const res = await api<{ accessToken: string; user: AuthUser }>(
        '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({ username, password }),
        },
      );
      await setSession(res.accessToken, res.user);
      setUser(res.user);
      router.replace('/(app)');
    } catch (e) {
      Alert.alert('Login failed', e instanceof Error ? e.message : 'Error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.brand}>Social Gaming Messenger</Text>
      <Text style={styles.sub}>Play → lobby → friends → game</Text>
      <TextInput
        style={styles.input}
        autoCapitalize="none"
        placeholder="Username"
        placeholderTextColor="#64748b"
        value={username}
        onChangeText={setUsername}
      />
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="Password"
        placeholderTextColor="#64748b"
        value={password}
        onChangeText={setPassword}
      />
      <Pressable style={styles.btn} onPress={onLogin} disabled={busy}>
        <Text style={styles.btnText}>{busy ? '…' : 'Log in'}</Text>
      </Pressable>
      <Link href="/(auth)/register" style={styles.link}>
        Create account
      </Link>
      <Text style={styles.hint}>Demo: alice / bob · password123</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f141c',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },
  brand: { color: '#f8fafc', fontSize: 28, fontWeight: '700' },
  sub: { color: '#94a3b8', marginBottom: 12 },
  input: {
    backgroundColor: '#1e293b',
    color: '#fff',
    borderRadius: 12,
    padding: 14,
  },
  btn: {
    backgroundColor: '#38bdf8',
    borderRadius: 12,
    padding: 14,
    alignItems: 'center',
  },
  btnText: { color: '#0f172a', fontWeight: '700' },
  link: { color: '#7dd3fc', marginTop: 8, textAlign: 'center' },
  hint: { color: '#64748b', textAlign: 'center', marginTop: 16 },
});
