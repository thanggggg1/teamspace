import React, {memo, useCallback} from 'react';
import Action from '../Action';
import SimpleToast from 'react-native-simple-toast';
import {IMessage, MessageTypeEnum} from '@/store/messages/types';
import {Clipboard, ToastAndroid} from 'react-native';
import {IconGrey2} from '@/components/Globals';
import {IC_COPY} from '@/assets';
import {
  useMessageFirstAttachment,
  useMessageType,
} from '@/store/messages/functions';
import {goBack, translate} from '@true/core';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {RawAttachmentFile, RawAttachmentLink} from '@/global';

const Copy = memo(({message}: {message: IMessage}) => {
  const messageType = useMessageType(message);

  const firstAttachment = useMessageFirstAttachment(message) as any;

  const copy = useCallback(() => {
    if (
      message?.displayContent &&
      (messageType === MessageTypeEnum.TEXT ||
        messageType === MessageTypeEnum.LINK)
    ) {
      Clipboard.setString(message?.displayContent || '');
      SimpleToast.show(translate('copied'), ToastAndroid.SHORT);
      goBack();
      return;
    }

    if (firstAttachment) {
      Clipboard.setString(
        firstAttachment?.tfile?.src || firstAttachment?.url || '',
      );
      SimpleToast.show(translate('copied'), ToastAndroid.SHORT);
      dimsissBottomSheet();
      return;
    }
  }, [message, firstAttachment]);

  if (
    messageType === MessageTypeEnum.CODE ||
    messageType === MessageTypeEnum.FORMATTED ||
    messageType === MessageTypeEnum.STICKER ||
    messageType === MessageTypeEnum.SINGLE_EMOTICON ||
    messageType === MessageTypeEnum.REQUEST ||
    messageType === MessageTypeEnum.TASK ||
    messageType === MessageTypeEnum.LIKE ||
    firstAttachment?.metatype === 'location' ||
    firstAttachment?.metatype === 'poll'
  )
    return null;

  return (
    <Action
      icon={<IconGrey2 source={IC_COPY} />}
      text={translate('Copy')}
      onPress={copy}
    />
  );
});

export default Copy;
