import React, {memo, useCallback, useEffect, useState} from 'react';
import {Dimensions, Keyboard, RefreshControl} from 'react-native';
import {translate, useAsyncFn} from '@true/core';
import {requestGetGif} from './gif/functions';
import {DynamicSearchBar} from './DynamicSearchBar';
import _ from 'lodash';
import FastImage from "react-native-fast-image";
import {goBack, styled, useNavigationParams} from "@true/core";
import {BottomSheetFlatList} from "@gorhom/bottom-sheet";

const {width, height} = Dimensions.get('window');
const SCREEN_WIDTH = width > height ? height : width;
// const isSmallDevice = SCREEN_WIDTH <= 380;
const numColumns = 4; // isSmallDevice ? 3 : 4;
const PRODUCT_ITEM_OFFSET = 5;
const ITEM_WIDTH = SCREEN_WIDTH / numColumns;
const PRODUCT_ITEM_HEIGHT = ITEM_WIDTH - PRODUCT_ITEM_OFFSET;

const Container = styled.View`
  flex: 1;
`;

const ItemContainer = styled.TouchableOpacity.attrs({
    activeOpacity: 0.85,
})`
  overflow: hidden;
  width: ${ITEM_WIDTH}px;
  height: ${PRODUCT_ITEM_HEIGHT}px;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  margin-top: 2px;
`;

const ItemImage = styled(FastImage)`
  width: ${ITEM_WIDTH - PRODUCT_ITEM_OFFSET}px;
  height: ${PRODUCT_ITEM_HEIGHT}px;
  background-color: ${p => p.theme.neutral8};
`;

interface Props {
    data: any;
    onSend: (value: string) => void
}

const Item = memo((props: Props) => {
    const {data, onSend} = props;

    const onSendCB = useCallback(() => {
        onSend(data?.url || '');
        Keyboard.dismiss();
        goBack();
    }, [data, onSend]);

    return (
        <ItemContainer onPress={onSendCB}>
            <ItemImage source={{uri: data?.url || ''}} resizeMode={'cover'}/>
        </ItemContainer>
    );
});

const limit = 64;

export interface GifSearchScreenParams {
    onSend: (value: string) => void
}

export const GifSearchScreen = memo(function GifSearchScreen() {
    const {onSend} = useNavigationParams<GifSearchScreenParams>();
    const [allData, setAllData] = useState<any[]>([]);

    const [params, setParams] = useState({
        offset: 0,
        text: '',
    });

    const [{loading}, getData] = useAsyncFn(async () => {
        const res = await requestGetGif({
            offset: params.offset,
            q: 'ok' || params.text,
            limit: limit
        });
        if (params.offset === 0) {
            setAllData([...res]);
        } else {
            setAllData([...allData, ...res]);
        }
        return res;
    }, [params, allData]);

    const renderItem = ({item}:{item: any}) => {
        return <Item data={item} onSend={onSend}/>;
    };

    useEffect(() => {
        getData();
    }, [params]);

    const onSearchChangeText = useCallback(_.debounce((val: string) => {
        setParams({...params, offset: 0, text: val})
    }, 500), [params]);

    return (
        <Container>
            <DynamicSearchBar
                placeholder={translate('Search') + '...'}
                onChangeText={onSearchChangeText}
                autoFocus={true}
            />
            <BottomSheetFlatList
                style={{flex: 1}}
                data={allData}
                renderItem={renderItem}
                numColumns={4}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={() => {}}/>
                }
            />
        </Container>
    );
});
