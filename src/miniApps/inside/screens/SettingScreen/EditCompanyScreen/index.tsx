import React, {memo, useCallback, useEffect, useRef} from 'react';
import {goBack, styled, useAutoToastError, useBoolean} from '@true/core';
import {CustomHeader} from '@inside/components/CustomHeader';
import {uploadImage} from '@inside/utils/helper';
import {
  IEditCompany,
  initEditCompany,
  requestEditCompanyInfo,
} from '@inside/store/settings/function';
import {useSetting} from '@inside/store/settings';
import {DiscardDialog} from '@inside/components/DiscardDialog';
import {
  AnimatedKeyboardAvoidingViewRef,
  FullScreenWrapper,
  MyKeyboardAvoidingView,
  UIDateTimeInput,
  UIInput,
} from '@true/ui';
import {MyInputLogo} from '@inside/screens/CreateEventScreen/MyInputImage';
import {AnimatedBottomSpace} from '@inside/components/AnimatedBottomSpace';
import {ImageDTO} from '@inside/components/CameraRollPicker/useGallery';
import {useAsyncFn} from '@inside/hooks/useAsyncFn';
import {MyInputImage} from '@inside/screens/CreateEventScreen/MyInputLogo';
import Animated, {
  runOnUI,
  useAnimatedRef,
  useSharedValue,
} from 'react-native-reanimated';
import {CheckboxWithText} from '@inside/components/CheckboxWithText';
import LoadingModal from '@inside/components/LoadingModal';

export const EditCompanyScreen = memo(function CompanyScreen() {
  const setting = useSetting();
  const sysInfo = setting?.sysinfo;
  const ref = useRef<AnimatedKeyboardAvoidingViewRef>(null);
  const scrollRef = useAnimatedRef<any>();
  const [visibleDialog, showDialog, hideDialog] = useBoolean();

  const params = useSharedValue<IEditCompany>(initEditCompany);

  useEffect(() => {
    let _params = {
      ...initEditCompany,
    };
    if (sysInfo) {
      _params = {
        name: sysInfo.name,
        title: sysInfo.title,
        logo: sysInfo.logo,
        image: sysInfo.image,
        address: sysInfo.address,
        vision: sysInfo.vision,
        founded: sysInfo.founded,
        mv_sticky: sysInfo.config.mv_sticky === 0 ? '' : 'on',
      };
    }
    params.value = _params;
  }, [sysInfo, params]);

  const [{loading, error: createError}, onPressSubmit] =
    useAsyncFn(async () => {
      await requestEditCompanyInfo(params.value);
      goBack();
    }, []);
  useAutoToastError(createError);

  const onSelectBackground = useCallback(async (image: ImageDTO) => {
    const imageUrl = await uploadImage(image);
    onChangeValue('image', imageUrl);
  }, []);

  const onSelectLogo = useCallback(async (image: ImageDTO) => {
    const imageUrl = await uploadImage(image);
    onChangeValue('logo', imageUrl);
  }, []);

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
    <FullScreenWrapper>
      <MyKeyboardAvoidingView ref={ref} scrollRef={scrollRef}>
        <CustomHeader
          title={'Company'}
          isSearch={false}
          isBack
          onCreate={onPressSubmit}
          okText={'Save'}
        />
        <LoadingModal isVisible={loading} />
        <SScrollView ref={scrollRef} keyboardShouldPersistTaps={'handled'}>
          <SContainer>
            <MyInputImage
              onSelectedImage={onSelectBackground}
              image={params.value.image}
            />
            <MyInputLogo
              onSelectedImage={onSelectLogo}
              image={params.value.image}
            />
            <UIInput.Text
              title={'Company name'}
              keyName={'name'}
              params={params}
              onChangeValue={onChangeValue}
              disabled
            />
            <UIInput.Text
              title={'Short description'}
              keyName={'title'}
              params={params}
              placeholder={'Enter short description'}
              defaultValue={''}
            />
            <UIInput.Text
              title={'Company address'}
              keyName={'address'}
              params={params}
              defaultValue={''}
            />
            <UIDateTimeInput
              title={'Founded'}
              keyName={'founded'}
              params={params}
              mode={'datetime'}
            />
            <STextBold>Mission and Vision</STextBold>
            <UIInput.Text
              title={'Vision'}
              required
              keyName={'vision'}
              params={params}
            />
            <UIInput.Text
              title={'Mission'}
              required
              keyName={'mission'}
              params={params}
            />
            <STextGrey>Display preference</STextGrey>
            <CheckboxWithText
              params={params}
              keyName={'mv_sticky'}
              title={'Make missions and visions highlighted on the homepage'}
            />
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
    </FullScreenWrapper>
  );
});


const STextBold = styled.Text`
  font-weight: 700;
  font-size: 16px;
  line-height: 24px;
`;
const STextGrey = styled.Text`
  font-weight: 400;
  font-size: 14px;
  line-height: 20px;
  color: rgba(1, 18, 34, 0.6);
`;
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
