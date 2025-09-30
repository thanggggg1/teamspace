import AsyncStorage from '@react-native-async-storage/async-storage';
import {InteractionManager} from 'react-native';

type AsyncStoreType<T> = [
  () => Promise<T>,
  (value: T, wait?: number) => Promise<void>,
];

export const createAsyncStore = <T>(
  initValue: T,
  name: string,
  wait?: number,
): AsyncStoreType<T> => {
  let _wait = wait;
  let _value: T | null = null;
  let _timeout: {current: any} = {current: null};

  const getStore = async () => {
    if (_value !== null) return _value;

    const jsonStr = await AsyncStorage.getItem(name);
    if (jsonStr) {
      _value = JSON.parse(jsonStr);
      return _value as T;
    }

    return initValue;
  };

  const setStore = (value: T, wait?: number): Promise<void> => {
    return new Promise<void>((res, rej) => {
      _value = value;

      if (wait || _wait) {
        interactManager(
          () => {
            AsyncStorage.setItem(name, JSON.stringify(value)).then(res);
          },
          wait || _wait,
          _timeout,
        );
      } else {
        AsyncStorage.setItem(name, JSON.stringify(value)).then(res);
      }
    });
  };

  return [getStore, setStore];
};

const interactManager = (
  fn: () => void,
  wait: number = 0,
  timeout?: {current: any},
) => {
  return InteractionManager.runAfterInteractions(() => {
    if (timeout !== undefined) {
      if (timeout.current !== null) {
        clearTimeout(timeout.current);
      }

      timeout.current = setTimeout(() => {
        fn();
      }, wait);
    } else {
      setTimeout(() => {
        fn();
      }, wait);
    }
  });
};
