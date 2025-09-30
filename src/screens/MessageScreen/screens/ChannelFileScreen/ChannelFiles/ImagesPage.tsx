import React, {memo, useCallback, useEffect, useRef, useState} from 'react';
import {fetchChannelPhotos} from '@/store/messages/functions';
import {
  styled,
  styledValue,
  translate,
  useAsyncFn,
  useBoolean,
  wait,
} from '@true/core';
import {Dimensions, FlatList, StyleSheet} from 'react-native';
import FastImage from 'react-native-fast-image';
import {FileActionsSheet} from './FileActionsSheet';
import {EmptyMessages} from '@/components/EmptyMessage';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {AnimatedBottomSpace, BaseRefreshControl, openPhotoViewScreen} from '@true/ui';

const Container = styled.View`
  flex: 1;
`;

const ItemContainer = styled.TouchableOpacity<{width: number; height: number}>`
  width: ${p => p.width}px;
  height: ${p => p.height}px;
  padding: 4px;
`;

const ItemImage = styled(FastImage)`
  flex: 1;
  border-width: 1px;
  border-color: ${styledValue.neutral5};
  border-radius: 4px;
`;

const SActivityIndicator = styled.ActivityIndicator`
  padding: 20px 0 50px 0;
`;
const Item = ({
  item,
  openImage,
  index,
  onDelete,
}: {
  item: any;
  index: number;
  openImage: (index: number) => void;
  onDelete: (index: number) => void;
}) => {
  const windowWidth = Dimensions.get('screen').width;
  const bottomRef = useRef<BottomSheetModal>(null);

  const onOpen = useCallback(() => {
    openImage(index);
  }, [openImage]);

  const onDeleteCB = useCallback(() => {
    onDelete && onDelete(index);
  }, [index, onDelete]);

  return (
    <ItemContainer
      onLongPress={() => bottomRef.current?.present()}
      onPress={onOpen}
      width={windowWidth / 3}
      height={windowWidth / 3}>
      <ItemImage source={{uri: item.url}} />

      <FileActionsSheet file={item} ref={bottomRef} onDelete={onDeleteCB} />
    </ItemContainer>
  );
};

interface Props {
  channelId: string;
}

export const ImagesPage = memo(function ImagesPage(props: Props) {
  const {channelId} = props;
  const [files, setFiles] = useState<any[]>([]);
  const [lastId, setLastId] = useState('0');
  const [isCanLoadMore, setCanLoadMore, setCannotLoadMore] = useBoolean(true);

  const onRequestFn = useCallback(
    async (_lastId?: string) => {
      const res = await fetchChannelPhotos({
        channelId,
        lastId: _lastId || '0',
      });

      await wait(1);

      setFiles(_files => {
        if (_lastId) {
          return require('lodash/uniqBy')([..._files, ...res], 'id');
        }
        return res;
      });
      if (!res?.length) {
        setCannotLoadMore();
      } else {
        setCanLoadMore();
      }
      setLastId(res[res.length - 1]?.id || '0');
      return;
    },
    [channelId],
  );

  const [{loading}, getData] = useAsyncFn(onRequestFn);
  const [{loading: refreshing}, refresh] = useAsyncFn(onRequestFn);
  const [{loading: loadingMore}, _onLoadMore] = useAsyncFn(onRequestFn);

  const openImage = useCallback(
    (_index: number) => {
      openPhotoViewScreen({
        images: files.map(item => item.url),
        initialIndex: _index,
      });
    },
    [files],
  );

  const onDelete = useCallback(
    (_index: number) => {
      const _files = [...files];
      _files.splice(_index, 1);
      setFiles(_files);
    },
    [files],
  );

  const renderItem = useCallback(
    ({item, index}: any) => {
      return (
        <Item
          item={item}
          index={index}
          openImage={openImage}
          onDelete={onDelete}
        />
      );
    },
    [openImage, onDelete],
  );

  useEffect(() => {
    getData().then();
  }, []);

  const onLoadMore = useCallback(() => {
    if (loading || refreshing || loadingMore || !isCanLoadMore) {
      return;
    }
    _onLoadMore(lastId).then();
  }, [lastId, getData, isCanLoadMore, loading, refreshing, loadingMore]);

  return (
    <Container>
      {loading ? <LoadingView /> : null}
      <FlatList
        refreshControl={
          <BaseRefreshControl
            refreshing={!files.length && refreshing}
            onRefresh={refresh}
          />
        }
        onEndReachedThreshold={4}
        onEndReached={onLoadMore}
        numColumns={3}
        data={files}
        renderItem={renderItem}
        ListFooterComponent={
          <>
            {files?.length && loadingMore ? (
              <SActivityIndicator color={'#888888'} />
            ) : null}
            <AnimatedBottomSpace />
          </>
        }
        ListEmptyComponent={
          loading ? null : (
            <EmptyMessages
              image={require('@/assets/empty/no-images.png')}
              title={translate('No medias found')}
            />
          )
        }
      />
    </Container>
  );
});

const SView = styled.View`
  position: absolute;
  align-items: center;
  top: 30px;
  left: 0;
  right: 0;
  z-index: 99;
`;
const SLoadingView = styled.View`
  padding: 8px;
  background-color: ${p => p.theme.backgroundColor};
  border-radius: 60px;
`;

const styles = StyleSheet.create({
  shadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,

    elevation: 5,
  },
});

const SFirstActivityIndicator = styled.ActivityIndicator.attrs(p => ({
  color: p.theme.neutral1,
}))``;

export const LoadingView = memo(() => {
  return (
    <SView>
      <SLoadingView style={styles.shadow}>
        <SFirstActivityIndicator />
      </SLoadingView>
    </SView>
  );
});
