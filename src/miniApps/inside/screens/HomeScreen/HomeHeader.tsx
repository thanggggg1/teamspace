import React, {memo} from 'react';
import {styled} from '@true/core';
import {
  interpolate,
  SharedValue,
  useDerivedValue,
} from 'react-native-reanimated';
import {UIButton} from '@true/ui';
import {Icons} from '@true/asset';
import {
  AnimatedHeader,
  HEADER_HEIGHT,
  TOP_HEIGHT,
} from '@/components/AnimatedHeader';

const ICON_SIZE = 24;

interface Props {
  animatedOffsetY: SharedValue<number>;
  onSearch: () => void;
  onPress: () => void;
  onLeftPress: () => void;
}

export const HomeHeader = memo(
  ({animatedOffsetY, onSearch, onPress, onLeftPress}: Props) => {
    const animatedOffset = useDerivedValue(
      () =>
        interpolate(
          animatedOffsetY.value * 0.1,
          [0, 0, HEADER_HEIGHT - TOP_HEIGHT, HEADER_HEIGHT - TOP_HEIGHT],
          [0, 0, 1, 1],
        ),
      [],
    );

    return (
      <AnimatedHeader
        title={'Inside'}
        LeftComponent={<SAvatarContainer onPress={onLeftPress} />}
        RightComponent={<SEditButton onPress={onPress} />}
        onSearchPress={onSearch}
        animatedOffset={animatedOffset}
      />
    );
  },
);

const SAvatarContainer = styled(UIButton).attrs(p => ({
  imageSize: ICON_SIZE,
  source: Icons.Outlined.BARS_3,
  imageStyle: {
    tintColor: p.theme.white,
  },
}))``;

const SEditButton = styled(UIButton).attrs(p => ({
  source: Icons.Outlined.PLUS_CIRCLE,
  imageSize: ICON_SIZE,
  imageStyle: {
    tintColor: p.theme.white,
  },
}))``;
