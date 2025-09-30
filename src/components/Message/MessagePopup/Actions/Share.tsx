import React, {memo} from 'react';
import Action from '../Action';
import {IMessage, MessageTypeEnum} from '@/store/messages/types';
import {Icon} from '@/components/Globals';
import {IC_SHARE} from '@/assets';
import {
  requestFile,
  useMessageFirstAttachment,
  useMessageType,
} from '@/store/messages/functions';
import {File, translate, useAsyncFn} from '@true/core';

const Share = memo(({message}: {message: IMessage}) => {
  const messageType = useMessageType(message);
  const firstAttachment: any = useMessageFirstAttachment(message);

  const [{loading}, share] = useAsyncFn(async () => {
    if (!firstAttachment) return;

    try {
      let newUrl = firstAttachment?.tfile?.src || firstAttachment?.url;
      if (firstAttachment?.id) {
        newUrl = await requestFile({file_id: firstAttachment?.id});
      }

      await File.share({url: newUrl || '', cacheDownload: !!firstAttachment?.tfile?.src});
    } catch (e) {}
  }, [firstAttachment]);

  if (
    !(
      messageType === MessageTypeEnum.LINK ||
      messageType === MessageTypeEnum.FILE
    )
  ) {
    return null;
  }

  return (
    <Action
      icon={<Icon source={IC_SHARE} />}
      text={translate('Share')}
      onPress={share}
      disabled={loading}
      loading={loading}
    />
  );
});

export default Share;
