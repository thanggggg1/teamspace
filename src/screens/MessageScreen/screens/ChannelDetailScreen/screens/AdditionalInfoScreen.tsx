import React, {JSX, memo} from 'react';
import {DynamicHeader, ScreenWrapper, UIText, UserAvatar} from '@true/ui';
import {getUser, styled, useNavigationParams} from '@true/core';
import {useChannels} from '@/store/channels';
import moment from 'moment';

export interface AdditionalInfoScreenProps {
  channelId: string;
}
export const AdditionalInfoScreen = memo(() => {
  const {channelId} = useNavigationParams<AdditionalInfoScreenProps>();

  const channel = useChannels(channelId);

  // const username = useMe

  return (
    <ScreenWrapper>
      <DynamicHeader title={'Additional information'} />
      <Item
        title={'Created by'}
        value={
          <SItemValueView>
            <SUserAvatar size={24} userKey={channel?.user_id || ''} />
            <SItemValue>{getUser(channel?.user_id || '')?.name}</SItemValue>
          </SItemValueView>
        }
      />
      <Item
        title={'Created at'}
        value={moment(channel?.since, 'X').format('HH:mm - DD/MM/YYYY')}
      />
      <Item title={'Type'} value={channel?.metatype || ''} />
      <Item
        title={'Sent messages'}
        value={(channel?.stats?.messages || 0) + ' messages'}
      />
      <Item
        title={'Sent files'}
        value={(channel?.stats?.files || 0) + ' files'}
      />
    </ScreenWrapper>
  );
});

interface ItemProps {
  title: string;
  value: JSX.Element | string;
}

const Item = memo(({title, value}: ItemProps) => {
  return (
    <>
      <SItemContainer>
        <SItemTitle>{title}:</SItemTitle>
        {typeof value === 'string' ? <SItemValue>{value}</SItemValue> : value}
      </SItemContainer>
      <SDivider />
    </>
  );
});

const SItemContainer = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 16px;
`;

const SItemTitle = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral2};
  flex: 1;
`;

const SItemValueView = styled.View`
  flex-direction: row;
  align-items: center;
`;
const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral6};
`;

const SItemValue = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
`;

const SUserAvatar = styled(UserAvatar)`
  margin-right: 8px;
`;
