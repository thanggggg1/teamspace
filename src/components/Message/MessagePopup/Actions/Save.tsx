import React, {memo, useEffect} from 'react';
import Action from '../Action';
import SimpleToast from 'react-native-simple-toast';
import {ActivityIndicator} from 'react-native';
import {IconGrey2} from '@/components/Globals';
import {IC_BOOKMARK, IC_BOOKMARK_FILL} from '@/assets';
import {IMessage} from '@/store/messages/types';
import {goBack, translate, useAsyncFn, Colors} from '@true/core';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {bookmarkMessage} from '@/store/messages/functions';
import {useMessages} from '@/store/messages';

const Save = memo(({message}: {message: IMessage}) => {
  const [{loading, error}, save] = useAsyncFn(async () => {
    await bookmarkMessage({
      channelId: message.channel_id,
      messageId: message.id,
    });
    dimsissBottomSheet();
  }, [message]);

  const _message = useMessages(message.id);

  useEffect(() => {
    if (error) SimpleToast.show(error.message);
  }, [error]);

  return (
    <Action
      icon={
        loading ? (
          <ActivityIndicator size={24} />
        ) : (
          <IconGrey2
            color={_message?.bookmarked ? Colors.yellow1 : undefined}
            source={_message?.bookmarked ? IC_BOOKMARK_FILL : IC_BOOKMARK}
          />
        )
      }
      text={translate(_message?.bookmarked ? 'Unbookmark' : 'Bookmark')}
      onPress={save}
    />
  );
});

export default Save;
