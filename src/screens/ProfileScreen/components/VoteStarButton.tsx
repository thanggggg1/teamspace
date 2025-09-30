import React, {memo, useCallback} from 'react';
import {Colors, styled, useTheme} from '@true/core';
import {MapList, UIButton, UITextStyle} from '@true/ui';
import {Icons} from '@true/asset';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useDerivedValue,
  useSharedValue,
} from 'react-native-reanimated';
import {ReText} from 'react-native-redash';

export const VoteStarButton = memo(function VoteStarButton({
  stars,
}: {
  stars: SharedValue<number>;
}) {
  const renderItem = useCallback(
    ({item}: {item: number}) => <StarButton item={item} stars={stars} />,
    [stars],
  );

  // const text = useDerivedValue(() => {
  //   if (stars.value === 1) return 'What the ...\t\t\t):<';
  //   if (stars.value === 2) return 'Bad!\t\t\t\t:(';
  //   if (stars.value === 3) return 'Meh\t\t\t\t:|';
  //   if (stars.value === 4) return 'Good\t\t\t\t:)';
  //   if (stars.value === 5) return 'Amazing good job\t=)))';
  //   return 'Vote the star please...';
  // }, []);

  return (
    <SContainer>
      <SStarView>
        <MapList data={[1, 2, 3, 4, 5]} renderItem={renderItem} />
      </SStarView>
      {/*<SText style={UITextStyle.body_medium_400} text={text} />*/}
    </SContainer>
  );
});

const StarButton = memo(function StarButton({
  item,
  stars,
}: {
  item: number;
  stars: SharedValue<number>;
}) {
  const theme = useTheme();

  const onPressStar = useCallback(() => {
    stars.value = item;
  }, [item]);

  const imageStyle = useAnimatedStyle(
    () => ({
      opacity: item <= stars.value ? 1 : 0,
    }),
    [theme, item],
  );

  return (
    <SStarButton source={Icons.Outlined.STAR} onPress={onPressStar}>
      <SActiveStar
        source={Icons.Filled.STAR}
        style={imageStyle}
        tintColor={Colors.yellow1}
      />
    </SStarButton>
  );
});

const SContainer = styled.View``;
const SStarView = styled.View`
  flex-direction: row;
  gap: 8px;
  margin: 16px 0;
`;

const SStarButton = styled(UIButton).attrs(p => ({
  imageSize: 40,
  imageStyle: {
    tintColor: p.theme.neutral2,
  },
}))`
  height: 32px;
  width: 32px;
  align-items: center;
  justify-content: center;
`;

const SActiveStar = styled(Animated.Image)`
  height: 32px;
  width: 32px;
  position: absolute;
  z-index: 1;
`;

const SText = styled(ReText)`
  padding: 0;
  margin: 0;
`;
