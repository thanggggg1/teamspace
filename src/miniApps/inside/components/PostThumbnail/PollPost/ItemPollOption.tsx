import {memo, useCallback, useMemo, useState} from 'react';
import {styled, useTheme} from '@true/core';
import {IOptionPoll, IVotedPoll} from '@inside/store/updates/type';
import {IC_OUTLINED_CHECK} from '@true/asset';
import {AttendeeAvatarList} from '@inside/screens/EventScreen/AttendeeAvatarList';
import {View} from 'react-native';
import {globalStyles} from '@inside/utils/globalStyle';
import {Fonts} from '@true/core';
import {UIButton} from '@true/ui';
import Animated, {
  runOnJS,
  SharedValue,
  useAnimatedProps,
  useAnimatedReaction,
  useAnimatedStyle,
} from 'react-native-reanimated';

const CustomCheckView = memo(
  ({
    mineVoted,
    youVoted,
    disabled,
    multi,
    checked,
    id,
  }: {
    mineVoted: boolean;
    youVoted: boolean;
    disabled: boolean;
    multi: 0 | 1;
    checked: boolean;
    // selectedVoteIds: SharedValue<any>;
    id: string;
  }) => {
    const [canCheck, setCheck] = useState(false);
    const theme = useTheme();

    const animatedStyle = useAnimatedStyle(() => {
      const checked = true;

      return {
        backgroundColor: checked ? theme.blue1 : theme.white,
        borderColor: checked ? 'transparent' : theme.neutral2,
      };
    }, [id, theme]);

    const renderContent = useCallback(() => {
      if (!disabled) {
        return (
          <SViewCheck checked={checked} multi={multi === 1}>
            <IconChecked source={IC_OUTLINED_CHECK} />
          </SViewCheck>
        );
      }

      if (mineVoted) {
        return <SMineVoted source={IC_OUTLINED_CHECK} />;
      }

      return <SNotVoted />;
    }, [mineVoted, canCheck, multi, checked, disabled]);

    return <SViewCheckWrapper>{renderContent()}</SViewCheckWrapper>;
  },
);

export interface PollOptionProps {
  option: IOptionPoll;
  // checked: boolean;
  onPress: (option: IOptionPoll) => any;
  votes?: IVotedPoll[];
  multi: 0 | 1;
  totalVote: number;
  mineVoted: boolean;
  youVoted: boolean;
  shouldShowSubmitButton: boolean;
  isRevoting: SharedValue<boolean>;
  checked: boolean;
  // selectedVoteIds: SharedValue<any>;
}

export const ItemPollOption = memo(function (props: PollOptionProps) {
  const {
    option,
    checked,
    onPress,
    votes,
    multi,
    totalVote,
    mineVoted,
    youVoted,
    shouldShowSubmitButton,
    isRevoting,
  } = props;
  const [revoting, setRevoting] = useState(false);

  useAnimatedReaction(
    () => isRevoting.value,
    cur => {
      runOnJS(setRevoting)(cur);
    },
  );

  const disabled = useMemo(() => {
    if (
      !shouldShowSubmitButton ||
      (shouldShowSubmitButton && youVoted && !revoting)
    ) {
      return true;
    }

    return false;
  }, [shouldShowSubmitButton, youVoted, revoting]);

  const _onPress = useCallback(() => {
    onPress(option);
  }, [option, onPress]);
  const listUserVoted = votes?.map(item => item.user_id);

  const percent = useMemo(() => {
    if (!totalVote) {
      return 0;
    }
    return (votes?.length || 0) / totalVote;
  }, [totalVote, votes]);

  // const animatedProps = useAnimatedProps(
  //   () => ({
  //     pointerEvents:
  //       !shouldShowSubmitButton.value ||
  //       (shouldShowSubmitButton.value && youVoted && !isRevoting.value)
  //         ? 'none'
  //         : 'auto',
  //   }),
  //   [youVoted],
  // ) as any;

  return (
    <SContainer disabled={disabled} onPress={_onPress} activeOpacity={0.8}>
      <SViewPercent percent={percent} />
      <CustomCheckView
        id={option.id}
        checked={checked}
        disabled={disabled}
        youVoted={youVoted}
        multi={multi}
        mineVoted={mineVoted}
      />
      {/*{mineVoted ? (*/}
      {/*  <SViewCheckWrapper>*/}
      {/*    <SMineVoted source={IC_OUTLINED_CHECK} />*/}
      {/*  </SViewCheckWrapper>*/}
      {/*) : youVoted ? (*/}
      {/*  <SViewCheckWrapper>*/}
      {/*    <SNotVoted />*/}
      {/*  </SViewCheckWrapper>*/}
      {/*) : (*/}
      {/*  <SViewCheckWrapper>*/}
      {/*    <SViewCheck checked={checked} multi={multi === 1}>*/}
      {/*      {checked ? <IconChecked source={IC_OUTLINED_CHECK} /> : null}*/}
      {/*    </SViewCheck>*/}
      {/*  </SViewCheckWrapper>*/}
      {/*)}*/}
      <SInfoOptionView>
        <STextPoll>{option.name.trim()}</STextPoll>
        <STextGrey>
          {votes?.length ? `${votes.length} votes` : '0 vote'}
        </STextGrey>
      </SInfoOptionView>
      <View style={globalStyles.mr8}>
        <AttendeeAvatarList size={16} ids={listUserVoted} maxUsers={3} />
      </View>
    </SContainer>
  );
});
const SContainer = styled(UIButton)`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  border-width: 1px;
  border-color: ${p => p.theme.neutral5};
  border-radius: 8px;
  min-height: 52px;
  padding: 0 8px;
  margin-bottom: 8px;
`;

const SViewPercent = styled.View<{percent: number}>`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: -1;
  width: ${p => p.percent * 100}%;
  border-radius: 8px;
  border-top-right-radius: ${p => (p.percent === 1 ? 8 : 0)}px;
  border-bottom-right-radius: ${p => (p.percent === 1 ? 8 : 0)}px;
  background-color: ${p => p.theme.neutral6};
`;
const SViewCheck = styled(Animated.View)<{checked?: boolean; multi: boolean}>`
  width: 16px;
  height: 16px;
  background-color: ${p => (p.checked ? p.theme.blue1 : p.theme.white)};
  border-radius: ${p => (p.multi ? 2 : 9)}px;
  border-width: 1px;
  border-color: ${p => (p.checked ? 'transparent' : p.theme.neutral2)};
  align-items: center;
  justify-content: center;
`;
const IconChecked = styled.Image`
  width: 12px;
  height: 12px;
  tint-color: ${p => p.theme.backgroundColor};
`;
const SInfoOptionView = styled.View`
  flex: 1;
`;
const STextPoll = styled.Text`
  font-family: ${Fonts.Regular};
  
  font-weight: 500;
  font-size: 14px;
  line-height: 20px;
  color: ${p => p.theme.neutral1};
`;
const SViewCheckWrapper = styled.View`
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
  margin-right: 8px;
`;
const SMineVoted = styled.Image`
  width: 18px;
  height: 18px;
  tint-color: ${p => p.theme.blue1};
`;
const STextGrey = styled.Text`
  font-family: ${Fonts.Regular};
  font-size: 12px;
  line-height: 16px;
  color: ${p => p.theme.neutral2};
`;
const SNotVoted = styled.View`
  width: 8px;
  height: 8px;
  border-radius: 6px;
  background-color: ${p => p.theme.neutral3};
`;
