import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {ScrollView, ScrollViewProps} from 'react-native';
import {IC_SEARCH} from '@/assets';
import {styled, useAsyncFn} from '@true/core';
import {requestGetGif} from './gif/functions';
import FastImage from 'react-native-fast-image';
import {ActivityIndicatorPrimary} from './BuzzComponent';
import {getBottomSpace} from 'react-native-iphone-x-helper';
import {openGifSearchScreen} from './utils';
import {BottomSheetFlatList, BottomSheetFooter} from '@gorhom/bottom-sheet';
import Animated, {SharedValue} from 'react-native-reanimated';

const PRODUCT_ITEM_OFFSET = 5;

export const SBottomFooterView = styled(Animated.View)`
  align-items: center;
  height: 0;
  justify-content: flex-end;
`;

const Container = styled.View`
  flex: 1;
`;

const Header = styled.View`
  height: ${44 + getBottomSpace()}px;
  width: 100%;
  flex-direction: row;
  align-items: center;
  padding-bottom: ${getBottomSpace()};
  background-color: ${p => p.theme.backgroundColor};
`;

const DividerVer = styled.View`
  width: 1px;
  height: 60%;
  background-color: ${p => p.theme.neutral8};
  margin-left: 12px;
`;

const IconSearch = styled.Image`
  width: 24px;
  height: 24px;
  tint-color: ${p => p.theme.neutral3};
`;

const BtnSearch = styled.TouchableOpacity`
  height: 100%;
  align-items: center;
  justify-content: center;
  margin-left: 12px;
`;

const BtnTab = styled.TouchableOpacity`
  height: 100%;
  align-items: center;
  justify-content: center;
  margin: 0 12px;
`;

const ViewTab = styled.View`
  height: 70%;
  padding: 0 6px;
  align-items: center;
  justify-content: center;
  padding-top: 4px;
`;
const TextTab = styled.Text<{active?: boolean}>`
  font-size: 16px;
  color: ${p => (p.active ? '#007AFF' : p.theme.neutral3)};
`;

const Divider = styled.View`
  width: 100%;
  height: 2px;
  border-radius: 1px;
  background-color: #007aff;
`;

const ContentContainer = styled.View`
  flex: 1;
`;

const ContentContainerCenter = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;
const dataTab = ['happy', 'funny', 'love', 'angry', 'sad', 'boring', 'haha'];

const textSearch: {[id: string]: string} = {
  happy: 'Happy',
  funny: 'Funny',
  love: 'Love',
  angry: 'Angry',
  sad: 'Sad',
  boring: 'Boring',
  haha: 'Haha',
};

const ItemContainer = styled.TouchableOpacity.attrs({
  activeOpacity: 0.85,
})<{width: number}>`
  overflow: hidden;
  width: ${p => p.width}px;
  height: ${p => p.width}px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

const ItemImage = styled(FastImage)<{width: number}>`
  width: ${p => p.width - PRODUCT_ITEM_OFFSET}px;
  height: ${p => p.width - PRODUCT_ITEM_OFFSET}px;
  background-color: ${p => p.theme.neutral8};
`;

interface Props {
  data: any;
  itemWidth: number;
  onPress: (gif: string) => void;
}

const Item = memo((props: Props) => {
  const {data, itemWidth, onPress} = props;

  const onSend = useCallback(() => {
    onPress(data?.url);
  }, [data, onPress]);

  return (
    <ItemContainer onPress={onSend} width={itemWidth}>
      <ItemImage
        source={{uri: data?.preview_gif || ''}}
        resizeMode={'cover'}
        width={itemWidth}
      />
    </ItemContainer>
  );
});

const Page = styled.ScrollView.attrs(
  (): Partial<ScrollViewProps> => ({
    contentContainerStyle: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-around',
      flexGrow: 1,
      flexShrink: 0,
    },
  }),
)``;

export interface GifScreenProps {
  onGifPress: (gif: string) => void;
  animatedBottomFooter: SharedValue<number>;
}

export const GifScreen = memo(function GifScreen({
  onGifPress,
  animatedBottomFooter,
}: GifScreenProps) {
  const [windowWidth, setWindowWidth] = useState(0);

  const itemWidth = useMemo(() => {
    if (!windowWidth) {
      return 0;
    }
    if (windowWidth > 440) {
      return windowWidth / 8;
    }
    return windowWidth / 4;
  }, [windowWidth]);

  const [params, setParams] = useState({
    offset: 0,
    currentTab: dataTab[0],
  });

  const onLayout = useCallback((event: any) => {
    const {width} = event.nativeEvent.layout;
    setWindowWidth(width);
  }, []);

  const [dataProvider, setDataProvider] = useState<{url: string}[]>([]);

  const [{loading}, getData] = useAsyncFn(async () => {
    const res = await requestGetGif({
      offset: params.offset,
      q: params.currentTab,
    });
    setDataProvider(res);
    return res;
  }, [params, dataProvider]);

  useEffect(() => {
    if (!params.currentTab) {
      return;
    }
    if (params.offset === 0) {
      setDataProvider([]);
    }
    getData();
  }, [params]);

  const onSearchGif = useCallback(() => {
    openGifSearchScreen({
      onSend: (value: string) => {
        onGifPress(value);
      },
    });
  }, [onGifPress]);

  return (
    <>
      <Container onLayout={onLayout}>
        <ContentContainer>
          {loading && !dataProvider.length ? (
            <ContentContainerCenter>
              <ActivityIndicatorPrimary />
            </ContentContainerCenter>
          ) : (
            <BottomSheetFlatList
              data={dataProvider}
              renderItem={({item}) => (
                <Item onPress={onGifPress} itemWidth={itemWidth} data={item} />
              )}
              numColumns={4}
              ListFooterComponent={<Header />}
            />
          )}
        </ContentContainer>
      </Container>
      <BottomSheetFooter animatedFooterPosition={animatedBottomFooter}>
        <SBottomFooterView>
          <BottomGifBar
            onSearchGif={onSearchGif}
            dataTab={dataTab}
            setParams={setParams}
            params={params}
            textSearch={textSearch}
          />
        </SBottomFooterView>
      </BottomSheetFooter>
    </>
  );
});

interface BProps {
  onSearchGif: () => void;
  dataTab: string[];
  setParams: React.Dispatch<any>;
  params: any;
  textSearch: {[p: string]: string};
}

const BottomGifBar = memo((props: BProps) => {
  const {onSearchGif, textSearch, setParams, params, dataTab} = props;

  return (
    <Header>
      <BtnSearch onPress={onSearchGif}>
        <IconSearch source={IC_SEARCH} />
      </BtnSearch>
      <DividerVer />
      <ScrollView
        style={{flex: 1}}
        horizontal
        showsHorizontalScrollIndicator={false}>
        {dataTab.map(item => {
          return (
            <BtnTab
              onPress={() => {
                setParams({
                  offset: 0,
                  currentTab: item,
                });
              }}>
              <ViewTab>
                <TextTab active={item === params.currentTab}>
                  {textSearch[item] || ''}
                </TextTab>
              </ViewTab>
              {/*{params.currentTab === item ? <Divider /> : null}*/}
            </BtnTab>
          );
        })}
      </ScrollView>
    </Header>
  );
});
