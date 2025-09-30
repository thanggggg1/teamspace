import React, {memo, useCallback, useEffect, useMemo, useState} from 'react';
import {styled} from '@true/core';
import {ScrollViewProps} from 'react-native';
import FastImage from 'react-native-fast-image';

export const ActivityIndicatorPrimary = styled.ActivityIndicator.attrs(
  props => ({
    color: props.theme.primaryColor,
  }),
)``;

const PRODUCT_ITEM_OFFSET = 5;

const Container = styled.View`
  flex: 1;
`;

const ContentContainer = styled.View`
  flex: 1;
`;

const ContentContainerCenter = styled.View`
  flex: 1;
  align-items: center;
  justify-content: center;
`;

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
  onPress: (url: string) => void;
}

const Item = memo((props: Props) => {
  const {data, itemWidth, onPress} = props;

  const onSend = useCallback(() => {
    onPress(data?.url);
  }, [data, onPress]);
  return (
    <ItemContainer onPress={onSend} width={itemWidth}>
      <ItemImage
        width={itemWidth}
        source={{uri: data?.url || ''}}
        resizeMode={'cover'}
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

export interface BuzzProps {
  onBuzzPress: (url: string) => void;
}

export const BuzzComponent = memo(function BuzzComponent({
  onBuzzPress,
}: BuzzProps) {
  const [windowWidth, setWindowWidth] = useState(0);
  const [dataProvider, setDataProvider] = useState<{url: string}[]>([]);

  const itemWidth = useMemo(() => {
    if (!windowWidth) {
      return 0;
    }
    if (windowWidth > 440) {
      return windowWidth / 8;
    }
    return windowWidth / 4;
  }, [windowWidth]);

  useEffect(() => {
    setDataProvider([
      {
        url: 'https://media.giphy.com/media/8xIQxngAkCzrLAycAr/giphy.gif',
      },
      {
        url: 'https://media.giphy.com/media/Xj3mFDuup3AldD7QPb/giphy.gif',
      },
      {
        url: 'https://media.giphy.com/media/KOTgMzJXVGbRzLmgq5/giphy.gif',
      },
      {
        url: 'https://media.giphy.com/media/l2M4NuidMWdtSkY8s8/giphy.gif',
      },
      {
        url: 'https://media.giphy.com/media/ic06QiFbJMxGY0Fshb/giphy.gif',
      },
      {
        url: 'https://media3.giphy.com/media/3ktRDeUoNnT8mbB94R/giphy.gif',
      },
      {
        url: 'https://media.giphy.com/media/v8MLjsFkArplvk6KEP/giphy.gif',
      },
      {
        url: 'https://media3.giphy.com/media/Uyz0gPDIxKOFQFK7hQ/giphy.gif',
      },
    ]);
  }, []);

  const onLayout = useCallback((event: any) => {
    const {width} = event.nativeEvent.layout;
    setWindowWidth(width);
  }, []);

  return (
    <Container onLayout={onLayout}>
      <ContentContainer>
        {!dataProvider.length ? (
          <ContentContainerCenter>
            <ActivityIndicatorPrimary />
          </ContentContainerCenter>
        ) : (
          <Page>
            {itemWidth > 0 &&
              dataProvider.map((item, index) => (
                <Item
                  onPress={onBuzzPress}
                  itemWidth={itemWidth}
                  data={item}
                  key={item.url + index}
                />
              ))}
          </Page>
        )}
      </ContentContainer>
    </Container>
  );
});
