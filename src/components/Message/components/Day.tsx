import React, {memo, useMemo} from 'react';
import {styled} from '@true/core';
import moment, {Moment} from 'moment';
import {Fonts, styledValue} from '@true/core';
import { getMessages, IMessage } from "@/store/messages";

const StyledWrapper = styled.View`
  padding: 12px 0;
  position: relative;
`;

const StyledText = styled.Text`
  color: ${p => p.theme.neutral2};
  font-size: 12px;
  text-align: center;
  line-height: 16px;
  align-self: center;
  background-color: ${p => p.theme.backgroundColor};
  padding: 0 16px;
`;

const ViewAbsolute = styled.View`
  position: absolute;
  top: 0;
  left: 20px;
  right: 20px;
  bottom: 0;
  z-index: -1;
  align-items: center;
  justify-content: center;
`;

const Divider = styled.View`
  width: 100%;
  height: 1px;
  background-color: ${p => p.theme.neutral6};
`;

const Day = memo(function Day({
  previousMessage,
  messageTime,
}: {
  previousMessage?: IMessage;
  messageTime: Moment;
}) {
  // const previousMessage = getMessages(prevMessageId);

  const isSameDay = useMemo(() => {
    // @ts-ignore
    const previousMessageTime = moment(previousMessage?.since * 1000) || {};

    return Math.abs(messageTime.diff(previousMessageTime, 'minute', true)) < 30;
  }, [previousMessage?.since]);

  const date = useMemo(() => {
    if (messageTime.isSame(moment(), 'date')) {
      return messageTime.format('HH:mm');
    }

    if (Math.abs(messageTime.diff(moment(), 'day', true)) < 7) {
      return messageTime.format('dddd HH:mm');
    }

    return messageTime.format('lll').toUpperCase();
  }, [messageTime]);

  if (isSameDay || !previousMessage) return null;

  return (
    <StyledWrapper>
      <StyledText>{date}</StyledText>
      <ViewAbsolute>
        <Divider />
      </ViewAbsolute>
    </StyledWrapper>
  );
});

export default Day;
