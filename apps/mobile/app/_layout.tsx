import 'react-native-gesture-handler';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { AuthContext } from '../src/auth-context';
import { clearSession, getStoredUser, type AuthUser } from '../src/api';

export default function RootLayout() {
  const [user, setUserState] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const segments = useSegments();
  const router = useRouter();

  useEffect(() => {
    getStoredUser()
      .then((u) => setUserState(u))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (loading) return;
    const inAuth = segments[0] === '(auth)';
    if (!user && !inAuth) router.replace('/(auth)/login');
    if (user && inAuth) router.replace('/(app)');
  }, [user, segments, loading, router]);

  const value = useMemo(
    () => ({
      user,
      loading,
      setUser: (u: AuthUser | null) => {
        setUserState(u);
        if (!u) void clearSession();
      },
    }),
    [user, loading],
  );

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: '#0f141c', justifyContent: 'center' }}>
        <ActivityIndicator color="#7dd3fc" />
      </View>
    );
  }

  return (
    <AuthContext.Provider value={value}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: '#0f141c' } }} />
    </AuthContext.Provider>
  );
}
