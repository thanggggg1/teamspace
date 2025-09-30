import {ScreenWrapper, ScrollableTabView} from '@true/ui';
import React, {memo, useEffect} from 'react';
import {HeaderDetailChannel} from '@inside/screens/DetailChannelScreen/HeaderDetailChannel';
import {CoverDetailChannel} from '@inside/screens/DetailChannelScreen/CoverDetailChannel';
import {EmptyView} from '@inside/components/EmptyView';
import {AnnouncementChannel} from '@inside/screens/DetailChannelScreen/AnnouncementChannel';
import {
  getUserByQuery,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
} from '@true/core';
import {useInsideChannels} from '@inside/store/channels';
import {EventChannel} from '@inside/screens/DetailChannelScreen/EventChannel';
import {HomeChannel} from '@inside/screens/DetailChannelScreen/HomeChannel';
import {View} from 'react-native';
import {requestChannelPath} from '@inside/store/channels/function';
import {IMAGE_EMPTY_SEARCH} from '@true/asset';
import {MemberChannel} from '@inside/screens/DetailChannelScreen/MemberChannel';

export interface DetailChannelScreenParams {
  id: number;
  path: string;
}

export const DetailChannelScreen = memo(function () {
  const {id, path} = useNavigationParams<DetailChannelScreenParams>();
  const channel = useInsideChannels(id);
  const companymembers = getUserByQuery('allIds');

  const [{loading: firstLoading, error: firstError}, loadFirst] = useAsyncFn(
    () => requestChannelPath({path: path}),
    [id],
  );
  const [{loading: refreshing, error: refreshError}, refresh] = useAsyncFn(
    () => requestChannelPath({path: path}),
    [id],
  );

  useEffect(() => {
    loadFirst().then();
  }, []);

  useAutoToastError(firstError);

  return (
    <ScreenWrapper isGrey={true}>
      <HeaderDetailChannel isCompany={channel?.metatype === 'company'} />
      <ScrollableTabView.Provider
        tabs={[
          {
            title: 'Home',
            content: p => (
              <HomeChannel
                mounted={p.mounted}
                index={p.index}
                path={channel?.path}
              />
            ),
          },
          {
            title: 'Announcements',
            content: p => (
              <AnnouncementChannel index={p.index} path={channel?.path || ''} />
            ),
          },
          {
            title: 'Events',
            content: p => (
              <EventChannel index={p.index} path={channel?.path || ''} />
            ),
          },
          {
            title: 'Members',
            content: p => <MemberChannel index={p.index} data={channel} />,
          },
        ]}>
        <ScrollableTabView.CollapsableTabBar>
          <CoverDetailChannel
            title={channel?.name}
            // @ts-ignore
            list_members={
              channel?.metatype === 'company'
                ? companymembers
                : channel?.followers
            }
            image_uri={channel?.image}
            type={channel?.metatype}
            channelPath={channel?.path}
            followers={channel?.followers}
          />
        </ScrollableTabView.CollapsableTabBar>
        <View style={{flex: 1, marginTop: 8}}>
          <ScrollableTabView.Content />
        </View>
      </ScrollableTabView.Provider>
    </ScreenWrapper>
  );
});
export default DetailChannelScreen;
