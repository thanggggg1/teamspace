import React, {memo, useCallback} from 'react';
import Action from '../Action';
import {IMessage, MessageLoadStatus} from '@/store/messages/types';
import {IconGrey2} from '@/components/Globals';
import {goBack, translate} from '@true/core';
import {IC_CHANGE} from '@/assets';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';

const Retry = memo(({message}: {message: IMessage}) => {
  const reply = useCallback(() => {
    dimsissBottomSheet();
  }, [message]);

  if (message?.loadStatus !== MessageLoadStatus.FAILED) {
    return null;
  }

  return (
    <Action
      icon={<IconGrey2 source={IC_CHANGE} />}
      text={translate('Retry')}
      onPress={reply}
    />
  );
});

export default Retry;
