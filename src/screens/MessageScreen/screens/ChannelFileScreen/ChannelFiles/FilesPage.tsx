import React, {
  memo,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import moment from 'moment';
import {Dimensions, SectionBase, SectionList, View} from 'react-native';
import {
  decodeHtml,
  translate,
  useLatest,
  useUser,
  Fonts,
  styledValue,
  styled,
  useTheme,
  useAsyncFn,
} from '@true/core';
import {FileActionsSheet} from './FileActionsSheet';
import {useLoadMore} from './useLoadMore';
import FastImage from 'react-native-fast-image';
import {FILE_FORMAT, IC_FILE_IMG} from '@/assets';
import MoreVertIcon from './MoreVertIcon';
import {fetchChannelFiles} from '@/store/messages/functions';
import {openPhotoViewScreen} from '@true/ui';
import {EmptyMessages} from '@/components/EmptyMessage';
import {BottomSheetModal} from '@gorhom/bottom-sheet';
import {AnimatedBottomSpace, BaseRefreshControl} from '@true/ui';
import {LoadingView} from '@/screens/MessageScreen/screens/ChannelFileScreen/ChannelFiles/ImagesPage';

const BtnMore = styled.TouchableOpacity`
  width: 40px;
  height: 40px;
  align-items: flex-end;
  justify-content: center;
`;

const keyExtractor = (item: any) => `${item?.id || item}`;

const renderSectionHeader = (section: any) => {
  return <SectionHeader text={section.section.date} />;
};

export const FilesPage = memo(function FilesPage({
  channelId,
}: {
  channelId: string;
}) {
  const [lastId, setLastId] = useState('0');
  const latestLastId = useLatest(lastId);
  const [files, setFiles] = useState<any>([]);
  const [keyword, setKeyword] = useState('');

  const onRequestFn = useCallback(
    async (lastId?: string) => {
      const files = await fetchChannelFiles({
        channelId,
        lastId: lastId || '0',
        q: keyword,
      });

      setFiles((_files: any) => {
        if (lastId) {
          return require('lodash/uniqBy')([..._files, ...files], 'id');
        }

        return files;
      });
      setLastId(files[files.length - 1]?.id || '0');
    },
    [channelId, keyword],
  );

  const [{loading: refreshing}, refresh] = useAsyncFn(onRequestFn);
  const [{loading}, onFirstLoad] = useAsyncFn(onRequestFn);
  const [{loading: loadingMore}, onLoadMore] = useAsyncFn(onRequestFn);

  useEffect(() => {
    onFirstLoad().then();
  }, [keyword]);

  const requestNextPage = useCallback(async () => {
    await onLoadMore(latestLastId.current);
  }, []);

  const onDelete = useCallback(
    (_index: number) => {
      const _files = [...files];
      _files.splice(_index, 1);
      setFiles(_files);
    },
    [files],
  );

  const renderItem = useCallback(
    ({item, index}: {item: any; index: number}) => {
      return <Item file={item} onDelete={onDelete} index={index} />;
    },
    [onDelete],
  );

  const sections = useMemo(() => {
    const output: any = {};
    files.forEach((file: any) => {
      const since = moment(file?.since, 'X').format('DD/MM/YYYY');
      if (!output[since]) output[since] = {date: since, data: []};
      output[since].data.push(file);
    });

    return Object.values(output);
  }, [files]);

  const listProps = useLoadMore(requestNextPage);

  return (
    <View style={{flex: 1}}>
      {loading ? <LoadingView /> : null}
      <SectionList
        sections={sections as SectionBase<any, any>[]}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        renderSectionHeader={renderSectionHeader}
        stickySectionHeadersEnabled={false}
        refreshControl={
          <BaseRefreshControl refreshing={refreshing} onRefresh={refresh} />
        }
        initialNumToRender={Math.ceil(Dimensions.get('window').height / 50)}
        ListEmptyComponent={
          loading ? null : (
            <EmptyMessages
              image={require('@/assets/empty/no-documents.png')}
              title={translate('No documents found')}
            />
          )
        }
        ListFooterComponent={<AnimatedBottomSpace />}
        {...listProps}
      />
    </View>
  );
});

const Item = memo(function Item({
  file,
  index,
  onDelete,
}: {
  file: any;
  index: number;
  onDelete: (index: number) => void;
}) {
  const theme = useTheme();
  const bottomSheetRef = useRef<BottomSheetModal>(null);
  const show = useCallback(() => bottomSheetRef.current?.present(), []);

  const user = useUser(file?.user?.id);

  const subtitle = useMemo(() => {
    const output: string[] = [];
    if (user) output.push(user.name);
    output.push(moment(file?.since as string, 'X').format('HH:mm:ss'));
    return output.join(' · ');
  }, [user, file]);

  const title = decodeHtml(file.name);

  const extFile = useMemo(() => {
    if (!file) {
      return FILE_FORMAT['default'];
    }

    const exts = (file?.name || '').split('.');
    const ext = exts[exts.length - 1] || '';
    // @ts-ignore
    return FILE_FORMAT[ext] || FILE_FORMAT['default'];
  }, [file]);

  const leftItem = useMemo(() => {
    if (file.image == 1) {
      return (
        <ViewIconLeft>
          <SmallPhoto source={IC_FILE_IMG} />
        </ViewIconLeft>
      );
    }

    return (
      <ViewIconLeft>
        <SmallPhoto source={extFile} />
      </ViewIconLeft>
    );
  }, [file, theme, extFile]);

  const onPhotoPress = useCallback(() => {
    openPhotoViewScreen({
      images: [file.url || file.download],
      initialIndex: 0,
    });
  }, [file]);

  const onDeleteCB = useCallback(() => {
    onDelete && onDelete(index);
  }, [onDelete, index]);

  return (
    <ItemContainer
      onLongPress={show}
      onPress={file.image == 1 ? onPhotoPress : show}>
      {leftItem}
      <ItemFlex>
        <Center>
          <Title numberOfLines={2}>{title}</Title>
          <Subtitle>{subtitle}</Subtitle>
        </Center>
        <Right>
          <BtnMore onPress={show}>
            <MoreVertIcon />
          </BtnMore>
        </Right>
      </ItemFlex>
      <FileActionsSheet
        file={file}
        ref={bottomSheetRef}
        onDelete={onDeleteCB}
      />
    </ItemContainer>
  );
});

const ItemContainer = styled.TouchableOpacity`
  flex-direction: row;
  padding: 0 0 0 16px;
  margin-top: 12px;
`;

const ItemFlex = styled.View`
  flex-direction: row;
  flex: 1;
  border-bottom-width: 1px;
  border-bottom-color: ${styledValue.neutral5}70;
`;
const Center = styled.View`
  flex: 1;
  padding: 6px 0;
`;

const Right = styled.View`
  width: 60px;
  height: 35px;
  align-items: center;
  justify-content: flex-end;
  flex-direction: row;
  padding-right: 12px;
`;

const Title = styled.Text`
  font-size: 16px;
  line-height: 20px;
  color: ${p => p.theme.neutral1};
`;

const Subtitle = styled.Text`
  font-size: 13px;
  line-height: 20px;
  color: ${p => p.theme.neutral3};
  margin-top: 2px;
`;
const ViewIconLeft = styled.View`
  height: 50px;
  width: 50px;
  align-items: flex-start;
  justify-content: center;
`;

const SmallPhoto = styled(FastImage)`
  width: 40px;
  height: 40px;
  align-items: center;
  justify-content: center;
`;

export const SectionHeader = ({text}: {text: string}) => {
  return (
    <SectionHeaderWrapper>
      <SectionHeaderText>{text}</SectionHeaderText>
    </SectionHeaderWrapper>
  );
};

const SectionHeaderWrapper = styled.View`
  width: ${() => Dimensions.get('window').width}px;
  height: 44px;
`;
const SectionHeaderText = styled.Text`
  font-size: 16px;
  color: ${p => p.theme.neutral1};
  line-height: 44px;
  padding: 0 16px;
  font-family: ${Fonts.Bold};
  flex: 1;
`;
