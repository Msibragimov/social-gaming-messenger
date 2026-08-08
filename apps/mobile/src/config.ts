import Constants from 'expo-constants';
import { Platform } from 'react-native';

const debuggerHost =
  Constants.expoConfig?.hostUri?.split(':')[0] ??
  Constants.experienceUrl?.split('://')[1]?.split(':')[0];

const host =
  Platform.OS === 'android'
    ? debuggerHost || '10.0.2.2'
    : debuggerHost || 'localhost';

export const API_URL = `http://${host}:3001`;
