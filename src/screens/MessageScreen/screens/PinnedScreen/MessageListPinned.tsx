import React, {memo, useCallback, useMemo} from 'react';
import {Alert, Keyboard, TouchableOpacity} from 'react-native';
import {
  setActiveTopicId,
  useActiveChannelId,
  useActiveTopicId,
} from '@/zustand/channels';
import {
  Fonts,
  styled,
  styledValue,
  translate,
  useAsyncFn,
  useMe,
  useUser,
} from '@true/core';
import {useChannels} from '@/store/channels';
import {Avatar, UIText} from '@true/ui';
import {unescapeString} from '@/utils/string';
import {UserRole} from '@/utils/enum/userEnum';
import {
  navigateToCommentScreen,
  openMessageListPinnedScreen,
  openProfileModal,
} from '@/utils/navigation';
import {useMessages, useMessagesByQuery} from '@/store/messages';
import {pinMessage} from '@/store/messages/functions';
import {useMyPins} from '@/store/channels/functions';
import {dimsissBottomSheet} from '@/components/BottomSheetNavigator/BottomSheetView';
import LoadingModal from '@/components/LoadingModal';
import {TopInsetTagUserView} from '@/screens/MessageScreen/provider';

const Container = styled.View`
  width: 100%;
  height: 56px;
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral5};
  //z-index: 9999;
  background-color: ${p => p.theme.neutral8};
`;

const TopicContainer = styled.View`
  position: absolute;
  width: 100%;
  height: 44px;
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral5}80;
  z-index: 9999;
  background-color: ${p => p.theme.backgroundColor};
  flex-direction: row;
  align-items: center;
  padding: 0 16px;
`;

const ContentContainer = styled.View`
  flex: 1;
  flex-direction: row;
  align-items: center;
  padding: 0 16px;
`;

const Left = styled.TouchableOpacity`
  width: 40px;
  height: 100%;
  justify-content: center;
`;
const Right = styled.View`
  width: 60px;
  height: 100%;
  justify-content: center;
  align-items: flex-end;
`;

const Center = styled.TouchableOpacity`
  flex: 1;
  padding: 0 12px;
`;

const Title = styled(UIText.CaptionMedium500)`
  color: ${styledValue.neutral1};
`;

const SubTitle = styled(UIText.CaptionMedium400)`
  color: ${styledValue.neutral2};
  padding-right: 12px;
  margin-top: 2px;
`;

const Bold = styled(UIText.CaptionMedium500)`
  color: ${styledValue.neutral1};
`;

const BtnUnPin = styled.TouchableOpacity`
  border-width: 1px;
  border-color: ${styledValue.neutral1};
  border-radius: 4px;
  width: 60px;
  height: 28px;
  justify-content: center;
`;

