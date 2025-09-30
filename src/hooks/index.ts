import {useFocusEffect} from '@react-navigation/native';
import {StatusBar} from 'react-native';

export const useStatusBarColor = (mode: 'dark' | 'light') => {
  useFocusEffect(() => {
    let stack = StatusBar.pushStackEntry({
      showHideTransition: 'fade',
      networkActivityIndicatorVisible: true,
      animated: true,
      hidden: false,
      barStyle: (mode + '-content') as any,
    });
    return () => {
      StatusBar.popStackEntry(stack);
    };
  });
};

export * from './useAsyncFn';
