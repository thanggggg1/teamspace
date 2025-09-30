import {goBack} from '@true/core';
import {TextInputRef} from '@/screens/MessageScreen/component/Input';
import {MessageInputBottomSheetRef} from '@/screens/MessageScreen/ref';

export const dimsissBottomSheet = (noGoBack?: boolean) => {
  if (!noGoBack) goBack();
  if (MessageInputBottomSheetRef.current?.currentIndex.value === -1) {
    TextInputRef.current?.focus();
  }
};
