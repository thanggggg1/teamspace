import React, {memo, useMemo} from 'react';
import {Moment} from 'moment';
import {styled, useUser} from '@true/core';
import { getMessages, IMessage } from "@/store/messages";

const StyledWrapper = styled.View`
  width: 100%;
  align-items: center;
  justify-content: center;
  padding: 7.5px 15px;
`;

const StyledTime = styled.Text`
  color: ${props => props.theme.neutral3};
  font-size: 11px;
  line-height: 18px;
`;

const StyledText = styled.Text`
  color: ${props => props.theme.neutral1};
  font-size: 11px;
  line-height: 18px;
  text-align: center;
  padding: 0 32px;
`;

export const SystemMessage = ({
  message,
  messageTime,
}: {
  message?: IMessage;
  messageTime: Moment;
}) => {
  const user = useUser(message?.user_id);
  const time = useMemo(
    () => messageTime.format('HH:mm DD/MM/YYYY'),
    [messageTime],
  );

  return (
    <StyledWrapper>
      <StyledTime>{time}</StyledTime>
      <StyledText>
        {(user ? user.name : message?.user.username) + ' ' + message?.plaintext}
      </StyledText>
    </StyledWrapper>
  );
};
