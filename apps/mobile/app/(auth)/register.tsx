import { useRouter } from 'expo-router';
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

export default function RegisterScreen() {
  const [username, setUsername] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [password, setPassword] = useState('');
  const [birthYear, setBirthYear] = useState('2005');
  const [busy, setBusy] = useState(false);
  const { setUser } = useAuth();
  const router = useRouter();

  async function onRegister() {
    try {
      setBusy(true);
      const res = await api<{ accessToken: string; user: AuthUser }>(
        '/auth/register',
        {
          method: 'POST',
          body: JSON.stringify({
            username,
            displayName,
            password,
            birthYear: Number(birthYear),
          }),
        },
      );
      await setSession(res.accessToken, res.user);
      setUser(res.user);
      router.replace('/(app)');
    } catch (e) {
      Alert.alert('Register failed', e instanceof Error ? e.message : 'Error');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create account</Text>
      <Text style={styles.sub}>12+ only</Text>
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
        placeholder="Display name"
        placeholderTextColor="#64748b"
        value={displayName}
        onChangeText={setDisplayName}
      />
      <TextInput
        style={styles.input}
        secureTextEntry
        placeholder="Password"
        placeholderTextColor="#64748b"
        value={password}
        onChangeText={setPassword}
      />
      <TextInput
        style={styles.input}
        keyboardType="number-pad"
        placeholder="Birth year"
        placeholderTextColor="#64748b"
        value={birthYear}
        onChangeText={setBirthYear}
      />
      <Pressable style={styles.btn} onPress={onRegister} disabled={busy}>
        <Text style={styles.btnText}>{busy ? '…' : 'Sign up'}</Text>
      </Pressable>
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
  title: { color: '#f8fafc', fontSize: 24, fontWeight: '700' },
  sub: { color: '#94a3b8', marginBottom: 8 },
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
});
