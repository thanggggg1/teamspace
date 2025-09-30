import * as React from 'react';
import {useEffect} from 'react';
import {MyApp} from '@true/ui';
import {Routes} from '@/Routes';
import {
  addLangResources,
  AppInfo,
  ignoreErrors,
  ignoreWarnings,
  openRealm,
} from '@true/core';
import {
  onNotification,
  setupNotification,
  unregisterNotification,
} from '@/components/Socket';
import CodePush from 'react-native-code-push';
import {requestConfig} from '@/store/config/funtions';
import FastImage from 'react-native-fast-image';
import {PostImageProvider} from '@inside/components/PostThumbnail/postImageProvider';
import {Platform} from 'react-native';
import {useClearCache} from '@/hooks/useClearCache';
import {requestAllChannels} from '@inside/store/channels/function';
import {AppProvider} from '@/contexts/AppContext';
// import {getTimeSinceStartup} from 'react-native-startup-time';

ignoreErrors(['Warning:']);
ignoreWarnings(['']);

/* -- Super App -- */
addLangResources({
  en: {
    ...require('@/assets/languages/en.json'),
    ...require('@inside/assets/languages/en.json'),
  },
  vi: {
    ...require('@/assets/languages/vi.json'),
    ...require('@inside/assets/languages/vi.json'),
  },
}).then();

/* -- setup app info -- */
AppInfo.logo = require('@/assets/icons/ic_logo.png');
AppInfo.preloadImage = require('@/assets/preload/ic_splash.png');
AppInfo.title = 'Teamspace';
AppInfo.subTitle = 'Boost productivity by powerful messaging';
AppInfo.primaryColor = '#139139';
AppInfo.buttonTextColor = '#ffffff';
AppInfo.preSyncData = async () => {
  await setupNotification();
  await requestConfig();
  await requestAllChannels();
};
AppInfo.onLogout = async () => {
  await unregisterNotification();
};
AppInfo.onManualLogin = async () => {
  await unregisterNotification();
};

openRealm([
  {name: 'channel', mainKeys: ['id']},
  {name: 'starred_channel', mainKeys: ['id']},
  {name: 'message', mainKeys: ['id']},
  {name: 'channel_by_userid', isObject: true},
]);

/* -- setup firebase notification -- */
// setupNotification().then();
onNotification();

/* Clear cache FastImage */
FastImage.clearDiskCache()
  .then(res => {
    console.log('FastImage clearDiskCache');
  })
  .catch(e => {
    console.log('clearDiskCache Error', e);
  });
FastImage.clearMemoryCache()
  .then(res => {
    console.log('FastImage clearMemoryCache');
  })
  .catch(e => {
    console.log('clearMemoryCache Error', e);
  });

/* -- setup deep linking -- */
const linking = {
  prefixes: ['base-m://', 'base-inside://'],
  config: {
    screens: {
      RootMain: {
        screens: {
          BottomSheet: {
            screens: {
              Drawer: {
                screens: {
                  Main: {
                    screens: {
                      MessageScreen: 'channel/:channelId/:messageId?',
                      InviteMembersScreen: 'channel/:channelId/invited',
                      CommentScreen: 'channel/:channelId/comment/:messageId',
                      MainInsideRouter: {
                        screens: {
                          DetailPostScreen: 'update/:id',
                          DetailEventScreen: 'events/show/:id',
                        },
                      },
                    },
                  },
                },
              },
            },
          },
          // LoginScreen: 'channel/:channelId',
        },
      },
    },
  },
};

const CODE_PUSH_OPTIONS = {
  checkFrequency: CodePush.CheckFrequency.ON_APP_START,
};

const App = () => {
  useEffect(() => {
    CodePush.sync({installMode: CodePush.InstallMode.IMMEDIATE}).then();
  }, []);

  if (Platform.OS === 'android') {
    useClearCache();
  }

  return (
    <AppProvider>
      <PostImageProvider>
        <MyApp
          linking={linking}
          skipPreload={true}
          component={Routes}
          editColor={'#0FA03A'}
          lightColor={'#DEFCE7'}
          darkColor={'#095D22'}
        />
      </PostImageProvider>
    </AppProvider>
  );
};

export default CodePush(CODE_PUSH_OPTIONS)(App);
