import {useCallback, useRef} from 'react';

export const useLoadMore = (onLoadMore?: () => any) => {
  const ref = useRef({
    onEndReachedCalledDuringMomentum: false,
  });

  const onMomentumScrollBegin = useCallback(() => {
    ref.current.onEndReachedCalledDuringMomentum = false;
  }, []);

  const onEndReached = useCallback(() => {
    if (ref.current.onEndReachedCalledDuringMomentum) return;
    const load = onLoadMore?.();
    if (load && load.then) {
      load.then(() => {
        ref.current.onEndReachedCalledDuringMomentum = true;
      });
      return;
    }
    ref.current.onEndReachedCalledDuringMomentum = true;
  }, [onLoadMore]);

  return {onMomentumScrollBegin, onEndReached, onEndReachedThreshold: 1};
};

const isCloseToBottom = ({
  layoutMeasurement,
  contentOffset,
  contentSize,
}: any) => {
  const paddingToBottom = 20;
  return (
    layoutMeasurement.height + contentOffset.y >=
    contentSize.height - paddingToBottom
  );
};

export const useScrollViewLoadMore = (onLoadMore?: () => any) => {
  const onScroll = useCallback(
    ({nativeEvent}: any) => {
      if (isCloseToBottom(nativeEvent)) {
        onLoadMore?.();
      }
    },
    [onLoadMore],
  );
  return {
    onScroll,
    scrollEventThrottle: 400,
  };
};
