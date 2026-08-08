import { createContext, useContext } from 'react';
import type { AuthUser } from './api';

type AuthContextValue = {
  user: AuthUser | null;
  setUser: (user: AuthUser | null) => void;
  loading: boolean;
};

export const AuthContext = createContext<AuthContextValue>({
  user: null,
  setUser: () => undefined,
  loading: true,
});

export function useAuth() {
  return useContext(AuthContext);
}
