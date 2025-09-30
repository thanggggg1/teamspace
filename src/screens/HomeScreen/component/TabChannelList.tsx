import React, {memo} from 'react';
import {
  TabFlashList,
  TabRefreshControl,
  useTabView,
} from 'react-native-collapsable-tabview';
import {useChannelsByQuery} from '@/store/channels';
import {ChannelItem} from '@/screens/HomeScreen/ChannelItem';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {styled, useAsyncFn, useAutoToastError, useMounted} from '@true/core';
import {EmptyChannelView} from '@/screens/HomeScreen/component/EmptyChannelView';
import ProgressBar from '@/components/ProgressBar';
import {useSocketState} from '@/components/Socket';
import {Platform} from 'react-native';

const renderItem = ({item}: {item: string | number}) => {
  return <ChannelItem id={item as string} />;
};

interface Props {
  requestFn: () => Promise<any>;
  tab?: string;
}

export const TabChannelList = memo(function TabChannelList({
  requestFn,
  tab,
}: Props) {
  const {animatedHeaderHeight} = useTabView();

  const channels = useChannelsByQuery(tab || 'all');

  const {loadingChannel} = useSocketState();

  const [{loading: refreshing, error: refreshError}, refresh] =
    useAsyncFn(requestFn);

  useAutoToastError(refreshError);

  const loadingStyle = useAnimatedStyle(
    () => ({
      top: animatedHeaderHeight.value,
    }),
    [],
  );

  const visibleList = useMounted(1, Platform.OS !== 'android');

  return (
    <>
      {channels?.length === 0 && loadingChannel ? (
        <ViewLoading style={loadingStyle}>
          <ProgressBar
            indeterminate
            backgroundColor="#007AFF"
            trackColor={'transparent'}
          />
        </ViewLoading>
      ) : null}
      {visibleList ? (
        <TabFlashList
          renderItem={renderItem}
          data={channels}
          ListEmptyComponent={<EmptyChannelView />}
          estimatedItemSize={60}
          refreshControl={
            <TabRefreshControl refreshing={refreshing} onRefresh={refresh} />
          }
        />
      ) : null}
    </>
  );
});

const ViewLoading = styled(Animated.View)`
  position: absolute;
  left: 0;
  right: 0;
  z-index: 99999;
`;
