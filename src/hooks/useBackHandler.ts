import {BackHandler, Platform} from 'react-native';
import {canGoBack, goBack, interactManager} from '@true/core';
import {useFocusEffect} from '@react-navigation/native';
import {navigateToMainScreen, replaceToMainScreen} from '@/utils/navigation';

export const useBackHandler = () => {
  useFocusEffect(() => {
    // Exit app handler
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (Platform.OS == 'android') {
          if (canGoBack()) {
            return goBack();
          }

          navigateToMainScreen();
          interactManager(() => {
            replaceToMainScreen();
          });
        }
      },
    );

    return () => {
      backHandler.remove();
    };
  });
};
