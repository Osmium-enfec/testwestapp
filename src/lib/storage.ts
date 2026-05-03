import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
export const secureStorage = { getToken: () => SecureStore.getItemAsync('auth_token'), setToken: (token: string) => SecureStore.setItemAsync('auth_token', token), clearToken: () => SecureStore.deleteItemAsync('auth_token') };
export const localStorage = { getItem: (key: string) => AsyncStorage.getItem(key), setItem: (key: string, value: string) => AsyncStorage.setItem(key, value) };
