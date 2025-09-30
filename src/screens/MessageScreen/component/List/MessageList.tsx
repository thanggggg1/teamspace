import React, {
  createRef,
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
} from 'react';
import {FlatList, StyleSheet, View, ViewStyle} from 'react-native';
import {useActiveTopicId} from '@/zustand/channels';
import {useAsyncFn} from '@true/core';
import {getMessages, useMessagesByQuery} from '@/store/messages';
import {
  fetchMessageChannel,
  fetchPreviousMessages,
} from '@/store/messages/functions';
import {useSharedValue} from 'react-native-reanimated';
import {ListHeader} from './ListHeader';
import {UIList} from '@/screens/MessageScreen/component/List/UIList';
import {useNetworkChange} from '@/screens/MessageScreen/hooks';

interface Props {
  channelId: string;
  contentContainerStyle?: ViewStyle;
  isPreview?: boolean;
}
export const MessageListRef = createRef<FlatList<string>>();

export const MessagesList = memo(function MessagesList(props: Props) {
  const {channelId, isPreview} = props;
  const lastMessageId = useRef('0');
  const topicId = useActiveTopicId();
  const messages = useMessagesByQuery(channelId);
  // const isConnected = useSocketIsConnected();
  const isFirstLoaded = useRef(false);
  // const refLoadingNew = useRef(false);
  const loadMoreable = useRef(true);
  const prevMessageLength = useRef(0);

  // const [isShowBtnDown, setIsShowBtnDown] = useState(false);

  // useAutoSeensAndRead(messages, channelId);

  const loadingPrev = useSharedValue(false);
  const [{error: errorPrev}, fetchPrevMessage] = useAsyncFn(async () => {
    loadingPrev.value = true;
    const lastMessage = getMessages(lastMessageId.current);
    if (!lastMessage) {
      return {messages: [], channel: ''};
    }
    const res = await fetchPreviousMessages({
      channelId: channelId,
      token: lastMessage.id.toString(),
      // topicId: topicId,
    });
    loadingPrev.value = false;
    return res;
  }, [channelId, lastMessageId.current]);

  const loading = useSharedValue(false);
  const [, fetchMessage] = useAsyncFn(
    async (isAppStateChange?: boolean) => {
      loading.value = true;
      if (!channelId || Number(channelId) <= 0 || isNaN(Number(channelId))) {
        return undefined;
      }
      const res = await fetchMessageChannel({channelId, isAppStateChange});
      isFirstLoaded.current = true;
      loading.value = false;
      return res;
    },
    [channelId, topicId],
  );

  const onLoadData = useCallback(() => {
    if (errorPrev) return;
    if (!messages.length) return;
    if (!loadMoreable.current) return;

    const _lastMessageId = messages[messages.length - 1];
    lastMessageId.current = _lastMessageId.toString() || '0';

    fetchPrevMessage().then(res => {
      loadMoreable.current =
        !!res?.messages &&
        res.messages.length > 0 &&
        res.messages.length >= prevMessageLength.current;
      prevMessageLength.current = res?.messages.length || 0;
    });
  }, [
    messages,
    loadingPrev,
    errorPrev,
    channelId,
    loadMoreable.current,
    prevMessageLength.current,
  ]);

  const onResetMessage = useCallback(() => {
    loadMoreable.current = true;
    prevMessageLength.current = 0;
  }, []);

  useEffect(() => {
    fetchMessage().then();
  }, [channelId, topicId]);

  const data = useMemo(() => {
    return messages.map(
      (message, index) => `${message}___${messages[index + 1] || ''}`,
    );
  }, [messages]);

  useNetworkChange(() => fetchMessage(true).then());

  const renderHeader = useCallback(() => {
    return <ListHeader isPreview={isPreview} channelId={channelId} />;
  }, [isPreview, channelId]);

  return (
    <View style={styles.container}>
      <UIList
        //@ts-ignore
        ref={MessageListRef}
        style={styles.list}
        data={data}
        ListHeaderComponent={renderHeader}
        loading={loading}
        onEndReached={onLoadData}
        loadingMore={loadingPrev}
        channelId={channelId}
        onResetMessage={onResetMessage}
      />
    </View>
  );
});

const styles = StyleSheet.create({
  list: {
    paddingBottom: 12,
  },
  container: {
    flex: 1,
  },
});
