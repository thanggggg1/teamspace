import React, {memo, useCallback} from 'react';
import Action from '../Action';
import {IconGrey2} from '@/components/Globals';
import {IC_COMMENT} from '@/assets';
import {InteractionManager} from 'react-native';
import {IMessage} from '@/store/messages/types';
import {goBack, translate} from '@true/core';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {navigateToCommentScreen} from '@/utils/navigation';

export const CommentMessage = memo(({message}: {message: IMessage}) => {
  const reply = useCallback(() => {
    dimsissBottomSheet();
    InteractionManager.runAfterInteractions(() => {
      navigateToCommentScreen({
        title: message.plaintext,
        canReply: false,
        messageId: message.id,
      });
    });
  }, [message]);

  return (
    <Action
      icon={<IconGrey2 source={IC_COMMENT} />}
      text={translate('Comment')}
      onPress={reply}
    />
  );
});
