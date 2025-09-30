import React, {memo, useCallback, useRef} from 'react';
import {
  AnimatedBottomSpace,
  AnimatedKeyboardAvoidingView,
  DynamicHeader,
  ScreenWrapper,
  UIButton,
  UICheckbox,
  UIText,
  UITextInput,
} from '@true/ui';
import {
  Colors,
  Fonts,
  getMe,
  styled,
  useAsyncFn,
  useAutoToastError,
  useTheme,
} from '@true/core';
import {VoteStarButton} from '@/screens/ProfileScreen/components/VoteStarButton';
import Animated, {
  runOnUI,
  SharedValue,
  useAnimatedProps,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {ScrollView} from 'react-native';
import axios from 'axios';
import {navigateToFeedbackSuccessScreen} from '@/utils/navigation';
import moment from 'moment';

export const FeedbackScreen = memo(function FeedbackScreen() {
  const stars = useSharedValue(0);
  const feelBadValue = useSharedValue<string[]>([]);
  const feedback = useSharedValue<string>('');
  const scrollRef = useRef<ScrollView>(null);

  const theme = useTheme();

  const onChangeValue = useCallback((_: string, value: string) => {
    feedback.value = value;
  }, []);

  const [{loading, error}, onSubmit] = useAsyncFn(async () => {
    const userId = getMe()?.id;
    const systemId = getMe()?.system_id;
    if (!userId || !systemId) return;
    await axios.post(
      'https://asia-southeast1-twilioserver-999fa.cloudfunctions.net/submitFeedback',
      {
        userId: userId,
        systemId: systemId,
        stars: stars.value,
        feel: feelBadValue.value,
        feedback: feedback.value,
        ts: moment().unix(),
      },
    );
    navigateToFeedbackSuccessScreen();
  }, []);

  const animatedProps = useAnimatedProps(
    () => ({
      pointerEvents: stars.value > 0 ? 'auto' : 'none',
    }),
    [],
  ) as any;

  const buttonStyle = useAnimatedStyle(
    () => ({
      backgroundColor: stars.value > 0 ? theme.primaryColor : theme.neutral4,
    }),
    [theme],
  );

  useAutoToastError(error);

  return (
    <ScreenWrapper>
      <DynamicHeader
        title={'Feedback'}
        rightComponent={
          <Animated.View animatedProps={animatedProps}>
            <SSubmitButton
              style={buttonStyle}
              title={'Submit'}
              loading={loading}
              hideContentWhileLoading={true}
              onPress={onSubmit}
            />
          </Animated.View>
        }
      />
      <AnimatedKeyboardAvoidingView
        scrollInputAdditionalOffset={120}
        scrollRef={scrollRef}
        style={{flex: 1}}
        behavior={'padding'}>
        <SContentView ref={scrollRef}>
          <SRateExpView>
            <SRateExpText>Rate your experiences *</SRateExpText>
            <SStarView>
              <VoteStarButton stars={stars} />
            </SStarView>
          </SRateExpView>
          <STitle>What makes you feel bad?</STitle>
          <ContentItem
            title={'Application is too difficult to use'}
            value={feelBadValue}
          />
          <ContentItem
            title={'Desired functions could not be found'}
            value={feelBadValue}
          />
          <ContentItem title={'Functions do not work'} value={feelBadValue} />
          <ContentItem
            title={'Loading time takes too long'}
            value={feelBadValue}
          />
          <ContentItem
            title={'Graphical/User interface is not good enough'}
            value={feelBadValue}
          />
          <ContentItem
            title={'Others'}
            value={feelBadValue}
            hideDivider={true}
          />
          <STitle>Leave your feedbacks to us</STitle>
          <SUITextInput
            keyName={'feedback'}
            title={'Message'}
            multiline={true}
            onChangeValue={onChangeValue}
          />
          <AnimatedBottomSpace />
        </SContentView>
      </AnimatedKeyboardAvoidingView>
    </ScreenWrapper>
  );
});

const ContentItem = memo(function FeedbackContentItem({
  title,
  value,
  hideDivider,
}: {
  title: string;
  value: SharedValue<string[]>;
  hideDivider?: boolean;
}) {
  const visible = useDerivedValue(() => {
    return value.value.indexOf(title) !== -1;
  }, [title]);

  const onPress = useCallback(() => {
    runOnUI((title: string) => {
      'worklet';
      if (!visible.value) {
        value.value = [...new Set([...value.value, title])];
      } else {
        value.value = value.value.filter(item => item !== title);
      }
    })(title);
  }, [title]);

  return (
    <SItemContainer onPress={onPress} hideDivider={hideDivider}>
      <SItemText>{title}</SItemText>
      <UICheckbox visible={visible} />
    </SItemContainer>
  );
});

const SSubmitButton = styled(UIButton).attrs(p => ({
  textStyle: {
    color: Colors.white,
    fontFamily: Fonts.Medium,
  },
}))`
  margin-right: 16px;
  background-color: ${p => p.theme.primaryColor};
  width: 90px;
  height: 32px;
  padding: 4px;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
`;

const SContentView = styled.ScrollView.attrs(p => ({
  contentContainerStyle: {
    paddingBottom: 50,
  },
}))`
  padding: 28px 16px;
`;
const SRateExpView = styled.View``;
const SStarView = styled.View``;
const SRateExpText = styled(UIText.HeaderLarge)``;

const STitle = styled(UIText.HeaderSmall)`
  margin-top: 24px;
`;

const SItemContainer = styled.TouchableOpacity<{hideDivider?: boolean}>`
  flex-direction: row;
  padding: 14px 0;
  justify-content: center;
  border-bottom-width: ${p => (p.hideDivider ? 0 : 1)}px;
  border-color: ${p => p.theme.neutral6};
`;
const SItemText = styled(UIText.BodyMedium400)`
  flex: 1;
`;
const SItemRightView = styled.View`
  height: 20px;
  width: 20px;
  border-width: 1px;
  border-color: ${p => p.theme.neutral6};
  border-radius: 4px;
`;
const SActiveIcon = styled(Animated.Image)`
  height: 20px;
  width: 20px;
`;

const SUITextInput = styled(UITextInput).attrs(p => ({
  containerStyle: {
    minHeight: 100,
  },
}))`
  margin-top: 12px;
`;
