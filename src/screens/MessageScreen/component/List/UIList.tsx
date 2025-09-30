import React, {
  memo,
  RefObject,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  FlatList,
  FlatListProps,
  NativeScrollEvent,
  NativeSyntheticEvent,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import {Colors, memoForwardRef, styled, useMounted} from '@true/core';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import ProgressBar from '@/components/ProgressBar';
import {ButtonScrollDown} from '@/screens/MessageScreen/component/List/ButtonScrollDown';
import {useKeyboardAvoidingView} from '@true/ui';
import {TopInsetTagUserView} from '@/screens/MessageScreen/provider';
import {IMessage, setMessagesQuery, useMessages} from '@/store/messages';
import MessageContent from '@/components/Message/MessageContent';
import {reanimatedSpring} from '@/utils';
import {useAppProvider} from '@/contexts/AppContext';

interface Props extends Omit<FlatListProps<string>, 'renderItem'> {
  loading: SharedValue<boolean>;
  loadingMore: SharedValue<boolean>;
  channelId: string;
  onResetMessage?: () => void;
}

const timing = (value: number) => {
  'worklet';
  return withTiming(value, {duration: 200});
};

const RawMessage = memo(function RawMessage({
  item,
  index,
}: {
  item: string;
  index: number;
}) {
  const [current, prev] = useMemo(() => {
    return item.split('___');
  }, [item]);

  const message = useMessages(current);
  const prevMessage = useMessages(prev);

  return (
    <AnimatedItem message={message} index={index}>
      <MessageContent
        message={message}
        previousMessage={prevMessage}
        position={undefined}
        longPressable={true}
      />
    </AnimatedItem>
  );
});

const renderItem = (params: {item: string; index: number}) => {
  if (!params.item) return null;
  return <RawMessage key={keyExtract(params.item)} {...params} />;
};

/** Item cannot rerender as usually,
 * solve: use context (constate, useContext, ...)
 * to set data of each item */
// @ts-ignore
export const UIList = memoForwardRef(function UIList(
  {
    data,
    loading,
    loadingMore,
    channelId,
    ListEmptyComponent,
    ListFooterComponent,
    scrollEventThrottle,
    onEndReached,
    onResetMessage,
    ...rest
  }: Props,
  ref: RefObject<FlatList<string>>,
) {
  const btnDownVisible = useSharedValue(false);

  const _onEndReached = useCallback(() => {
    if (loadingMore.value) return;
    onEndReached?.({distanceFromEnd: 0});
  }, [onEndReached, loadingMore.value]);

  const loadingMoreStyle = useAnimatedStyle(
    () => ({
      // height: loadingMore.value ? timing(50) : timing(0),
      opacity: loadingMore.value ? timing(1) : timing(0),
    }),
    [],
  );

  const loadingStyle = useAnimatedStyle(() => {
    return {
      opacity: loading.value ? timing(1) : timing(0),
    };
  }, []);

  /* -- button down -- */
  const onMomentumScrollEnd = useCallback((e: any) => {
    btnDownVisible.value = e?.nativeEvent?.contentOffset?.y > 1000;
  }, []);

  const onPressScrollEnd = useCallback(() => {
    btnDownVisible.value = false;
  }, []);

  const btnDownStyle = useAnimatedStyle(
    () => ({
      opacity: btnDownVisible.value ? timing(1) : timing(0),
    }),
    [],
  );

  const btnDownProps = useAnimatedStyle(
    () => ({
      pointerEvents: btnDownVisible.value ? 'auto' : 'none',
    }),
    [],
  );

  const {bottomHeight} = useKeyboardAvoidingView();
  const animatedKeyboardStyle = useAnimatedStyle(
    () => ({
      height: bottomHeight.value,
    }),
    [],
  );

  const renderFooter = useCallback(() => {
    return (
      <>
        <Animated.View style={animatedKeyboardStyle} />
        <Animated.View style={[styles.footerView, loadingMoreStyle]}>
          <SActivityIndicator />
        </Animated.View>
      </>
    );
  }, []);

  const {scrollOffset} = useAppProvider();

  /* limit data when scroll on bottom */
  const [isLimitData, setIsLimitData] = useState(true);

  const resetMessage = useCallback(() => {
    setMessagesQuery(prev => ({
      ...prev,
      [channelId]: prev?.[channelId]?.slice(0, 40) || [],
    }));
    setIsLimitData(true);
    onResetMessage?.();
  }, [channelId, onResetMessage]);

  const onScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      scrollOffset.value = event.nativeEvent.contentOffset.y;
      if (!isLimitData && event.nativeEvent.contentOffset.y < 100) {
        resetMessage();
      }

      if (isLimitData && event.nativeEvent.contentOffset.y >= 100) {
        setIsLimitData(false);
      }
    },
    [isLimitData, resetMessage],
  );

  const mounted = useMounted(1, Platform.OS !== 'android');

  useEffect(() => {
    return () => {
      scrollOffset.value = 0;
      setMessagesQuery(prev => ({
        ...prev,
        [channelId]: prev?.[channelId]?.slice(0, 40) || [],
      }));
    };
  }, []);

  return (
    <View style={styles.container}>
      <TopInsetTagUserView />
      {/*{data?.length === 0 ? (*/}
      <ViewLoading style={loadingStyle}>
        <ProgressBar
          indeterminate
          backgroundColor="#007AFF"
          trackColor={'transparent'}
        />
      </ViewLoading>
      {/*) : null}*/}
      {mounted ? (
        <FlatList
          {...rest}
          onScroll={onScroll}
          onEndReachedThreshold={1}
          keyExtractor={keyExtract}
          ListFooterComponent={renderFooter}
          ref={ref as any}
          /* keep position scroll when read messages */
          maintainVisibleContentPosition={
            !isLimitData
              ? {
                  minIndexForVisible: 0,
                }
              : undefined
          }
          // renderScrollComponent={ScrollView}
          data={data}
          extraData={data}
          onEndReached={_onEndReached}
          onMomentumScrollEnd={onMomentumScrollEnd}
          keyboardShouldPersistTaps={'always'}
          renderItem={renderItem}
          showsVerticalScrollIndicator={false}
          inverted={true}
          // estimatedItemSize={60}
          initialNumToRender={40}
          maxToRenderPerBatch={40}
          removeClippedSubviews={true}
          disableVirtualization={true}
        />
      ) : null}
      <Animated.View style={btnDownStyle} animatedProps={btnDownProps}>
        <ButtonScrollDown onPress={onPressScrollEnd} />
      </Animated.View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
    overflow: 'hidden',
  },
  list: {
    flex: 1,
    width: '100%',
  },
  footerView: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    // height: 0,
  },
  noMoreCommentText: {
    fontSize: 12,
    color: Colors.neutral6,
  },
  footerRetry: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerRetryText: {
    fontSize: 12,
    color: Colors.neutral6,
  },
});

