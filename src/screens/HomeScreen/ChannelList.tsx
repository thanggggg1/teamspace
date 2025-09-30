import React, {memo, useCallback} from 'react';
import {AnimatedBottomSpace, BaseRefreshControl} from '@true/ui';
import {ChannelItem} from '@/screens/HomeScreen/ChannelItem';
import {ActivityIndicator, View} from 'react-native';
import {Fonts, styled, useAsyncFn} from '@true/core';
import {requestChannels} from '@/store/channels/functions';
import {getChannels, useChannelsByQuery} from '@/store/channels';
import {FlashList} from '@shopify/flash-list';
import {EmptySearchChannel} from '@/screens/HomeScreen/screens/EmptySearchChannel';

interface Props {
  setData: (prev: (string | number)[]) => (string | number)[];
  isSearch?: boolean;
  // index: number;
  // current: SharedValue<number>;
}

export const ChannelList = memo((props: Props) => {
  // const {index, current} = props;
  // const [mounted, _setMounted] = useState(false);

  // const setMounted = useCallback((value: boolean) => {
  //   _setMounted(value);
  // }, []);
  //
  // useAnimatedReaction(
  //   () => current.value,
  //   _current => {
  //     if (!mounted && index == _current) runOnJS(setMounted)(true);
  //   },
  //   [current],
  // );

  return <Render {...props} />;
});

const Render = memo(({setData, isSearch}: Props) => {
  const [{loading}, loadFirst] = useAsyncFn(requestChannels);
  const [{loading: refreshing}, refresh] = useAsyncFn(requestChannels);

  // useEffect(() => {
  //   loadFirst().then();
  // }, []);

  const channels = useChannelsByQuery('all');

  const renderItem = useCallback(
    ({item}: any) => {
      // if (!getChannels(item)?.id) return null;
      return <ChannelItem isInSearch={isSearch} id={item} />;
    },
    [isSearch],
  );

  return (
    <SContainer>
      {loading && !channels.length ? (
        <SLoadingView>
          <ActivityIndicator />
        </SLoadingView>
      ) : null}
      {isSearch && setData(channels).length ? (
        <SResultView>
          <SResultText>{setData(channels).length} result(s)</SResultText>
        </SResultView>
      ) : null}
      <FlashList
        estimatedItemSize={50}
        keyboardShouldPersistTaps={'handled'}
        keyboardDismissMode={'on-drag'}
        refreshControl={
          <BaseRefreshControl refreshing={refreshing} onRefresh={refresh} />
        }
        data={setData(channels)}
        renderItem={renderItem}
        ListFooterComponent={<AnimatedBottomSpace />}
        ListEmptyComponent={
          <View style={{marginTop: 200}}>
            <EmptySearchChannel />
          </View>
        }
      />
    </SContainer>
  );
});

const SContainer = styled.View`
  flex: 1;
`;

const SLoadingView = styled.View`
  position: absolute;
  z-index: 1;
`;
const SResultView = styled.View`
  padding: 8px 16px;
`;
const SResultText = styled.Text`
  color: ${p => p.theme.neutral1};
  font-size: 16px;
  line-height: 24px;
  font-family: ${Fonts.Medium};
`;
