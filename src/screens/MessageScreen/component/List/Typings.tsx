import React, {memo, useMemo, useState} from 'react';
import {getUser, styled, useMe, User, useTheme} from '@true/core';
import {useActiveTopicId} from '@/zustand/channels';
import {TypingAnimation} from 'react-native-typing-animation';
import {useMSSocketHandler} from '@/components/Socket';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {reanimatedSpring} from '@/utils';
import {useAppProvider} from '@/contexts/AppContext';

const Container = styled(Animated.View)`
  width: 100%;
  flex-direction: row;
  align-items: center;
`;

const StyledAvatarImage = styled.Image<{isFirst?: boolean}>`
  width: 28px;
  height: 28px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
  border-radius: 15px;
  margin-left: ${p => (p.isFirst ? 0 : -8)}px;
`;

const SAvaView = styled.View`
  min-width: 28px;
  flex-direction: row;
  height: 28px;
  margin-right: 8px;
`;

export const Typings = memo(function Typings({channelId}: {channelId: string}) {
  const activeTopicId = useActiveTopicId();
  // const typings = useChannelTypings(channelId);
  const [typings, setTypings] = useState<number[]>([]);
  const isTyping = useSharedValue(false);
  const {scrollOffset} = useAppProvider();

  const me = useMe();

  useMSSocketHandler(
    {
      onTypings: e => {
        if (channelId == e.channel_id) {
          const users = e.users
            ?.filter(item => item.id?.toString() != me?.id?.toString())
            .map(item => item.id);

          isTyping.value = !!users.length;
          setTypings(users);
        }
      },
    },
    [channelId],
  );

  const users = useMemo(
    () => typings.map(id => getUser(id as any)).filter(Boolean),
    [typings, channelId],
  );

  const animatedStyle = useAnimatedStyle(
    () =>
      scrollOffset.value < 100
        ? {
            height: !!typings.length
              ? reanimatedSpring(32)
              : reanimatedSpring(0),
            opacity: !!typings.length
              ? reanimatedSpring(1)
              : reanimatedSpring(0),
          }
        : {
            height: 0,
            opacity: 0,
          },
    [typings, channelId],
  );

  const theme = useTheme();

  // if (!typings.length) return null;

  return (
    <Container style={animatedStyle}>
      <SAvaView>
        {(users || []).map((user, index) => {
          return (
            <StyledAvatarImage
              isFirst={index === 0}
              key={user?.id}
              source={{uri: User(user as any).getGavatar()}}
            />
          );
        })}
      </SAvaView>

      <STypingWrap>
        <STypingAnimation
          dotColor={theme.neutral2}
          dotMargin={5}
          dotSpeed={0.1}
          dotRadius={2}
        />
      </STypingWrap>
    </Container>
  );
});

const STypingAnimation = styled(TypingAnimation)`
  height: 17px;
  width: 30px;
`;

const STypingWrap = styled.View`
  background-color: ${p => p.theme.neutral8};
  width: 50px;
  height: 32px;
  justify-content: center;
  align-items: center;
  border-radius: 12px;
`;
