import React, {memo, useCallback, useEffect, useRef, useState} from 'react';
import {
  Fonts,
  goBack,
  styled,
  ToastService,
  useAutoToastError,
  useBoolean,
  useNavigationParams,
} from '@true/core';
import Animated, {
  runOnUI,
  useAnimatedRef,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {
  AnimatedKeyboardAvoidingViewRef,
  FullScreenWrapper,
  MyKeyboardAvoidingView,
  UIInput,
  UIText,
  UITextInput,
} from '@true/ui';
import {AnimatedBottomSpace} from '@inside/components/AnimatedBottomSpace';
import {DiscardDialog} from '@inside/components/DiscardDialog';
import {useAsyncFn} from '@inside/hooks/useAsyncFn';
import {ICreateTopic, initCreateTopic} from '@inside/store/topics/type';
import {getTopics} from '@inside/store/topics';
import {requestCreateTopic, requestEditTopic} from '@inside/store/topics/function';
import {getInsideChannels, useInsideChannelsByQuery} from '@inside/store/channels';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {BottomSheetMenu} from '@inside/components/BottomSheets';
import {MenuItem} from '@inside/components/MenuItem';
import {AvatarWithSelectChannel} from '@inside/components/AvatarWithSelectChannel';
import {HeaderCreatePost} from '@inside/screens/CreatePostScreen/HeaderCreatePost';
import LoadingModal from '@inside/components/LoadingModal';
import {CheckboxWithText} from '@inside/components/CheckboxWithText';

export interface CreateTopicScreenParams {
  id: number;
}

export const CreateTopicScreen = memo(function CreateTopicScreen() {
  const {id} = useNavigationParams<CreateTopicScreenParams>();
  const ref = useRef<AnimatedKeyboardAvoidingViewRef>(null);
  const scrollRef = useAnimatedRef<any>();
  const params = useSharedValue<ICreateTopic>(initCreateTopic);
  const [visibleDialog, showDialog, hideDialog] = useBoolean();
  const bottomSheetRef = useRef<BottomSheetModal | null>(null);
  const [label, setLabel] = useState('');

  const channelsOption = useInsideChannelsByQuery('joined').map(id => ({
    label: getInsideChannels(id)?.name || 'Undefined channel',
    value: id,
  }));

  const [{loading, error: createError}, onPressSubmit] =
    useAsyncFn(async () => {
      if (id !== -1) {
        await requestEditTopic(params.value);
      } else {
        await requestCreateTopic(params.value);
        ToastService.show('Create topic successfully');
      }
      goBack();
    }, [id, params]);
  useAutoToastError(createError);

  const onGoBack = useCallback(() => {
    goBack();
  }, []);

  useEffect(() => {
    let _params = {
      ...initCreateTopic,
    };
    if (id > 0) {
      const topic = getTopics(id);
      _params = {
        channel_id: 0,
        id: topic?.id,
        content: topic?.content || '',
        name: topic?.name || '',
        'file[]': topic?.files,
        followers: topic?.followers,
        privacy: topic?.privacy,
      };
    }
    params.value = _params;
  }, [id, params]);

  const animatedActiveBtn = useDerivedValue(() => {
    return !!params.value.content;
  }, []);

  const renderItem = useCallback(
    (item: any, index: number) => {
      return (
        <MenuItem
          key={index}
          title={item.label}
          onPress={() => {
            onChangeValue('channel_id', item.value);
            setLabel(item.label);
            bottomSheetRef.current?.dismiss();
          }}
        />
      );
    },
    [bottomSheetRef],
  );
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
    <FullScreenWrapper isGrey>
      <MyKeyboardAvoidingView ref={ref} scrollRef={scrollRef}>
        <LoadingModal isVisible={loading} />
        <HeaderCreatePost
          title={id === -1 ? 'Create a topic' : 'Edit topic'}
          onPress={onPressSubmit}
          active={animatedActiveBtn}
          id={id}
          loading={loading}
          onGoBack={onGoBack}
        />
        <SScrollView ref={scrollRef} keyboardShouldPersistTaps={'handled'}>
          <SContainer>
            <SWhiteBox>
              <AvatarWithSelectChannel
                bottomSheetRef={bottomSheetRef}
                label={label}
                typePost={'an event'}
              />
              <UIInput.Text
                title={'Title'}
                keyName={'name'}
                params={params}
                placeholder={'---'}
                defaultValue={''}
                onChangeValue={onChangeValue}
                required
              />
              <UITextInput
                title={'Content'}
                keyName={'content'}
                params={params}
                defaultValue={''}
                onChangeValue={onChangeValue}
              />
              <UIInput.Attachment
                title={'Attach files or Images'}
                keyName={'file[]'}
                params={params}
                onChangeValue={onChangeValue}
              />
              <UIInput.UserPicker
                title={'Followers'}
                keyName={'followers'}
                params={params}
                type={'user'}
              />
            </SWhiteBox>
            <SWhiteBox>
              <UIText.HeaderMedium>Advanced settings</UIText.HeaderMedium>
              <CheckboxWithText
                params={params}
                keyName={'privacy'}
                title={'Only visible to selected followers'}
              />
              <AnimatedBottomSpace />
            </SWhiteBox>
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
      <BottomSheetMenu
        name={'channel'}
        ref={bottomSheetRef}
        items={channelsOption}
        renderMenuItem={renderItem}
        titleHeader={'Select channel'}
      />
    </FullScreenWrapper>
  );
});

const SContainer = styled(Animated.View)`
  flex: 1;
  gap: 8px;
`;

const SWhiteBox = styled.View`
  margin-top: 8px;
  background-color: white;
  padding: 12px 16px;
  gap: 8px;
`;
const SScrollView = styled.ScrollView`
  flex: 1;
`;
