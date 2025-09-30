import React, {memo, useCallback, useEffect, useMemo} from 'react';
import {getMe, styled} from '@true/core';
import {UserAvatar} from '@true/ui';
import {syncChannels, useChannels} from '@/store/channels';
import { MSEmit, useMSSocketHandler, useSocketState } from "@/components/Socket";
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {reanimatedSpring} from '@/utils';
import {Platform} from 'react-native';

const Wrapper = styled(Animated.View)`
  width: 50%;
  justify-self: flex-end;
  justify-content: flex-end;
  flex-direction: row;
  height: 20px;
  margin-bottom: 5px;
  align-items: center;
  margin-left: 50%;
`;

const PlusText = styled.Text`
  margin-left: 5px;
  color: ${props => props.theme.neutral3};
  font-size: 12px;
`;

const SeenAvatar = memo(function SeenAvatar({userId}: {userId: string}) {
  return <UserAvatar userKey={userId} size={16} style={{marginLeft: 4}} />;
});

export const SeenComponent = memo(function SeenComponent({
  channelId,
  isPreview,
}: {
  channelId: string;
  isPreview?: boolean;
}) {
  const channel = useChannels(channelId || '');

  const seens = useMemo(() => {
    return channel?.seens?.filter(id => (id as any) != getMe()?.id) || [];
  }, [channel?.seens]);

  const {state: socketState} = useSocketState();

  const openSeen = useCallback(() => {
    // openUsersScreen({
    //   userIds: seens,
    //   title: translate('Users seen'),
    // });
  }, [seens]);

  useMSSocketHandler(
    {
      onChannelUserActive: e => {
        if (channelId.toString() == e.channel_id.toString()) {
          syncChannels(prev => {
            const prevChannel = prev[e.channel_id];
            const prevSeen = prev[e.channel_id].seens || [];

            const newSeens = [...new Set([...prevSeen, e.user_id])];

            return [{...prevChannel, seens: newSeens}];
          });
        }
      },
    },
    [channelId],
  );

  if (!isPreview) {
    useEffect(() => {
      if (socketState !== "AUTHENTICATED") return
      MSEmit.channelSeens(
        {
          channel_id: (channelId || 0) as any,
        },
        e => {
          if (channelId == e.channel_id) {
            syncChannels(prev => [
              {
                ...prev[e.channel_id],
                seens: e.seens,
                unread_count: 0,
              },
            ]);
          }
        },
      );
    }, [channelId, socketState]);
  }

  const aStyle = useAnimatedStyle(
    () => ({
      height: seens.length ? reanimatedSpring(20) : reanimatedSpring(0),
      opacity: seens.length ? reanimatedSpring(1) : reanimatedSpring(0),
    }),
    [seens.length],
  );

  return (
    <Wrapper style={aStyle}>
      {seens.slice(0, 5).map(userId => {
        return <SeenAvatar key={userId} userId={userId as any} />;
      })}
      {seens.length > 4 && <PlusText>+{seens.length - 4}</PlusText>}
    </Wrapper>
  );
});
