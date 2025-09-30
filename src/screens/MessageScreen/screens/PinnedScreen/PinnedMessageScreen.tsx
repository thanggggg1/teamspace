import React, {memo, useCallback, useMemo} from 'react';
import {Alert, Keyboard, ScrollView, View} from 'react-native';
import {navigateToCommentScreen, openProfileModal} from '@/utils/navigation';
import {useActiveTopicId} from '@/zustand/channels';
import {
  Fonts,
  getUser,
  styled,
  styledValue,
  translate,
  useAsyncFn,
  useMe,
  useNavigationParams,
  useUser,
} from '@true/core';
import {useMessages, useMessagesByQuery} from '@/store/messages';
import {useChannels} from '@/store/channels';
import {fakeTopic} from '@/store/channels/types';
import {pinMessage} from '@/store/messages/functions';
import {UserRole} from '@/utils/enum/userEnum';
import {AnimatedBottomSpace, DynamicHeader, toBoolean, UIText} from '@true/ui';
import {EmptyMessages} from '@/components/EmptyMessage';
import LoadingModal from '@/components/LoadingModal';
import MessageContent from '@/components/Message/MessageContent';
import {ChatMessagePosition} from '@/global';
import moment from 'moment';

const Container = styled.View`
  flex: 1;
  background-color: ${p => p.theme.backgroundColor};
`;

const ContentContainer = styled.TouchableOpacity`
  flex: 1;
  //flex-direction: row;
  padding: 8px 0;
`;
const Divider = styled.View`
  border-bottom-width: 1px;
  border-bottom-color: ${p => p.theme.neutral5};
  margin: 0 16px 0 50px;
`;
const Left = styled.TouchableOpacity`
  width: 40px;
  height: 100%;
  justify-content: center;
`;
const Right = styled.View`
  //width: 60px;
  //height: 100%;
  flex-direction: row;
  justify-content: flex-end;
  align-items: flex-end;
  margin: 4px 16px 0 50px;
`;

const Center = styled.TouchableOpacity`
  flex: 1;
  padding: 0 12px;
  justify-content: center;
`;

const Title = styled.Text`
  font-size: 16px;
  color: ${styledValue.neutral1};
  font-family: ${Fonts.Bold};
  line-height: 21px;
`;

const SubTitle = styled.Text`
  font-size: 13px;
  color: ${styledValue.neutral2};
  margin-top: 2px;
`;

const Bold = styled.Text`
  font-family: ${Fonts.Bold};
`;

const BtnUnPin = styled.TouchableOpacity`
  justify-content: center;
  align-items: center;
`;

const Unpin = styled(UIText.CaptionMedium500)`
  color: ${styledValue.neutral2};
`;

const ItemContainer = styled.View`
  //width: 100%;
  //height: 68px;
  background-color: ${styledValue.backgroundColor};
`;

interface ItemProps {
  messageId: string;
  topicId?: string;
  index: number;
}

