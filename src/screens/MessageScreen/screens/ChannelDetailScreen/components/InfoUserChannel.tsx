import {memo, useMemo} from 'react';
import {ChannelDetailItem} from './ChannelDetailItem';
import {Linking} from 'react-native';
import {IC_CALL_OUTLINE} from '@/assets';
import {IC_BIRTHDAY_CAKE, IC_EMAIL, styled, useMe, useUser} from '@true/core';
import {EChannelType} from '@/store/channels/types';
import {useChannels} from '@/store/channels';

export const InfoUserChannel = memo(
  ({channelId}: {channelId: string | number}) => {
    const me = useMe();
    const channel = useChannels(channelId as string);

    const firstUserId = useMemo(() => {
      const users = (channel?.followers || []).filter(
        id => id.toString() != me?.id.toString(),
      );

      return users[0] || '';
    }, [channel?.followers, me?.id]);

    const firstUser = useUser(firstUserId);

    return (
      <>
        <Divider />
        {firstUser?.phone ? (
          <ChannelDetailItem
            onPress={() => {
              Linking.openURL('tel:' + firstUser.phone);
            }}
            source={IC_CALL_OUTLINE}
            title={firstUser?.phone || ''}
            divider={false}
            allowCopy={true}
            hideIconRight={true}
          />
        ) : null}
        {firstUser?.email ? (
          <ChannelDetailItem
            source={IC_EMAIL}
            title={firstUser?.email || ''}
            onPress={() => {
              Linking.openURL('mailto:' + firstUser.email);
            }}
            hideIconRight
            divider={!!firstUser?.phone && true}
            allowCopy
          />
        ) : null}

        {firstUser?.dob?.day ? (
          <ChannelDetailItem
            source={IC_BIRTHDAY_CAKE}
            title={
              `${firstUser?.dob?.day}/${firstUser?.dob?.month || 0}/${
                firstUser?.dob?.year || 0
              }` || ''
            }
            hideIconRight
            divider={true}
            allowCopy
          />
        ) : null}
      </>
    );
  },
);

const Divider = styled.View`
  width: 100%;
  border-top-width: 8px;
  border-top-color: ${p => p.theme.neutral5};
`;
