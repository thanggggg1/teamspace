import {useEffect} from 'react';
import NetInfo from '@react-native-community/netinfo';
import {AppState} from 'react-native';
import {connectSocket} from '@/components/Socket';
import {getMe} from '@true/core';

export const useNetworkChange = (requestFn: () => any) => {
  useEffect(() => {
    let _prevConnected = true;
    const a = NetInfo.addEventListener(state => {
      if (!!state.isConnected !== _prevConnected) {
        if (state.isConnected) {
          const me = getMe();
          if (me) {
            connectSocket(me);
          }
          requestFn();
        }

        _prevConnected = !!state.isConnected;
      }
    });

    return () => {
      a();
    };
  }, []);

  useEffect(() => {
    const appState = AppState.addEventListener('change', state => {
      if (state === 'active') {
        requestFn();
      }
    });

    return () => {
      appState.remove();
    };
  }, []);
};
