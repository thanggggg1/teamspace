import React, {memo, useEffect, useMemo} from 'react';
import Action from '../Action';
import SimpleToast from 'react-native-simple-toast';
import {ActivityIndicator} from 'react-native';
import {IconGrey2} from '@/components/Globals';
import {IC_PIN_MESSAGE} from '@/assets';
import {IMessage} from '@/store/messages/types';
import {useChannels} from '@/store/channels';
import {goBack, translate, useAsyncFn, useMe} from '@true/core';
import {toBoolean} from '@true/ui';
import {UserRole} from '@/utils/enum/userEnum';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import {pinMessage} from '@/store/messages/functions';
import {useMessages} from '@/store/messages';

export const usePin = (
  _message: IMessage | string | number | undefined,
  noBack?: boolean,
) => {
  const message =
    typeof _message === 'string' || typeof _message === 'number'
      ? useMessages(_message as any)
      : _message;

  const channel = useChannels(message?.channel_id || '');
  const me = useMe();

  const restrictedPin = useMemo(() => {
    return toBoolean(channel?.config.restricted_pin);
  }, [channel]);

  const isAdmin = useMemo(() => {
    if (!me || !channel) {
      return false;
    }
    return (
      channel?.admins?.includes(`${me.id}`) ||
      me?.role === UserRole.OWNER ||
      channel?.user_id.toString() === `${me.id.toString()}`
    );
  }, [me]);

  const [{loading, error}, pin] = useAsyncFn(async () => {
    await pinMessage({
      channelId: message?.channel_id || '',
      messageId: message?.id || '',
    });
    // fetchMessage({messageId: message.id})
    if (!noBack) goBack();
  }, [message, noBack]);

  useEffect(() => {
    if (error) {
      if (`${error.message}` === `1002`) {
        SimpleToast.show(
          translate('__', {
            vi: 'Chỉ admin mới được ghim',
            en: 'Only admin can pin',
          }),
        );
        return;
      }
      SimpleToast.show(error.message);
    }
  }, [error]);

  return useMemo(
    () => ({
      restrictedPin,
      isAdmin,
      loading,
      pin,
      message
    }),
    [restrictedPin, isAdmin, loading, pin, message],
  );
};

const Pin = memo(({message}: {message: IMessage}) => {
  const {restrictedPin, isAdmin, pin, loading} = usePin(message);

  if (restrictedPin && !isAdmin) {
    return null;
  }
  return (
    <Action
      icon={
        loading ? (
          <ActivityIndicator size={24} />
        ) : (
          <IconGrey2 source={IC_PIN_MESSAGE} />
        )
      }
      text={translate(message?.pin?.id ? 'Unpin' : 'Pin')}
      onPress={pin}
    />
  );
});

export default Pin;
