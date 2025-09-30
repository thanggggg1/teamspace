import React, {memo, useMemo} from 'react';
import {ChatMessagePosition} from '@/global';
import {styledValue, translate, useMe} from '@true/core';
import {IC_REPLY} from '@/assets';
import {styled} from '@true/core';
import { IMessage } from "@/store/messages";

const Wrapper = styled.View<{align: ChatMessagePosition}>`
  flex-direction: row;
  justify-content: ${props =>
    props.align === 'left' ? 'flex-start' : 'flex-end'};
  align-items: center;
  padding: 8px 0;
`;

const ReplyIcon = styled.Image`
  tint-color: ${props => props.theme.neutral3};
  width: 16px;
  height: 16px;
  margin-right: 4px;
`;

const Text = styled.Text`
  font-size: 11px;
  color: ${styledValue.neutral3};
  max-width: 70%;
`;
interface Props {
  position: ChatMessagePosition;
  message?: IMessage;
}
const ReplyToText = memo(function ReplyToText({position, message}: Props) {
  const me = useMe();

  const to = useMemo(() => {
    if (message?.user.id == message?.reply_to?.user_id) {
      return translate('your_self');
    }

    if (message?.reply_to?.id == me?.id) {
      return translate('you');
    }

    return message?.reply_to?.name;
  }, [me, message]);

  if (!me || !message?.reply_to || !message?.reply_to?.name) return null;

  return (
    <Wrapper align={position}>
      <ReplyIcon source={IC_REPLY} />
      <Text numberOfLines={1}>{translate('replied_to') + ' ' + to} </Text>
    </Wrapper>
  );
});

export default ReplyToText;