const ViewLoading = styled(Animated.View)`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  z-index: 99999;
`;

const SActivityIndicator = styled.ActivityIndicator.attrs(p => ({
  color: p.theme.neutral2,
}))`
  margin: 12px 0;
  //margin-top: 50px;
`;

interface ItemProps {
  message?: IMessage;
  index: number;
  children: any;
}

const AnimatedItem = memo(({children, message, index}: ItemProps) => {
  const height = useSharedValue(0);

  const {scrollOffset} = useAppProvider();

  const isAnimated = useMemo(
    () =>
      message?.isAnimating ||
      message?.id?.split('___')?.[0]?.startsWith('cached'),
    [index, message?.id, message?.isAnimating],
  );

  const style = useAnimatedStyle(() => {
    return {
      height:
        scrollOffset.value < 100 ? reanimatedSpring(height.value) : undefined,
    };
  }, []);

  const onLayout = useCallback((e: any) => {
    ((h: number) => {
      'worklet';
      height.value = Math.round(h);
    })(e.nativeEvent.layout.height);
  }, []);

  if (!isAnimated) return <View>{children}</View>;

  return (
    <SView style={style}>
      <View style={{overflow: 'scroll'}} onLayout={onLayout}>
        {children}
      </View>
    </SView>
  );
});

const SView = styled(Animated.View)`
  overflow: scroll;
`;

const keyExtract = (item: any, _?: number) => item?.split('___')?.[0];
