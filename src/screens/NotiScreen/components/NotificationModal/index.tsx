import React, {memo, useCallback} from 'react';
import Modal, {ModalProps} from 'react-native-modal';
import {INotification} from '@/store/notifications/types';
import NotificationModalContent from './NotificationModalContent';
import {memoForwardRef} from '@true/core';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {MyBottomSheet, useAnimatedSnapPoints} from '@true/ui';

export interface NotificationModalProps {
  notification: INotification;
}
const NotificationModal = memoForwardRef<
  NotificationModalProps,
  BottomSheetModal
>(function NotificationModal({notification}, ref) {
  const onCloseRequest = useCallback(() => {
    ref.current?.dismiss();
  }, []);

  const {animatedSnapPoints, onViewLayout, onListLayout} =
    useAnimatedSnapPoints();

  return (
    <MyBottomSheet
      ref={ref}
      name={'notification-modal'}
      snapPoints={animatedSnapPoints}>
      <NotificationModalContent
        notification={notification}
        onCloseRequest={onCloseRequest}
        onListLayout={onListLayout}
        onViewLayout={onViewLayout}
      />
    </MyBottomSheet>
  );
});

export default NotificationModal;
