import React, {memo, useMemo} from 'react';
import {Fonts, getUser, styled, useMe} from '@true/core';
import {ChatMessagePosition} from '@/global';
import moment from 'moment';
import { getMessages, IMessage } from "@/store/messages";
import {getChannels} from '@/store/channels';
import {View} from 'react-native';
import {UIText} from '@true/ui';

const TimeWrapper = styled.View<{pos?: ChatMessagePosition}>`
  flex-direction: row;
  //justify-content: flex-end;
  margin-top: ${p => (p?.pos && p?.pos === ChatMessagePosition.LEFT ? 4 : 0)}px;
  margin-bottom: ${p =>
    p?.pos && p?.pos === ChatMessagePosition.LEFT ? 4 : 0}px;
`;

const StyledName = styled(UIText.CaptionMedium500)`
  margin-right: 5px;
  color: ${p => p.theme.neutral2};
`;

const SUsername = styled(UIText.CaptionMedium400)`
  margin-right: 5px;
  color: ${p => p.theme.neutral2};
`;

const Time = memo(function Time({
  message,
  isSameDay,
  isSameTopic,
  isSameUser,
  shouldSeparateTime,
  pos,
}: {
  message?: IMessage;
  isSameDay: boolean;
  isSameUser: boolean;
  shouldSeparateTime: boolean;
  isSameTopic: boolean;
  pos?: ChatMessagePosition;
}) {

  const me = useMe();

  const user = getUser(message?.user?.id || '');
  const channel = getChannels(message?.channel_id || '');

  const time = useMemo(() => {
    // @ts-ignore
    return moment(message?.since * 1000).format('HH:mm');
  }, [message?.since]);

  const shouldShow = useMemo(() => {
    if (!channel?.id) return false;

    return !isSameDay || !isSameUser || shouldSeparateTime || !isSameTopic;
  }, [channel?.id, isSameDay, shouldSeparateTime, isSameUser, isSameTopic]);

  // const name = useMemo(() => {
  //     return (channel?.subtype !== 'peer' &&
  //         message?.position === ChatMessagePosition.LEFT)
  //         ? user
  //             ? user.name
  //             : (message?.user?.user_export?.name || message?.user?.username || "")
  //         : '';
  // }, [channel?.subtype, message?.position, user?.name, message?.user]);
  // config sau nay

  const name = useMemo(() => {
    return (
      message?.user?.user_export?.name ||
      (user ? user?.first_name : message?.user?.username || '')
    );
  }, [user?.name, message?.user?.user_export]);

  // const topicName = useMemo(() => {
  //     return topic?.name
  //         ? topic.name?.length > 30
  //             ? `${topic?.name}`.slice(0, 30) + '...'
  //             : topic.name
  //         : '';
  // }, [topic]);

  /* return gap when separate time */
  if (shouldSeparateTime && isSameUser && isSameTopic && isSameDay) {
    return <View style={{height: 12}} />;
  }

  if (
    !shouldShow ||
    (me?.id == message?.user?.id && pos === ChatMessagePosition.RIGHT)
  )
    return null;

  return (
    <TimeWrapper pos={message?.position}>
      <StyledName numberOfLines={1}>{name}</StyledName>
      {message?.user.username ? (
        <SUsername numberOfLines={1}>@{message?.user.username}</SUsername>
      ) : null}
    </TimeWrapper>
  );
});

export default Time;