const Unpin = styled.Text`
  font-size: 14px;
  font-family: ${Fonts.Bold};
  color: ${styledValue.neutral1};
  text-align: center;
`;
export const MessageListPinned = memo(function MessageListPinned({
  channelId,
}: {
  channelId: string;
}) {
  // const channelId = useActiveChannelId();
  const topicId = useActiveTopicId();

  const channel = useChannels(channelId || '');
  const pins = useMessagesByQuery(`pins_${channelId}`);
  const me = useMe();
  // const topic = useTopic(topicId || '');

  const isChannelAdmin = useMemo(() => {
    if (!me) {
      return false;
    }
    return (
      channel?.admins?.includes(`${me.id}`) ||
      me?.role === UserRole.OWNER ||
      (channel?.user_id && channel?.user_id.toString() === `${me.id}`)
    );
  }, [channel, me]);
  // const myPins = useMyPins(
  //   pins,
  //   me?.username || '',
  //   `${topicId || ''}`,
  //   isChannelAdmin || false
  // );
  const message = useMessages(pins?.length ? pins[0] : '');
  const user = useUser(message?.pin?.pin_by || '');

  const onPress = useCallback(() => {
    if (!message || !message?.user?.id) {
      return;
    }
    openProfileModal({id: message?.user?.id});
  }, [message, me]);

  const onOpenCommentModal = useCallback(() => {
    if (!message) {
      return;
    }
    navigateToCommentScreen({
      title: message.plaintext,
      focus: true,
      canReply: true,
      messageId: message.id,
    });
  }, [message]);

  const onViewMore = useCallback(() => {
    openMessageListPinnedScreen({
      channelId: channelId,
    });
  }, [channelId, topicId]);

  const [{loading, error}, onPinMessage] = useAsyncFn(async () => {
    await pinMessage({
      channelId: message?.channel_id || '',
      messageId: message?.id || '',
    });
    // fetchMessage({messageId: message.id})
  }, [message]);

  const onUnPin = useCallback(() => {
    if (!message) {
      return;
    }
    Alert.alert(
      translate('Confirmation'),
      translate('Are you sure to unpin this message'),
      [
        {
          text: translate('Confirm'),
          onPress: onPinMessage,
          style: 'default',
        },
        {
          text: translate('Cancel'),
          style: 'cancel',
        },
      ],
      {
        cancelable: true,
      },
    );
  }, [message]);

  const title = useMemo(() => {
    if (!message?.subtype) {
      return '';
    }

    if (message.subtype.includes('code')) {
      return translate('__', {
        vi: 'Đoạn mã',
        en: 'Code snippet',
      });
    }
    if (message.subtype.includes('formatted')) {
      return translate('__', {
        vi: 'Văn bản',
        en: 'Formatted message',
      });
    }
    if (message.subtype.includes('location')) {
      return translate('__', {
        vi: 'Chia sẻ vị trí',
        en: 'Location shared',
      });
    }
    if (message.subtype.includes('video')) {
      return translate('__', {
        vi: 'Chia sẻ video',
        en: 'Video shared',
      });
    }
    if (message.subtype.includes('base-request')) {
      return translate('__', {
        vi: 'Tạo đề xuất',
        en: 'Create a request',
      });
    }
    if (message.subtype.includes('base-task')) {
      return translate('__', {
        vi: 'Tạo công việc',
        en: 'Create a task',
      });
    }
    return message.plaintext || '';
  }, [message?.subtype, message?.plaintext]);

  return (
    <>
      <LoadingModal isVisible={loading} />
      {/*{topic ? (*/}
      {/*  <TopicContainer>*/}
      {/*    <TouchableOpacity*/}
      {/*      style={{flex:1}}*/}
      {/*      activeOpacity={0.85}*/}
      {/*      onPress={onPressTopic}>*/}
      {/*      <SubTitle numberOfLines={2}>*/}
      {/*        {translate('You_are_posting_messages_to_the_topic')}{' '}*/}
      {/*        <Bold>{topic?.name || ''}</Bold>*/}
      {/*      </SubTitle>*/}
      {/*    </TouchableOpacity>*/}
      {/*    <Right>*/}
      {/*      <BtnUnPin onPress={onResetTopic}>*/}
      {/*        <Unpin>{translate('cancel')}</Unpin>*/}
      {/*      </BtnUnPin>*/}
      {/*    </Right>*/}
      {/*  </TopicContainer>*/}
      {/*) : null}*/}

      {message &&
      (!topicId || !message.topic_id || message.topic_id === topicId) ? (
        <Container>
          <ContentContainer>
            <Left onPress={onPress}>
              <Avatar userKey={message?.user?.id || ''} size={40} />
            </Left>
            <Center activeOpacity={0.85} onPress={onOpenCommentModal}>
              <Title numberOfLines={1}>{unescapeString(title || '')}</Title>
              <SubTitle numberOfLines={1}>
                {translate('Pinned by')} <Bold>{user?.name}</Bold>
              </SubTitle>
            </Center>
            <Right>
              {message?.pin?.pin_by === me?.id && pins?.length === 1 ? (
                <BtnUnPin onPress={onUnPin}>
                  <Unpin>{translate('Unpin')}</Unpin>
                </BtnUnPin>
              ) : pins?.length > 1 ? (
                <SCountButton hitSlop={12} onPress={onViewMore}>
                  <SCountText>+{pins.length - 1}</SCountText>
                </SCountButton>
              ) : null}
            </Right>
          </ContentContainer>
          <TopInsetTagUserView />
        </Container>
      ) : null}
    </>
  );
});

const SCountButton = styled.TouchableOpacity`
  height: 32px;
  width: 32px;
  background-color: ${p => p.theme.neutral7};
  border-radius: 20px;
  align-items: center;
  justify-content: center;
`;

const SCountText = styled(UIText.CaptionMedium500)`
  color: ${p => p.theme.neutral2};
  text-align: center;
`;
