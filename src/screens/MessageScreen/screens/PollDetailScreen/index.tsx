import React, {memo, useCallback, useEffect, useMemo} from 'react';
import {
  LeftModalHeader,
  MapList,
  ScreenWrapper,
  toBoolean,
  UIBottomButton,
  UIText,
} from '@true/ui';
import {
  HeaderPoll,
  usePoll,
} from '@/components/Message/components/Attachments/Poll';
import {
  Colors,
  Fetch,
  goBack,
  styled,
  translate,
  useAsyncFn,
  useNavigationParams,
  useTheme,
} from '@true/core';
import {RawAttachmentPoll, RawPollOption} from '@/global';
import {ScrollView} from 'react-native';
import PollOption from '@/components/Message/components/Attachments/PollOption';
import SimpleToast from 'react-native-simple-toast';
import AddPollOption from '@/components/Message/components/Attachments/AddPollOption';
import {useMessages} from '@/store/messages';

export interface PollDetailScreenProps {
  messageId: string;
}

export const PollDetailScreen = memo(function PollDetailScreen() {
  const {messageId} = useNavigationParams<PollDetailScreenProps>();
  const theme = useTheme();
  const message = useMessages(messageId);
  const attachment = useMemo(() => {
    if (!message?.attachments) return undefined;
    for (let item of message?.attachments || message?.attachments) {
      if ((item as any)?.poll?.metatype === 'poll' || item.metatype === 'poll')
        return item as RawAttachmentPoll;
    }
    return undefined;
  }, [message?.attachments]);

  const {
    selectedVoteIds,
    usersByVotes,
    votesNumber,
    shouldShowSubmitButton,
    setSelectedVoteIds,
    config,
    youVoted,
    duration,
    userName,
    userUsername,
    created,
  } = usePoll({messageId, attachment});

  const onOptionPress = useCallback(
    (option: RawPollOption) => {
      if (!shouldShowSubmitButton) return;

      setSelectedVoteIds(set => {
        if (!config?.multi) {
          const newSet = new Set<string>();
          newSet.add(option.id);
          return newSet;
        }

        if (config?.has_limit && config?.limited_answers) {
          if (!set.has(option.id) && set.size >= config?.limited_answers) {
            return set;
          }
        }

        const newSet = new Set(set);
        newSet.has(option.id)
          ? newSet.delete(option.id)
          : newSet.add(option.id);
        return newSet;
      });
    },
    [shouldShowSubmitButton, config],
  );

  const [{loading: voting, error: votingError}, onPressVote] =
    useAsyncFn(async () => {
      if (!attachment) return;
      await Fetch.postWithToken('@true/m/ajax/api/message/poll/vote', {
        id: attachment.poll.id,
        msgid: messageId,
        answers: [...selectedVoteIds].join(','),
      });
      goBack();
      SimpleToast.show(translate('Submit vote successfully'));
    }, [attachment, messageId, selectedVoteIds]);

  useEffect(() => {
    if (!votingError) {
      return;
    }
    let _mess = votingError.message;
    if (`${_mess}` === '998') {
      _mess = translate('Select at least one choice');
    }
    SimpleToast.show(_mess);
  }, [votingError]);

  return (
    <ScreenWrapper isGrey={true}>
      <LeftModalHeader title={'Poll detail'} />
      <ScrollView>
        <SView>
          <STitle>{attachment?.poll.name || ''}</STitle>
          <SCreatedTimeText>
            <SCreatedTimeBoldText>{userName}</SCreatedTimeBoldText> @
            {userUsername} . {created}
          </SCreatedTimeText>
          {duration ? (
            <>
              <SDurationText>{duration}</SDurationText>
            </>
          ) : null}
          <SDivider />
          <HeaderPoll youVoted={youVoted} votesNumber={votesNumber} />
          <MapList
            data={attachment?.poll.cached_options || []}
            renderItem={({item: option}) => {
              return (
                <PollOption
                  key={option.id}
                  option={option}
                  onPress={onOptionPress}
                  checked={selectedVoteIds.has(option.id)}
                  votes={usersByVotes[option.id]}
                  totalVote={votesNumber}
                  multi={toBoolean(attachment?.poll?.config?.multi) ? 1 : 0}
                  shouldShowSubmitButton={shouldShowSubmitButton}
                />
              );
            }}
          />
          {shouldShowSubmitButton &&
          attachment &&
          !!Number(attachment?.poll?.config?.allow_added) ? (
            <AddPollOption key={'add'} poll={attachment.poll} />
          ) : null}
        </SView>
      </ScrollView>
      {shouldShowSubmitButton ? (
        <SUIBottomButton
          isDivider={true}
          buttons={[
            {title: 'Cancel', onPress: goBack},
            {
              title: 'Submit',
              onPress: onPressVote,
              loading: voting,
              hideContentWhileLoading: true,
              backgroundColor: theme.primaryColor,
              textStyle: {color: Colors.white},
              disabled: voting,
            },
          ]}
        />
      ) : null}
    </ScreenWrapper>
  );
});

const SView = styled.View`
  flex: 1;
  background-color: ${p => p.theme.backgroundColor};
  padding: 16px;
  margin-top: 8px;
`;

const STitle = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;

const SDurationText = styled(UIText.BodyMedium400)`
  color: ${p => p.theme.neutral1};
  margin-top: 16px;
`;
const SCreatedTimeText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.neutral2};
  margin-top: 4px;
`;

const SCreatedTimeBoldText = styled(UIText.CaptionMedium500)`
  color: ${p => p.theme.neutral2};
`;

const SDivider = styled.View`
  height: 1px;
  background-color: ${p => p.theme.neutral5};
  margin-top: 8px;
`;

const SRow = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;

const SUIBottomButton = styled(UIBottomButton)`
  background-color: ${p => p.theme.backgroundColor};
  padding: 16px;
`;
