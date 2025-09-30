import React, { memo, RefObject, useCallback, useEffect, useMemo, useRef } from "react";
import { styled } from '@true/core';
import {EmojiGroup} from './types';
import FastImage from 'react-native-fast-image';
import {ScrollView, ScrollViewProps, TouchableOpacity} from 'react-native';
import ViewPager from "react-native-pager-view";

const STICKER_WIDTH = 56;

const Wrapper = styled.ScrollView.attrs((): Partial<ScrollViewProps> => ({}))`
  height: 48px;
  background-color: ${props => props.theme.backgroundColor};
`;

const StickerWrapper = styled.View<{isActive: boolean}>`
  width: ${STICKER_WIDTH}px;
  height: 42px;
  background-color: ${props =>
    props.isActive ? props.theme.neutral7 : 'transparent'};
  align-items: center;
  justify-content: center;
`;

const StickerImage = styled.Image`
  width: 28px;
  height: 28px;
`;

const StickerGroup = memo(
  ({
    group,
    index,
    isActive,
    onPress,
  }: {
    group: EmojiGroup;
    index: number;
    isActive: boolean;
    onPress: (index: number) => any;
  }) => {
    const firstItem = useMemo(() => {
      return group.item[0];
    }, [group]);

    const _onPress = useCallback(() => {
      onPress(index);
    }, [index, onPress]);

    if (!firstItem) return null;

    return (
      <TouchableOpacity
        activeOpacity={0.85}
        key={group.type}
        onPress={_onPress}>
        <StickerWrapper isActive={isActive}>
          <StickerImage source={{uri: firstItem.url}} />
        </StickerWrapper>
      </TouchableOpacity>
    );
  },
);

const BottomBar = memo(
  ({
    stickers,
    activeGroupIndex,
    setActiveGroupIndex,
    pagerRef,
  }: {
    stickers: EmojiGroup[];
    activeGroupIndex: number;
    setActiveGroupIndex: (index: number) => any;
    pagerRef?: RefObject<ViewPager>
  }) => {
    const wrapperRef = useRef<ScrollView>(null);

    useEffect(() => {
      wrapperRef.current?.scrollTo({
        x: STICKER_WIDTH * activeGroupIndex,
        animated: true,
      });
    }, [activeGroupIndex]);

    return (
      <Wrapper
        ref={wrapperRef}
        horizontal={true}
        showsHorizontalScrollIndicator={false}>
        {stickers.map((group, index) => (
          <StickerGroup
            key={group.name}
            group={group}
            index={index}
            isActive={index === activeGroupIndex}
            onPress={setActiveGroupIndex}
          />
        ))}
      </Wrapper>
    );
  },
);

export default BottomBar;
