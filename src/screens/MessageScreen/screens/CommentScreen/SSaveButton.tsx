import React, {memo} from 'react';
import {styled, useAsyncFn, useAutoToastError} from '@true/core';
import {bookmarkMessage} from '@/store/messages/functions';
import {useMessages} from '@/store/messages';
import {IC_FILLED_BOOKMARK, IC_OUTLINED_BOOKMARK} from '@true/asset';
import {SActionButton} from '@/screens/MessageScreen/screens/CommentScreen/HeaderMessage';

export const SSaveButton = memo(function SSaveButton({
  messageId,
}: {
  messageId: string;
}) {
  const message = useMessages(messageId);

  const [{loading, error}, save] = useAsyncFn(async () => {
    if (!message) return;
    await bookmarkMessage({
      channelId: message?.channel_id,
      messageId: message?.id,
    });
  }, [message]);

  useAutoToastError(error);

  return (
    <SSActionButton
      source={message?.bookmarked ? IC_FILLED_BOOKMARK : IC_OUTLINED_BOOKMARK}
      title={message?.bookmarked ? 'Unsave' : 'Save'}
      onPress={save}
      loading={loading}
    />
  );
});

const SSActionButton = styled(SActionButton).attrs(p => ({
  textStyle: {
    color: p.theme.neutral2,
    fontSize: 14,
  },
}))`
  width: 23.33%;
`;
