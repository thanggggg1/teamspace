import React, {memo, useCallback, useRef, useState} from 'react';
import {
  Core,
  Fetch,
  styled,
  translate,
  useAnimatedKeyboard,
  useAsyncFn,
  useAutoToastError,
  useTheme,
} from '@true/core';
import SimpleToast from 'react-native-simple-toast/index';
import {Icon} from '@/components/Globals';
import {IPoll} from '@/global';
import {MyBottomSheet, UIButton, UIText, UITextStyle} from '@true/ui';
import {
  BottomSheetModal,
  BottomSheetTextInput,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import {IC_OUTLINED_PLUS} from '@true/asset';
import {useDerivedValue} from 'react-native-reanimated';
import {Platform} from 'react-native';

export const AddPollOption = memo(function AddPollOption({
  poll,
}: {
  poll: IPoll;
}) {
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const [newName, setNewName] = useState('');

  const [{loading, error}, onSubmit] = useAsyncFn(
    async (name: string) => {
      const res = await Fetch.postWithToken(
        `@${Core.systemPath}/m/ajax/api/message/poll/options`,
        {
          ['options[]']: name,
          id: poll.id,
          channel_id: poll.channel_id,
        },
      );
      // @ts-ignore
      if (res?.data?.code === 1) {
        SimpleToast.show('Add poll option successfully');
        bottomSheetRef.current?.dismiss();
      }
    },
    [poll],
  );

  useAutoToastError(error);

  const onPress = useCallback(async () => {
    if (!newName) {
      SimpleToast.show('Option name is required');
      return;
    }
    onSubmit(newName).then();
  }, [onSubmit, newName]);

  const theme = useTheme();

  const {extendedKeyboardHeight} = useAnimatedKeyboard();
  const animatedSnapPoint = useDerivedValue(
    () => [
      (Platform.OS === 'android' ? extendedKeyboardHeight.value + 10 : 0) + 52,
    ],
    [],
  );

  return (
    <>
      <Wrapper onPress={() => bottomSheetRef.current?.present()}>
        <Icon source={IC_OUTLINED_PLUS} size={16} color={theme.neutral2} />
        <AddOptionText>Add option</AddOptionText>
      </Wrapper>

      <SMyBottomSheet
        ref={bottomSheetRef}
        snapPoints={animatedSnapPoint as any}
        name={'AddPollOption'}>
        <STextInputView>
          <STextInput
            autoFocus={true}
            onChangeText={setNewName}
            // value={newName}
            placeholder={translate('Option name')}
          />
          <SAddBtn
            title={translate('Add')}
            loading={loading}
            onPress={onPress}
            hideContentWhileLoading={true}
          />
        </STextInputView>
      </SMyBottomSheet>
    </>
  );
});

export default AddPollOption;

const AddOptionText = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral2};
  padding-left: 6px;
`;

const Wrapper = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  margin-top: 12px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
  border-radius: 8px;
  padding: 0 8px;
  height: 52px;
`;

const SAddBtn = styled(UIButton).attrs(p => ({
  textStyle: {
    ...UITextStyle.button_medium,
    color: p.theme.primaryColor,
  },
}))``;

const SMyBottomSheet = styled(MyBottomSheet).attrs(p => ({
  backgroundStyle: {
    borderRadius: 0,
    borderTopWidth: 1,
    borderColor: p.theme.neutral5,
  },
  enablePanDownToClose: false,
  enableContentPanningGesture: false,
  android_keyboardInputMode: 'adjustResize',
  handleComponent: null,
  keyboardOffset: 0,
}))``;

const STextInput = styled(BottomSheetTextInput).attrs(p => ({
  placeholderTextColor: p.theme.neutral3,
}))`
  flex: 1;
  padding: 10px 16px;
  color: ${p => p.theme.neutral1};
  font-size: 14px;
  line-height: 16px;
`;

const STextInputView = styled.View`
  flex-direction: row;
  background-color: ${p => p.theme.neutral6};
  border-radius: 99999px;
  padding-right: 16px;
  align-items: center;
  margin: 8px 8px;
`;
