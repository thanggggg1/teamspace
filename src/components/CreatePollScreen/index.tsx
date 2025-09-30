import React, {memo, useCallback, useEffect, useMemo, useRef} from 'react';
import {
  AnimatedBottomSpace,
  AnimatedKeyboardAvoidingViewRef,
  LeftModalHeader,
  MyKeyboardAvoidingView,
  ScreenWrapper,
  UIButton,
  UIDateTimeInput,
  UIInput,
  UIText,
  UITextInput,
} from '@true/ui';
import {
  Core,
  Fetch,
  Fonts,
  goBack,
  normalizeStringForSearch,
  styled,
  translate,
  useAsyncFn,
  useAutoToastError,
  useNavigationParams,
  useTheme,
} from '@true/core';
import Animated, {
  interpolateColor,
  runOnUI,
  useAnimatedProps,
  useAnimatedRef,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {CheckboxWithText} from '@/screens/CreateConversationScreen/screens/CreateChannelScreen/components/CheckboxWithText';
import LoadingModal from '@/components/LoadingModal';
import {
  ICreatePoll,
  initParamCreatePoll,
} from '@/components/CreatePollScreen/type';
import {useGetSet} from 'react-use';
import {IPoll} from '@/global';
import {Alert} from 'react-native';
import {Icon, RequireText} from '@/components/Globals';
import {SimplePollOption} from '@/components/CreatePollScreen/SimplePollOption';
import {UICheckBoxCollapse} from '@/components/UICheckboxCollapse';
import moment from 'moment';
import {IC_OUTLINED_PLUS} from '@true/asset';

const initialOptions = new Map();
initialOptions.set(0, '');

export interface CreatePollScreenParams {
  channelId?: string;
  poll?: IPoll;
}

export const CreatePollScreen = memo(() => {
  const ref = useRef<AnimatedKeyboardAvoidingViewRef>(null);
  const scrollRef = useAnimatedRef<any>();
  const {channelId, poll} = useNavigationParams<CreatePollScreenParams>();
  const theme = useTheme();

  const params = useSharedValue<ICreatePoll>(initParamCreatePoll);

  const [getOptions, setOptions] = useGetSet(initialOptions);
  const options = getOptions();

  useEffect(() => {
    let _params: ICreatePoll = {
      ...initParamCreatePoll,
      channel_id: Number(channelId),
    };

    if (poll) {
      _params = {
        name: poll?.name || '',
        multi: Boolean(Number(poll?.config.multi)),
        has_etime: Boolean(Number(poll?.config.has_etime)),
        etime: poll?.config?.etime,
        has_stime: Boolean(Number(poll?.config.has_etime)),
        stime: poll?.config?.stime,
        allow_update: Boolean(Number(poll?.config.allow_update)),
        allow_added: Boolean(Number(poll?.config.allow_added)),
        has_limit: Boolean(Number(poll?.config.has_limit)),
        limited_answers: Number(poll?.config?.limited_answers || 3),
      };
    }
    params.value = _params;
  }, [params, channelId]);
  // just on create new
  const onOptionChange = useCallback(
    (value: string, index: number) => {
      const newOptions = new Map(options);
      newOptions.set(index, value);
      setOptions(newOptions);
    },
    [options],
  );

  const onOptionDelete = useCallback(
    (index: number) => {
      const _values = [...options.values()];
      const newOptions = new Map();
      let i = 0;
      _values.forEach((item, _index) => {
        if (_index !== index) {
          newOptions.set(i, item);
          i++;
        }
      });

      setOptions(newOptions);
    },
    [options],
  );

  const onPressAddOption = useCallback(() => {
    if (
      params.value.has_limit &&
      params.value.limited_answers &&
      options.size === params.value.limited_answers
    ) {
      return;
    }
    if (options.size === 20) {
      return;
    }
    const newOptions = new Map(options);
    newOptions.set(options.size, '');
    setOptions(newOptions);
  }, [options, params]);

  const onChangeValue = useCallback(
    (key: string, value: any) => {
      runOnUI((_key, _value) => {
        'worklet';

        params.value = {
          ...params.value,
          [_key as any]: _value,
        };
      })(key, value);
    },
    [params],
  );

  const [{loading, error}, onCreatePoll] = useAsyncFn(async () => {
    if (poll) {
      await Fetch.postWithToken(
        `@${Core.systemPath}/m/ajax/api/message/poll/edit`,
        {
          name: params.value.name,
          multi: params.value.multi ? 'on' : 'off',
          has_etime: params.value.has_etime ? 'on' : 'off',
          'etime-date': moment(params.value.etime * 1000).format('DD/MM/YYYY'),
          'etime-time': moment(params.value.etime * 1000).format('HH:mm'),
          has_stime: params.value.has_stime ? 'on' : 'off',
          'stime-date': moment(params.value.stime * 1000).format('DD/MM/YYYY'),
          'stime-time': moment(params.value.stime * 1000).format('HH:mm'),
          allow_update: params.value.allow_update ? 'on' : 'off',
          allow_added: params.value.allow_added ? 'on' : 'off',
          limited_answers: normalizeStringForSearch(
            `${params.value.limited_answers || '0'}`,
          ),
          channel_id: poll?.channel_id,
          id: poll?.id,
          has_limit: params.value.has_limit ? 'on' : 'off',
        },
      );

      Alert.alert('Updated successfullly');
      goBack();
    } else {
      const _ops = [...getOptions().keys()]
        .sort((a, b) => (a - b > 0 ? 1 : -1))
        .map(i => getOptions().get(i));
      const _params = {
        name: params.value.name,
        multi: params.value.multi ? 'on' : 'off',
        has_etime: params.value.has_etime ? 'on' : 'off',
        'etime-date': moment(params.value.etime * 1000).format('DD/MM/YYYY'),
        'etime-time': moment(params.value.etime * 1000).format('HH:mm'),
        has_stime: params.value.has_stime ? 'on' : 'off',
        'stime-date': moment(params.value.stime * 1000).format('DD/MM/YYYY'),
        'stime-time': moment(params.value.stime * 1000).format('HH:mm'),
        allow_update: params.value.allow_update ? 'on' : 'off',
        allow_added: params.value.allow_added ? 'on' : 'off',
        limited_answers: params.value.limited_answers,
        channel_id: channelId,
        has_limit: params.value.has_limit ? 'on' : 'off',
        options: _ops,
      };

      await Fetch.postWithToken(
        `@${Core.systemPath}/m/ajax/api/message/poll/create`,
        _params,
      );

      Alert.alert('Poll created successfully');

      goBack();
    }
  }, [params, channelId]);

  const animatedActiveBtn = useDerivedValue(() => {
    if (channelId) {
      return !!params.value.name;
    }

    return !!params.value.name;
  }, [channelId]);

  const animatedBtnStyle = useAnimatedStyle(() => {
    return {
      backgroundColor: interpolateColor(
        animatedActiveBtn.value ? 1 : 0,
        [0, 1],
        [theme.neutral3, theme.primaryColor],
      ),
      width: '100%',
    };
  }, [theme]);

  const animatedProps = useAnimatedProps(() => {
    return {
      pointerEvents: animatedActiveBtn.value ? 'auto' : 'none',
    };
  });

  const optionList = useMemo(() => {
    return [...options.values()];
  }, [options]);

  useAutoToastError(error);

  return (
    <ScreenWrapper isGrey={true}>
      <MyKeyboardAvoidingView ref={ref} scrollRef={scrollRef}>
        <LoadingModal isVisible={loading} />
        <LeftModalHeader
          title={translate(poll ? 'Edit poll' : 'Create poll')}
        />
        <SScrollView ref={scrollRef} keyboardShouldPersistTaps={'handled'}>
          <SDivider />
          <SView>
            <SSectionTitle>General information</SSectionTitle>
            <SUITextInput
              keyName={'name'}
              params={params}
              title={'Poll name'}
              onChangeValue={onChangeValue}
              placeholder={translate('Ex: What do you want to eat now?')}
              required
            />
            {!poll ? (
              <>
                <PollTitle>
                  {translate('Poll options')} <RequireText>*</RequireText>
                </PollTitle>
                {optionList.map((item, index) => {
                  return (
                    <SimplePollOption
                      value={item || ''}
                      key={index}
                      index={index}
                      onChange={onOptionChange}
                      onDelete={onOptionDelete}
                      autoFocus={index > 0}
                    />
                  );
                })}
                {optionList.length < 20 ? (
                  <BtnAddOption onPress={onPressAddOption}>
                    <Icon
                      source={IC_OUTLINED_PLUS}
                      color={theme.neutral2}
                      size={24}
                    />
                    <TextButton>
                      {translate('Add option')} ({optionList.length}/20)
                    </TextButton>
                  </BtnAddOption>
                ) : null}
              </>
            ) : null}
          </SView>
          <SDivider />

          <SView>
            <SSectionTitle>{'Settings'}</SSectionTitle>

            <CheckboxWithText
              params={params}
              keyName={'multi'}
              title={'Multiple answers per user (MA)'}
            />
            <UICheckBoxCollapse
              title={'Enable started time'}
              keyNameCheckbox={'has_stime'}
              params={params}
              childComponent={
                <UIDateTimeInput
                  keyName={'stime'}
                  params={params}
                  title={translate('Started vote')}
                  onChangeValue={onChangeValue}
                  mode={'datetime'}
                />
              }
            />
            <UICheckBoxCollapse
              title={'Enable voting deadline'}
              keyNameCheckbox={'has_etime'}
              params={params}
              childComponent={
                <UIDateTimeInput
                  keyName={'etime'}
                  params={params}
                  title={translate('Voting deadline')}
                  onChangeValue={onChangeValue}
                  mode={'datetime'}
                />
              }
            />

            <TitleRow>
              <TitleSetting>{'Advanced Settings'}</TitleSetting>
              <Divider />
            </TitleRow>

            <CheckboxWithText
              params={params}
              keyName={'allow_update'}
              title={'Allow users to update their voting after voted'}
            />

            <CheckboxWithText
              params={params}
              keyName={'allow_added'}
              title={'Allow users to add new options to the voting'}
            />

            <UICheckBoxCollapse
              title={'Limited answers for multiple-answers voting'}
              keyNameCheckbox={'has_limit'}
              params={params}
              childComponent={
                <UITextInput
                  keyName={'limited_answers'}
                  params={params}
                  title={translate('Limit number of answers') + ' (10)'}
                  onChangeValue={onChangeValue}
                  placeholder={translate('Limit number of answers') + ' (10)'}
                  keyboardType={'number-pad'}
                />
              }
            />

            <InputWrapper>
              <Animated.View animatedProps={animatedProps as any}>
                <SCreateBtn
                  title={poll ? 'Update' : 'Create'}
                  onPress={onCreatePoll}
                  style={animatedBtnStyle}
                />
              </Animated.View>
            </InputWrapper>
          </SView>
          <AnimatedBottomSpace />
        </SScrollView>
      </MyKeyboardAvoidingView>
    </ScreenWrapper>
  );
});
const SContainer = styled(ScreenWrapper)`
  border-top-right-radius: 12px;
  border-top-left-radius: 12px;
  flex: 1;
`;
const SScrollView = styled.ScrollView``;

const SUITextInput = styled(UIInput.Text)`
  margin-bottom: 8px;
`;

const SView = styled.View`
  padding: 12px 16px 12px;
  background-color: ${p => p.theme.backgroundColor};
`;

const TitleRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  margin: 12px 0;
`;

const TitleSetting = styled.Text`
  font-size: 12px;
  color: ${p => p.theme.neutral2};
  font-family: ${Fonts.Regular};
  text-transform: uppercase;
  margin-right: 12px;
`;

const Divider = styled.View`
  flex: 1;
  height: 1px;
  background-color: ${p => p.theme.neutral6};
`;

const SCreateBtn = styled(UIButton).attrs(p => ({
  textStyle: {
    fontFamily: Fonts.Medium,
    fontSize: 16,
    lineHeight: 24,
    color: p.theme.backgroundColor,
  },
}))`
  margin-right: 16px;
  width: 80px;
  border-radius: 8px;
  align-items: center;
  justify-content: center;
  padding: 8px;
`;

const BtnAddOption = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  border-radius: 8px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
  padding: 12px 16px;
`;

const PollTitle = styled.Text`
  font-size: 14px;
  color: ${p => p.theme.neutral2};
  margin-bottom: 4px;
`;

const TextButton = styled(UIText.BodyMedium400)<{isWhite?: boolean}>`
  color: ${props => (props.isWhite ? '#fff' : props.theme.neutral2)};
  padding-left: 2px;
`;

const InputWrapper = styled.View`
  padding: 16px;
`;

const SDivider = styled.View`
  height: 8px;
  background-color: ${p => p.theme.neutral8};
`;

const SSectionTitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
  margin-bottom: 12px;
`;
