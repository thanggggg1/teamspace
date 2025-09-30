import {
  PreviewCommentList,
  ScreenWrapper,
  UIButton,
  UIFlashList,
  UIText,
} from '@true/ui';
import React, {
  createRef,
  memo,
  useCallback,
  useEffect,
  useRef,
  useState,
} from 'react';
import {styled, useAsyncFn, useTheme} from '@true/core';
import {PostThumbnail} from '@inside/components/PostThumbnail';
import {
  requestLoadMoreUpdates,
  requestUpdatePosts,
} from '@inside/store/updates/function';
import {useUpdatesByQuery} from '@inside/store/updates';
import {FlashList} from '@shopify/flash-list';
import {PinnedUpdates} from '@inside/screens/HomeScreen/PinnedUpdates';
import {UpdateSkeleton} from '@inside/components/SkeletonPlaceholder/UpdateSkeleton';
import {navigateToSearchScreen, openSelectTypePostScreen} from '@inside/utils';
import {useTokenUpdate} from '@inside/zustand/TokenUpdate';
import {FlexCenter, sleep} from '@inside/utils/helper';
import LoadingPreviousPost from '@inside/components/LoadingPreviousPost';
import {HomeHeader} from '@inside/screens/HomeScreen/HomeHeader';
import Animated, {
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {Icons} from '@true/asset';
import {EOrderUpdate} from '@inside/store/updates/type';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import OrderUpdateBottomSheet from '@inside/components/BottomSheets/OrderUpdate';
import {RefreshControl, TouchableOpacity} from 'react-native';
import {
  requestAllChannels,
  requestJoinedChannels,
} from '@inside/store/channels/function';
import {requestSettingApp} from '@inside/store/settings/function';
import {useNavigation} from '@react-navigation/native';
import {requestNews} from '@inside/store/news/function';

export const homeScreenRef = createRef<FlashList<any>>();

const HomeScreen = memo(function HomeScreen() {
  const listUpdates = useUpdatesByQuery('all');
  const listPinnedUpdates = useUpdatesByQuery('pinned');
  const ptoken = useTokenUpdate();
  const [order, setOrder] = useState(EOrderUpdate.UPDATE);
  const orderUpdateRef = useRef<BottomSheetModal>(null);
  const commentListRef = useRef<PreviewCommentList>(null);
  const offsetY = useSharedValue(0);
  const theme = useTheme();
  const [{loading}, refreshHome] = useAsyncFn(async () => {
    await requestUpdatePosts({order});
  }, []);

  const animatedSpacingStyle = useAnimatedStyle(
    () => ({
      backgroundColor: offsetY.value < 0 ? 'transparent' : theme.primaryColor,
    }),
    [theme],
  );
  const onChangeOrderUpdate = useCallback(() => {
    orderUpdateRef.current?.present();
  }, []);

  const renderItem = useCallback(({item}: any) => {
    return <PostThumbnail isInFeed={true} id={item} ref={commentListRef} />;
  }, []);

  const renderHeader = useCallback(() => {
    return (
      <SHeaderFlatList>
        <SBlankView style={animatedSpacingStyle} />
        {listPinnedUpdates && listPinnedUpdates.length > 0 ? (
          <PinnedUpdates listIds={listPinnedUpdates} />
        ) : null}
        <SContentContainer onPress={onChangeOrderUpdate}>
          <FlexCenter>
            <STextHeader>
              {order === EOrderUpdate.UPDATE
                ? 'Recently updated'
                : 'Recently created'}
            </STextHeader>
            <UIButton source={Icons.Outlined.CHEVRON_DOWN_SMALL} />
          </FlexCenter>
        </SContentContainer>
      </SHeaderFlatList>
    );
  }, [animatedSpacingStyle, listPinnedUpdates, onChangeOrderUpdate, order]);

  const [{loading: loadingPrev, error: errorPrev}, loadMoreMessage] =
    useAsyncFn(async () => {
      await requestLoadMoreUpdates({ptoken});
      await sleep(0.5);
      return [];
    }, [listUpdates.length, ptoken]);

  const renderFooter = useCallback(() => {
    return (
      <LoadingPreviousPost
        isEmpty={listUpdates.length === 0}
        isLoading={loadingPrev}
        error={errorPrev}
        onPressRetry={loadMoreMessage}
      />
    );
  }, [listUpdates.length, loadingPrev, errorPrev, loadMoreMessage]);

  const onLoadData = useCallback(
    async (isRefreshing: boolean, isLoadMore: boolean) => {
      if (isLoadMore) {
        await loadMoreMessage();
      }
    },
    [loadMoreMessage],
  );

  const onScroll = useAnimatedScrollHandler(event => {
    offsetY.value = event.contentOffset.y;
  });

  useEffect(() => {
    // first load
    requestNews().then();
    requestSettingApp().then();
    requestAllChannels().then();
    requestJoinedChannels().then();
    requestUpdatePosts({order: EOrderUpdate.UPDATE}).then();
  }, []);

  const navigation = useNavigation();

  return (
    <ScreenWrapper isGrey={true}>
      <HomeHeader
        onSearch={() => {
          navigateToSearchScreen({
            isFilter: false,
          });
        }}
        onPress={openSelectTypePostScreen}
        animatedOffsetY={offsetY}
        onLeftPress={() => {
          // @ts-ignore
          navigation.openDrawer();
        }}
      />
      <UIFlashList
        data={listUpdates}
        extraData={listUpdates}
        renderItem={renderItem}
        refreshable
        refreshControl={
          <RefreshControl
            refreshing={loading}
            onRefresh={refreshHome}
            progressViewOffset={44 + 20}
          />
        }
        onEndReachedThreshold={1}
        ListHeaderComponent={renderHeader}
        ListEmptyComponent={<UpdateSkeleton />}
        scrollEventThrottle={16}
        estimatedItemSize={590}
        removeClippedSubviews={true}
        // onEndReached={onEndReached}
        ListFooterComponent={renderFooter}
        onLoadData={onLoadData}
        loadingMore={loadingPrev}
        loadMorable
        onScroll={onScroll}
        keyExtractor={item => item.toString()}
        style={{
          flex: 1,
          overflow: 'scroll',
        }}
        drawDistance={300}
        viewabilityConfig={{
          waitForInteraction: true,
          itemVisiblePercentThreshold: 50,
          minimumViewTime: 1000,
        }}
      />
      <OrderUpdateBottomSheet
        ref={orderUpdateRef}
        setOrder={setOrder}
        refreshHome={refreshHome}
      />
    </ScreenWrapper>
  );
});
export default HomeScreen;

const SHeaderFlatList = styled.View``;

const SBlankView = styled(Animated.View)`
  background-color: ${p => 'transparent' || p.theme.primaryColor};
  width: 100%;
  height: 48px;
`;

const STextHeader = styled(UIText.HeaderMedium)`
  color: ${p => p.theme.neutral1};
`;

const SContentContainer = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
  padding: 12px 16px;
`;
