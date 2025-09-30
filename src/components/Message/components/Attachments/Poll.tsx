import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {RawAttachmentPoll, RawPollConfig, RawPollVote} from '@/global';
import moment from 'moment';
import PollOption from './PollOption';
import {Dimensions, TouchableOpacity, View} from 'react-native';
import {
  Colors,
  Fonts,
  getMe,
  getUser,
  styled,
  styledValue,
  translate,
  useTheme,
  useDepsCompare,
} from '@true/core';
import {getMessages} from '@/store/messages';
import {
  MapList,
  toBoolean,
  UIButton,
  UIText,
  UITextStyle,
  UITapGestureHandler,
} from '@true/ui';
import {Icon} from '@/components/Globals';
import ParsedText from 'react-native-parsed-text';
import {openCreatePollScreen, openPollDetailScreen} from '@/utils/navigation';
import {IC_FILLED_CHECK_CIRCLE, IC_FILLED_PENCIL} from '@true/asset';
import {State, TapGestureHandler} from 'react-native-gesture-handler';
import {useMessageContent} from '@/screens/MessageScreen/component/List/messageProvider';
import {reanimatedDelay} from '@/utils/reanimated';

const MAX_OPTIONS = 3;

const useShouldShowSubmitButton = (
  config: RawPollConfig,
  youVoted?: boolean,
) => {
  const [, _setState] = useState(0);
  const nowInSecond = Number(moment().format('X'));

  // auto re-render when start time come
  useEffect(() => {
    if (!(config.has_stime && nowInSecond < Number(config.stime))) {
      return () => {};
    }
    const timeout = Number(config.stime) - nowInSecond;
    const _timeout = setTimeout(() => {
      _setState(state => state + 1);
    }, timeout * 1000);
    return () => {
      clearTimeout(_timeout);
    };
  }, [config, nowInSecond]);

  // auto re-render when end time come
  useEffect(() => {
    if (!(config.has_etime && nowInSecond > Number(config.etime))) {
      return () => {};
    }
    const timeout = Number(config.etime) - nowInSecond;
    const _timeout = setTimeout(() => {
      _setState(state => state + 1);
    }, timeout * 1000);
    return () => {
      clearTimeout(_timeout);
    };
  }, [config, nowInSecond]);

  if (config.has_stime && nowInSecond < Number(config.stime)) return false;

  if (config.has_etime && nowInSecond > Number(config.etime)) return false;

  if (!youVoted) return true;

  return Boolean(Number(config.allow_update));
};

interface PollProps {
  attachment: RawAttachmentPoll | undefined;
  messageId: string;
  unpressable?: boolean;
  tapWaitFor?: any;
}

