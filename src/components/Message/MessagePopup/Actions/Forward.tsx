import React, {memo, useCallback} from 'react';
import Action from '../Action';
import {IconGrey2} from '@/components/Globals';
import {IC_FORWARD} from '@/assets';
import {IMessage} from '@/store/messages/types';
import {goBack, translate} from '@true/core';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {openMessageForwardScreen} from '@/utils/navigation';

const Forward = memo(({message}: {message: IMessage}) => {
  const onShow = useCallback(() => {
    dimsissBottomSheet();
    setTimeout(() => {
      openMessageForwardScreen({
        message: message,
      });
    }, 500);
  }, [message]);

  if (!['sticker', 'file', 'text'].includes(message?.messengerType))
    return null;

  return (
    <>
      <Action
        icon={<IconGrey2 source={IC_FORWARD} />}
        text={translate('Forward')}
        onPress={onShow}
      />
    </>
  );
});

export default Forward;
