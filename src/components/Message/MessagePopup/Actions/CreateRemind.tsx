import React, {memo, useCallback} from 'react';
import Action from '../Action';
import {IconGrey2} from '@/components/Globals';
import {IC_TAB_REMINDER_OUTLINE} from '@/assets';
import {InteractionManager} from 'react-native';
import {goBack, translate} from '@true/core';
import {IMessage} from '@/store/messages/types';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';

export const CreateRemind = memo(({message}: {message: IMessage}) => {
  const onOpenRemind = useCallback(() => {
    dimsissBottomSheet();
    InteractionManager.runAfterInteractions(() => {
      // openCreateReminderScreen({name: message?.displayContent || ""});
    });
  }, [message]);

  return (
    <Action
      icon={<IconGrey2 source={IC_TAB_REMINDER_OUTLINE} />}
      text={translate('Create remind')}
      onPress={onOpenRemind}
      disabled={false}
    />
  );
});
