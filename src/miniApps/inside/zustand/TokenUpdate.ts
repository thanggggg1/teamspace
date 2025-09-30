import AsyncStorage from '@react-native-async-storage/async-storage';
import create from 'zustand';
import {persist} from 'zustand/middleware';

const TokenUpdate = create(
  persist(() => ({value: ''}), {
    name: 'TokenUpdate',
    getStorage: () => AsyncStorage,
  }),
);

export const useTokenUpdate = () => {
  return TokenUpdate(state => state.value || '');
};

export const setTokenUpdate = (val: string) => {
  TokenUpdate.setState({value: val});
};
