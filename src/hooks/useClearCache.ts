import {useEffect} from 'react';
import DeviceInfo from 'react-native-device-info';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {clearAppCache} from 'react-native-clear-cache';

export const useClearCache = () => {
  useEffect(() => {
    (async () => {
      try {
        const version = DeviceInfo.getVersion();
        const buildNumber = DeviceInfo.getBuildNumber();
        const currentVersion = version + '/' + buildNumber;
        const savedVersion = await AsyncStorage.getItem('app_version');

        if (currentVersion !== savedVersion) {
          clearAppCache().then(() => {
            console.log('clear cache (MMKV, realm)');
            AsyncStorage.setItem('app_version', currentVersion);
          });
        }
      } catch (e) {
        console.log('clear cache error:', e);
      }
    })();
  }, []);
};
