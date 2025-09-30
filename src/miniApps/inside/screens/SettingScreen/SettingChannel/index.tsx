import React, {memo, useCallback} from 'react';
import {styled} from '@true/core';
import {CustomHeader} from '@inside/components/CustomHeader';
import {ScreenWrapper, ScrollableTabView} from '@true/ui';
import {getInsideChannelsByQuery, useInsideChannelsByQuery} from '@inside/store/channels';
import {requestAllChannels} from '@inside/store/channels/function';
import {SettingChannelThumbnail} from '@inside/screens/SettingScreen/SettingChannel/SettingChannelThumbnail';
import {navigateToCreateChannelScreen} from '@inside/utils';
import { ETypeChannel } from "@inside/store/channels/type";

export const SettingChannel = memo(function SettingChannel() {
  const renderItem = useCallback(
    (item: any, index?: number, isLast?: boolean) => {
      return <SettingChannelThumbnail id={item} />;
    },
    [],
  );
  return (
    <ScreenWrapper isGrey={true}>
      <CustomHeader
        title={'Channels'}
        isSearch={true}
        onCreate={navigateToCreateChannelScreen}
        isBack
      />
      <SContainer>
        <ScrollableTabView.Provider
          params={{}}
          renderItem={renderItem}
          getItemByQuery={getInsideChannelsByQuery}
          useItemByQuery={useInsideChannelsByQuery}
          tabs={[
            {
              title: 'Team/Department',
              content: p => (
                <ScrollableTabView.List
                  {...p}
                  itemHeight={210}
                  requestFn={requestAllChannels}
                  tab={'team'}
                />
              ),
            },
            {
              title: 'Company wide',
              content: p => (
                <ScrollableTabView.List
                  {...p}
                  itemHeight={210}
                  requestFn={requestAllChannels}
                  tab={ETypeChannel.COMPANY}
                />
              ),
            },
          ]}>
          <ScrollableTabView.TabBar />
          <ScrollableTabView.Content />
        </ScrollableTabView.Provider>
      </SContainer>
    </ScreenWrapper>
  );
});
const SContainer = styled.View`
  flex: 1;
  background-color: white;
`;
