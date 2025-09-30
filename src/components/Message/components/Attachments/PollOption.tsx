import React, {memo, useCallback, useMemo} from 'react';
import {RawPollOption, RawPollVote} from '@/global';
import {Colors, styled} from '@true/core';
import {styledValue} from '@true/core';
import {IC_CHECK} from '@/assets';
import {Row} from '@/components';
import Avatar from '@/components/Avatar';
import {openProfileModal, openUsersModal} from '@/utils/navigation';
import {UIText, UITextStyle, UserAvatar} from '@true/ui';
import {IC_FILLED_CHECK} from '@true/asset';

const ViewPercent = styled.View<{percent: number; unpressable?: boolean}>`
  position: absolute;
  top: 0;
  left: 0;
  bottom: 0;
  z-index: -1;
  width: ${p => p.percent * 100}%;
  background-color: ${p =>
    p.unpressable ? p.theme.neutral5 : p.theme.neutral6};
`;

const TotalVote = styled(UIText.CaptionMedium400)`
  color: ${styledValue.neutral2};
  margin-left: 2px;
`;
export const PollOption = memo(function PollOption(props: {
  option: RawPollOption;
  checked: boolean;
  onPress: (option: RawPollOption) => any;
  votes?: RawPollVote[];
  multi: 0 | 1;
  totalVote: number;
  shouldShowSubmitButton?: boolean;
  unpressable?: boolean;
}) {
  const {
    option,
    checked,
    onPress,
    votes,
    totalVote,
    shouldShowSubmitButton,
    unpressable,
    multi,
  } = props;
  const _onPress = useCallback(() => {
    onPress(option);
  }, [option, onPress]);

  const more = (votes?.length || 0) - 1;

  const onPressMore = useCallback(() => {
    if (!votes) return;
    if (votes.length === 0) return;
    openUsersModal({
      userIds: votes.map(v => v.user_id),
      titleHeader: 'Voted: ' + option?.name || '' || '',
    });
    // openUserListLightBox({userIds: votes.map(v => v.user_id)});
  }, [votes]);

  const percent = useMemo(() => {
    if (!totalVote) {
      return 0;
    }
    return (votes?.length || 0) / totalVote;
  }, [totalVote, votes]);

  return (
    <Wrapper
      // disabled={unpressable}
      unpressable={unpressable}
      onPress={_onPress}
      activeOpacity={0.8}>
      <ViewPercent percent={percent} unpressable={unpressable} />
      {shouldShowSubmitButton ? (
        <ViewCheck
          disabled={!shouldShowSubmitButton && checked}
          checked={checked}
          multi={multi}>
          {checked ? <IconChecked source={IC_CHECK} /> : null}
        </ViewCheck>
      ) : checked ? (
        <IconUnpressChecked source={IC_FILLED_CHECK} />
      ) : (
        <SUncheckedDotView>
          <SUncheckedDot />
        </SUncheckedDotView>
      )}
      <TextPoll
        style={unpressable ? undefined : UITextStyle.body_medium_400}
        numberOfLines={2}>
        {option.name.trim()}
      </TextPoll>
      <AvatarWrapper hitSlop={16} onPress={onPressMore}>
        <SRow>
          {votes?.slice(0, 2).map((vote, index) => {
            return (
              <SAvatar
                key={option?.name + index + vote?.user_id}
                userKey={vote.user_id}
                size={16}
              />
            );
          })}
          {more - 1 > 0 ? (
            <ViewPlus>
              <PlusText>+{`${more - 1}`}</PlusText>
            </ViewPlus>
          ) : null}

          {votes?.length ? <TotalVote>{votes.length}</TotalVote> : null}
        </SRow>
      </AvatarWrapper>
    </Wrapper>
  );
});

export default PollOption;

const Wrapper = styled.TouchableOpacity<{unpressable?: boolean}>`
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
  border-radius: 8px;
  margin-top: 8px;
  height: ${p => (p.unpressable ? 40 : 52)}px;
  background-color: ${p =>
    p.unpressable ? p.theme.neutral8 : p.theme.backgroundColor};
  //padding: 4px 0;
  overflow: hidden;
`;

const AvatarWrapper = styled.TouchableOpacity`
  align-items: flex-end;
  padding-left: 8px;
  justify-content: space-between;
  margin-right: 8px;
`;

const SAvatar = styled(UserAvatar)`
  margin-left: -4px;
`;
const SRow = styled(Row)`
  align-items: center;
`;
const ViewPlus = styled.View`
  width: 18px;
  height: 18px;
  margin-left: -4px;
  border-radius: 16px;
  background-color: ${styledValue.neutral3};
  align-items: center;
  justify-content: center;
  border-width: 1px;
  border-color: ${styledValue.backgroundColor};
`;

const PlusText = styled.Text`
  font-size: 9px;
  margin-right: 2px;
  color: ${styledValue.backgroundColor};
  line-height: 10px;
  height: 10px;
`;

const ViewCheck = styled.View<{
  checked: boolean;
  disabled?: boolean;
  multi?: 1 | 0;
}>`
  width: 18px;
  height: 18px;
  background-color: ${p =>
    p.checked
      ? p.disabled
        ? p.theme.neutral3
        : '#007AFF'
      : styledValue.backgroundColor};
  border-radius: ${p => (p.multi ? 2 : 18)}px;
  border-width: 1px;
  border-color: ${p => (p.checked ? 'transparent' : styledValue.neutral5)};
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  margin-right: 8px;
`;

const TextPoll = styled(UIText.CaptionMedium400)`
  flex: 1;
  color: ${styledValue.neutral1};
`;

const IconChecked = styled.Image`
  width: 17px;
  height: 17px;
  tint-color: #fff;
`;
const IconUnpressChecked = styled.Image`
  width: 16px;
  height: 16px;
  tint-color: ${Colors.blue1};
  margin-left: 8px;
  margin-right: 8px;
`;
const SUncheckedDotView = styled.View`
  width: 16px;
  height: 16px;
  align-items: center;
  justify-content: center;
  margin-left: 8px;
  margin-right: 8px;
`;
const SUncheckedDot = styled.View`
  width: 6px;
  height: 6px;
  background-color: ${p => p.theme.neutral3};
  border-radius: 6px;
`;