export const Poll = memo(function Poll(props: PollProps) {
  const {attachment, messageId, unpressable, tapWaitFor} = props;

  const {
    selectedVoteIds,
    usersByVotes,
    votesNumber,
    shouldShowSubmitButton,
    duration,
    youVoted,
    created,
  } = usePoll({messageId, attachment});

  const onPressEdit = useCallback(() => {
    openCreatePollScreen({
      poll: attachment?.poll,
      channelId: attachment?.channel_id || '',
    });
  }, [attachment?.poll]);

  const onOpenDetail = useCallback(() => {
    openPollDetailScreen({
      messageId,
    });
  }, [messageId]);

  const {isImageTaping} = useMessageContent();

  return (
    <UITapGestureHandler
      waitFor={tapWaitFor}
      onActivated={onOpenDetail}
      tapping={isImageTaping}
      // onHandlerStateChange={({nativeEvent: {state}}) => {
      //   if (state === State.BEGAN) return (isImageTaping.value = 1);
      //   isImageTaping.value = reanimatedDelay(0, 300);
      // }}
    >
      <StyledWrapper>
        <SRow>
          <Name>{attachment?.poll.name}</Name>
          {attachment?.poll.user_id == getMe()?.id ? (
            <TapGestureHandler hitSlop={12} onActivated={onPressEdit}>
              <BtnEdit>
                <ChevronIcon source={IC_FILLED_PENCIL} size={20} />
              </BtnEdit>
            </TapGestureHandler>
          ) : null}
        </SRow>

        <View pointerEvents={'none'} style={{width: '100%'}}>
          {duration ? (
            <>
              <DescText>{duration}</DescText>
              <SDivider />
            </>
          ) : null}
          <HeaderPoll youVoted={youVoted} votesNumber={votesNumber} />
          <VotesWrapper>
            <MapList
              data={attachment?.poll.cached_options.slice(0, MAX_OPTIONS) || []}
              renderItem={({item: option}) => {
                return (
                  <PollOption
                    key={option.id}
                    option={option}
                    onPress={onOpenDetail}
                    checked={selectedVoteIds.has(option.id)}
                    votes={usersByVotes[option.id]}
                    totalVote={votesNumber}
                    multi={toBoolean(attachment?.poll?.config?.multi) ? 1 : 0}
                    shouldShowSubmitButton={shouldShowSubmitButton}
                    unpressable={unpressable}
                  />
                );
              }}
            />

            {(attachment?.poll.cached_options?.length || 0) - MAX_OPTIONS >
            0 ? (
              <TouchableOpacity hitSlop={12} onPress={onOpenDetail}>
                <SMoreOptionText>
                  More{' '}
                  {(attachment?.poll.cached_options?.length || 0) - MAX_OPTIONS}{' '}
                  options
                </SMoreOptionText>
              </TouchableOpacity>
            ) : null}
          </VotesWrapper>
          <BtnVote
            title={
              !shouldShowSubmitButton
                ? 'View details'
                : youVoted
                ? translate('Revote')
                : translate('Submit my vote')
            }
            onPress={onOpenDetail}
          />

          <DescText>
            {translate('Created at ')}
            {created}
          </DescText>
        </View>
      </StyledWrapper>
    </UITapGestureHandler>
  );
});

const BtnVote = styled(UIButton).attrs(p => ({
  textStyle: {
    color: p.theme.primaryColor,
    ...UITextStyle.button_medium,
  },
  loadingColor: Colors.white,
}))`
  height: 32px;
  border-radius: 8px;
  background-color: ${styledValue.backgroundColor};
  border-width: 1px;
  border-color: ${p => p.theme.primaryColor};
  align-items: center;
  justify-content: center;
  padding: 0 12px;
  margin-top: 4px;
`;

const TextVote = styled.Text`
  font-size: 16px;
  color: #fff;
`;

const StyledWrapper = styled.View`
  width: ${(Dimensions.get('window').width - 50) * 0.7}px;
  overflow: hidden;
  margin-top: 8px;
  border-radius: 12px;
  padding: 12px;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
  background-color: ${p => p.theme.backgroundColor};
`;

const Name = styled(UIText.HeaderSmall)`
  color: ${styledValue.neutral1};
  flex: 1;
`;
const BtnEdit = styled.View``;
const DescText = styled(UIText.CaptionMedium400).attrs(props => {
  return {
    textComponent: ParsedText,
    parse: [
      {
        pattern: /\*\*([^*]+)\*\*/,
        style: {
          color: props.theme.neutral1,
        },
        renderText: (_: string, matches: string[]) => {
          return matches[1];
        },
      },
    ],
  };
})`
  color: ${styledValue.neutral2};
  margin-top: 4px;
`;

const VotesWrapper = styled.View`
  padding: 1px 0;
  margin: 4px 0;
  width: 100%;
`;

const ChevronIcon = styled(Icon)`
  color: ${styledValue.neutral1};
  font-size: 16px;
`;
const TextBold = styled.Text`
  font-family: ${Fonts.Bold};
`;

const SRow = styled.View`
  flex-direction: row;
  align-items: center;
  //justify-content: space-between;
`;

const SVoteNumber = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
`;
const SVotedView = styled.View`
  flex-direction: row;
  align-items: center;
`;

const SVotedIconView = styled.View`
  border-color: ${p => p.theme.neutral2};
  border-radius: 12px;
  border-width: 1px;
  height: 12px;
  width: 12px;
  margin-right: 4px;