const PinMessageItem = memo(({messageId, topicId, index}: ItemProps) => {
  const me = useMe();
  const message = useMessages(messageId);
  const channel = useChannels(message?.channel_id || '');
  const user = useUser(message?.pin?.pin_by || '');
  const onPress = useCallback(() => {
    if (!message || !message?.user?.id) {
      return;
    }
    Keyboard.dismiss();
    openProfileModal({id: message?.user?.id});
  }, [message]);

  const topic = fakeTopic;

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

  const [{loading}, onUnpin] = useAsyncFn(async () => {
    await pinMessage({
      channelId: message?.channel_id || '',
      messageId: message?.id || '',
    });
  }, [message]);
  const onPressUnpin = useCallback(() => {
    if (!message) {
      return;
    }
    Alert.alert(
      translate('Confirmation'),
      translate('Are you sure to unpin this message'),
      [
        {
          text: translate('Confirm'),
          onPress: onUnpin,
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
        vi: 'Tạo một đề xuất',
        en: 'Created a request',
      });
    }
    if (message.subtype.includes('base-task')) {
      return translate('__', {
        vi: 'Tạo một công việc',
        en: 'Created a task',
      });
    }
    return message.plaintext || '';
  }, [message?.subtype, message?.plaintext]);

  const isChannelAdmin = useMemo(() => {
    if (!me) {
      return false;
    }
    return (
      channel?.admins?.includes(`${me.id}`) ||
      me?.role === UserRole.OWNER ||
      channel?.user_id.toString() === `${me.id}`
    );
  }, [channel, me]);

  const canRender = useMemo(() => {
    if (topicId) {
      // tim theo topic
      if (
        isChannelAdmin &&
        topicId &&
        message &&
        message.topic_id === topicId
      ) {
        // la admin va topicId === message.id
        return true;
      }
      return !!(
        !isChannelAdmin &&
        topicId &&
        message &&
        message.topic_id === topicId &&
        (!toBoolean(topic?.restricted) ||
          (toBoolean(topic?.restricted) &&
            // @ts-ignore
            topic?.followers?.includes(me?.username || '')))
      );
    } else {
      if (isChannelAdmin) {
        return true;
      }
      return (
        !toBoolean(message?.topic_id) ||
        (topic && !toBoolean(topic?.restricted)) ||
        (topic &&
          toBoolean(topic?.restricted) &&
          // @ts-ignore
          topic?.followers.includes(me?.username || ''))
      );
    }
  }, [topicId, message, me, topic, isChannelAdmin]);

  //config topic render
  // if (!canRender) {
  //     return null;
  // }
  const pinnedByStr = useMemo(
    () =>
      getUser(message?.pin?.pin_by || '')?.name +
      ' ' +
      moment(message?.pin?.pin_since, 'X').fromNow(),
    [message?.pin],
  );

  return (
    <ItemContainer>
      {index ? <Divider /> : null}
      <LoadingModal isVisible={loading} />
      <ContentContainer onPress={onOpenCommentModal}>
        <View style={{flex: 1, width: '100%'}} pointerEvents={'none'}>
          <MessageContent
            message={message}
            position={ChatMessagePosition.LEFT}
            hideInfo={true}
            pinnedUser={pinnedByStr}
          />
        </View>

        {/*<Left onPress={onPress}>*/}
        {/*  <Avatar userId={message?.user?.id || ''} size={40} />*/}
        {/*</Left>*/}
        {/*<Center activeOpacity={0.85} onPress={onOpenCommentModal}>*/}
        {/*  <Title numberOfLines={1}>{unescapeString(title || '')}</Title>*/}
        {/*  <SubTitle>*/}
        {/*    {translate('Pinned by')} <Bold>{user?.name}</Bold>*/}
        {/*  </SubTitle>*/}
        {/*</Center>*/}
        <Right>
          {isChannelAdmin ? (
            <BtnUnPin hitSlop={12} onPress={onPressUnpin}>
              <Unpin>Unpin</Unpin>
            </BtnUnPin>
          ) : null}
        </Right>
      </ContentContainer>
    </ItemContainer>
  );
});

export interface MessageListPinnedScreenProps {
  channelId: string;
}

export const MessageListPinnedScreen = memo(function MessageListPinnedScreen() {
  const {channelId} = useNavigationParams<MessageListPinnedScreenProps>();
  const topicId = useActiveTopicId();
  const pins = useMessagesByQuery(`pins_${channelId}`);

  return (
    <Container>
      <DynamicHeader title={translate('Pinned Message')} />
      {pins?.length ? (
        <ScrollView style={{flex: 1}}>
          {(pins || []).map((item, index) => {
            return (
              <PinMessageItem
                messageId={item}
                key={'pin_' + item}
                topicId={topicId}
                index={index}
              />
            );
          })}
          <AnimatedBottomSpace />
        </ScrollView>
      ) : (
        <EmptyMessages
          title={translate('No pinned message')}
          image={require('@/assets/empty/no-pin.png')}
        />
      )}
    </Container>
  );
});

const SPinnedText = styled(UIText.CaptionMedium400)`
  color: ${p => p.theme.backgroundColor};
`;
