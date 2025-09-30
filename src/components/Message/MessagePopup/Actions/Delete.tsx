import React, {memo, useEffect} from 'react';
import Action from '../Action';
import SimpleToast from 'react-native-simple-toast';
import {IMessage, MessageTypeEnum} from '@/store/messages/types';
import {ActivityIndicator, Alert} from 'react-native';
import {Icon} from '@/components/Globals';
import {IC_TRASH} from '@/assets';
import {useTheme} from 'styled-components/native';
import {
  goBack,
  styled,
  styledValue,
  translate,
  useAsyncFn,
  useMe,
} from '@true/core';
import {removeMessage, useMessageType} from '@/store/messages/functions';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';

const Delete = memo(({message}: {message: IMessage}) => {
  const me = useMe();
  const messageType = useMessageType(message);
  const theme = useTheme();
  const [{loading, error}, remove] = useAsyncFn(async () => {
    await new Promise(resolve => {
      Alert.alert(
        translate('Confirmation'),
        translate('Are you sure to delete?'),
        [
          {
            text: translate('Delete'),
            onPress: () => {
              dimsissBottomSheet();
              removeMessage({message}).then(() => {
                resolve(true);
              });
            },
            style: 'cancel',
          },
          {
            text: translate('Cancel'),
            style: 'default',
            onPress: () => {
              resolve(false);
            },
          },
        ],
        {
          cancelable: true,
        },
      );
    });
  }, [message]);

  useEffect(() => {
    if (error) SimpleToast.show(error.message);
  }, [error]);

  if (me?.id != message.user.id) return null;

  if (messageType === MessageTypeEnum.REMOVED_MESSAGE) return null;

  return (
    // <>
    //   {/*<Divider />*/}
    <Action
      icon={
        loading ? (
          <ActivityIndicator size={24} />
        ) : (
          <Icon source={IC_TRASH} color={'red'} />
        )
      }
      textStyle={{
        color: 'red',
      }}
      text={translate('Remove')}
      onPress={remove}
    />
    // </>
  );
});

export default Delete;
const Divider = styled.View<{height?: number; color?: string}>`
  width: 100%;
  border-top-width: ${p => p.height || 1}px;
  border-top-color: ${p =>
    p.color ||
    (p?.height && p.height > 1 ? styledValue.neutral3 : styledValue.neutral5)};
  margin-top: 6px;
`;
