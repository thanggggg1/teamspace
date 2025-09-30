import React, {memo, useCallback, useEffect, useRef} from 'react';
import {goBack, styled, useAutoToastError, useBoolean} from '@true/core';
import {CustomHeader} from '@inside/components/CustomHeader';
import {uploadImage} from '@inside/utils/helper';
import {
  IEditCompany,
  IEditPermissionLetter,
  initEditCompany,
  initEditLetterSetting,
  requestEditCompanyInfo,
  requestEditPermissionLetter,
} from '@inside/store/settings/function';
import {useSetting} from '@inside/store/settings';
import {DiscardDialog} from '@inside/components/DiscardDialog';
import {
  AnimatedKeyboardAvoidingViewRef,
  FormScroll,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  UIInput,
} from '@true/ui';
import {AnimatedBottomSpace} from '@inside/components/AnimatedBottomSpace';
import {ImageDTO} from '@inside/components/CameraRollPicker/useGallery';
import {useAsyncFn} from '@inside/hooks/useAsyncFn';
import Animated, {
  runOnUI,
  useAnimatedRef,
  useSharedValue,
} from 'react-native-reanimated';
import LoadingModal from '@inside/components/LoadingModal';
import {EPermissionChannels} from '@inside/store/settings/type';

export const BoardLetterSetting = memo(function BoardLetterSetting() {
  const setting = useSetting();
  const sysInfo = setting?.sysinfo;
  const [visibleDialog, showDialog, hideDialog] = useBoolean();
  const ref = useRef<AnimatedKeyboardAvoidingViewRef>(null);
  const scrollRef = useAnimatedRef<any>();
  const params = useSharedValue<IEditPermissionLetter>(initEditLetterSetting);

  useEffect(() => {
    let _params = {
      ...initEditLetterSetting,
    };
    if (sysInfo) {
      _params = {
        create_letter: sysInfo.config.create_letter,
      };
    }
    params.value = _params;
  }, [sysInfo, params]);

  const typeChannelOptions = [
    {
      label: 'Everyone',
      value: EPermissionChannels.EVERYONE,
    },
    {
      label: 'App admins and owners',
      value: EPermissionChannels.ADMIN,
    },
    {
      label: 'Owners only',
      value: EPermissionChannels.OWNER,
    },
  ];

  const [{loading, error: createError}, onPressSubmit] =
    useAsyncFn(async () => {
      await requestEditPermissionLetter(params.value);
      goBack();
    }, []);
  useAutoToastError(createError);

  const onChangeValue = useCallback(
    (key: string, value: any) => {
      runOnUI((_key: string, _value) => {
        'worklet';

        params.value = {
          ...params.value,
          [_key]: _value,
        };
      })(key, value);
    },
    [params],
  );

  return (
    <ScreenWrapper>
      <MyKeyboardAvoidingView ref={ref} scrollRef={scrollRef}>
        <CustomHeader
          title={'CEO letters'}
          isSearch={false}
          isBack
          onCreate={onPressSubmit}
          okText={'Save'}
        />
        <LoadingModal isVisible={loading} />
        <SScrollView ref={scrollRef} keyboardShouldPersistTaps={'handled'}>
          <SContainer>
            <UIInput.Selector
              title={'Permission to create letters'}
              keyName={'create_letter'}
              params={params}
              options={typeChannelOptions}
              onChangeValue={onChangeValue}
              placeholder={'App admins and owners'}
            />
            <UIInput.Text
              title={'Title displayed as'}
              keyName={'title'}
              params={params}
              onChangeValue={onChangeValue}
              placeholder={'CEO letters'}
            />
            {/*<SWrapperInput>*/}
            {/*  <MyCheckBox*/}
            {/*    defaultValue={watch('mv_sticky')}*/}
            {/*    control={control}*/}
            {/*    keyName={'mv_sticky'}*/}
            {/*    title={'Make missions and visions highlighted on the homepage'}*/}
            {/*    value={watch('mv_sticky')}*/}
            {/*  />*/}
            {/*</SWrapperInput>*/}
            <AnimatedBottomSpace />
          </SContainer>
        </SScrollView>
      </MyKeyboardAvoidingView>
      <DiscardDialog
        title={'Discard change'}
        content={
          'You have made changes to this item that have not been saved. If you leave this page, your changes will be lost.'
        }
        visible={visibleDialog}
        onClose={hideDialog}
      />
    </ScreenWrapper>
  );
});

export default BoardLetterSetting;

const SContainer = styled(Animated.View)`
  flex: 1;
  gap: 12px;
  padding: 12px 16px;
`;

const SScrollView = styled.ScrollView`
  flex: 1;
  background-color: white;
  margin-top: 8px;
`;
