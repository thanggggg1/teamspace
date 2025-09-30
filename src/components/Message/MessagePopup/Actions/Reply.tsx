import React, {memo, useCallback} from 'react';
import Action from '../Action';
import {IMessage, MessageTypeEnum} from '@/store/messages/types';
import {InteractionManager} from 'react-native';
import {IconGrey2} from '@/components/Globals';
import {IC_REPLY} from '@/assets';
import {useMessageType} from '@/store/messages/functions';
import {goBack, translate} from '@true/core';
import {useReplyStore} from '@/screens/MessageScreen/component/Input/replyStore';
import {TextInputRef} from '../../../../screens/MessageScreen/component/Input';

const Reply = memo(({message}: {message: IMessage}) => {
  const messageType = useMessageType(message);

  const reply = useCallback(() => {
    goBack();
    InteractionManager.runAfterInteractions(() => {
      // navigation().setParams({replyingMessage: message})
      TextInputRef.current?.focus();
      useReplyStore.setState({replyId: message.id});
    });
  }, [message]);

  if (messageType === MessageTypeEnum.REMOVED_MESSAGE || Number(message.id) < 0)
    return null;

  return (
    <Action
      icon={<IconGrey2 source={IC_REPLY} />}
      text={translate('Reply')}
      onPress={reply}
    />
  );
});

export default Reply;
