import React, {memo} from 'react';
import {SActionButton} from '@/screens/MessageScreen/screens/CommentScreen/HeaderMessage';
import {IC_FILLED_PIN, IC_OUTLINED_PIN} from '@true/asset';
import {usePin} from '@/components/Message/MessagePopup/Actions/Pin';
import {useMessages} from '@/store/messages';
import {styled} from '@true/core';

export const SPinButton = memo(({messageId}: {messageId: string}) => {
  const {restrictedPin, isAdmin, pin, loading} = usePin(messageId, true);

  const message = useMessages(messageId);

  if (restrictedPin && !isAdmin) {
    return null;
  }

  return (
    <SSActionButton
      source={message?.pin?.id ? IC_FILLED_PIN : IC_OUTLINED_PIN}
      title={message?.pin?.id ? 'Unpin' : 'Pin'}
      onPress={pin}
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
