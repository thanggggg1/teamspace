import React, {useCallback, useMemo} from 'react';
import {memoForwardRef, useTheme} from '@true/core';
import {ScreenWrapper} from '@true/ui';
import {HEADER_HEIGHT, TOP_HEIGHT} from '@/components/AnimatedHeader';
import {HomeHeader} from '@/screens/HomeScreen/HomeHeader';
import {useSharedValue} from 'react-native-reanimated';
import {requestChannels} from '@/store/channels/functions';
import {requestConfig} from '@/store/config/funtions';
import {View} from 'react-native';
import {
  TabBar,
  TabHeader,
  TabPager,
  TabRoot,
  TabView,
} from 'react-native-collapsable-tabview';
import {TabChannelList} from '@/screens/HomeScreen/component/TabChannelList';
import {renderTabItem, STabBarDivider} from '@/components/TabItem';
import {MMKV} from 'react-native-mmkv';
// import {getTimeSinceStartup} from 'react-native-startup-time';

const TabHeaderHeightMMKV = new MMKV({
  id: 'TAB_HEADER_HEIGHT',
});

export const HomeScreen = memoForwardRef(function HomeScreen() {
  // console.log('accessToken', Core.accessToken);
  // console.log('clientKey', Core.clientKey);
  // console.log('user_id', getMe()?.id);

  // useEffect(() => {
  //   getTimeSinceStartup().then(time => {
  //     console.log(`HomeScreen startup: ${time} ms`);
  //   });
  // }, []);

  const animatedOffset = useSharedValue(0);
  const theme = useTheme();

  const initHeader = useMemo(
    () => TabHeaderHeightMMKV.getNumber('headerHeight'),
    [],
  );
  const onHeaderHeight = useCallback(
    (height: number) => {
      if (initHeader) return;
      TabHeaderHeightMMKV.set('headerHeight', height);
    },
    [initHeader],
  );

  return (
    <ScreenWrapper>
      <HomeHeader animatedOffset={animatedOffset} />
      <TabRoot
        velocity={0.1}
        initialHeight={{
          header: initHeader,
        }}>
        <TabHeader
          onHeaderHeight={onHeaderHeight}
          HeaderComponent={
            <View style={{height: HEADER_HEIGHT - TOP_HEIGHT}} />
          }
          onCollapse={offset => {
            'worklet';
            animatedOffset.value = offset;
          }}
          style={{
            backgroundColor: theme.neutral8,
          }}>
          <TabBar
            initialTabs={['Groups & Channels', 'Starred']}
            display={'sameTabsWidth'}
            renderItem={renderTabItem}
          />
          <STabBarDivider />
        </TabHeader>
        <TabPager scrollEnabled={false}>
          <TabView label={'Groups & Channels'}>
            <TabChannelList requestFn={requestChannels} />
          </TabView>
          <TabView label={'Starred'}>
            <TabChannelList tab={'starred'} requestFn={requestConfig} />
          </TabView>
        </TabPager>
      </TabRoot>
    </ScreenWrapper>
  );
});