`;
const SVotedIcon = styled.Image`
  top: -3px;
  left: -3px;
  position: absolute;
  border-radius: 12px;
  width: 16px;
  height: 16px;
  tint-color: ${Colors.green1};
`;
const SVotedText = styled(UIText.CaptionMedium400)`
  color: ${Colors.green1};
`;
const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
  margin-top: 8px;
`;
const SMoreOptionText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
  text-align: center;
  margin-top: 8px;
`;

export const HeaderPoll = memo(
  ({votesNumber, youVoted}: {votesNumber: number; youVoted: boolean}) => {
    const theme = useTheme();

    return (
      <SRow style={{marginTop: 8, justifyContent: 'space-between'}}>
        <SVoteNumber>{votesNumber} votes</SVoteNumber>
        <SVotedView>
          <SVotedIconView>
            {youVoted ? <SVotedIcon source={IC_FILLED_CHECK_CIRCLE} /> : null}
          </SVotedIconView>
          <SVotedText
            style={{color: youVoted ? Colors.green1 : theme.neutral2}}>
            {youVoted ? 'Voted' : 'Not voted yet'}
          </SVotedText>
        </SVotedView>
      </SRow>
    );
  },
);

export default Poll;

export const usePoll = (props: PollProps) => {
  const {attachment, messageId} = props;

  const config = (attachment?.poll?.config || {}) as RawPollConfig;

  const {
    votesNumber,
    youVoted,
    usersByVotes,
    created,
    userName,
    duration,
    userUsername,
  } = useMemo(() => {
    const votes = Object.values(attachment?.poll.cached_votes || {});
    const _config: any = attachment?.poll?.config || {};

    const youVoted = !!attachment?.poll.cached_votes['u' + getMe()?.id];

    return {
      votesNumber: votes.length,
      youVoted,

      // voteId => userId[]
      usersByVotes: votes.reduce<Record<string, RawPollVote[]>>(
        (prev, curr) => {
          curr.votes.forEach(vote => {
            if (!prev[vote]) prev[vote] = [];
            prev[vote].push(curr);
          });
          return prev;
        },
        {},
      ),

      duration: (() => {
        const start = _config.has_stime
          ? moment(_config.stime, 'X').format('HH:mm MMM DD')
          : undefined;

        const end = _config.has_etime
          ? moment(_config.etime, 'X').format('HH:mm MMM DD')
          : undefined;

        if (start && !end) {
          return `${translate('Voting start at')} ${start}`;
        }

        if (!start && end) {
          return `${translate('Voting deadline at')} ${end}`;
        }

        if (!start && !end) return '';

        return translate(`Poll duration ${start} - ${end}`);
      })(),
      created: moment(attachment?.poll?.since, 'X').format('HH:mm DD/MM/YYYY'),
      userName:
        getUser(attachment?.poll?.user_id || '')?.name ||
        getMessages(messageId)?.user.username,

      userUsername: getMessages(messageId)?.user.username,
    };
  }, [attachment, messageId]);

  const shouldShowSubmitButton = useShouldShowSubmitButton(config, youVoted);

  const [selectedVoteIds, setSelectedVoteIds] = useState(
    new Set(attachment?.poll.cached_votes['u' + getMe()?.id]?.votes || []),
  );

  useEffect(() => {
    setSelectedVoteIds(
      new Set(attachment?.poll.cached_votes['u' + getMe()?.id]?.votes || []),
    );
  }, [useDepsCompare(attachment?.poll.cached_votes)]);

  return useMemo(
    () => ({
      votesNumber,
      youVoted,
      usersByVotes,
      created,
      userName,
      duration,
      shouldShowSubmitButton,
      config,
      selectedVoteIds,
      setSelectedVoteIds,
      userUsername,
    }),
    [
      votesNumber,
      youVoted,
      usersByVotes,
      created,
      userName,
      duration,
      shouldShowSubmitButton,
      selectedVoteIds,
      setSelectedVoteIds,
      config,
      userUsername,
    ],
  );
};
