import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {goBack, memoForwardRef, styled} from '@true/core';
import {Image} from 'react-native';
import {Icons} from '@true/asset';
import {FlexCenter} from '@inside/utils/helper';
import {globalStyles} from '@inside/utils/globalStyle';
import {useCallback} from 'react';
import {openChannelActionScreen, openSelectTypePostScreen} from '@inside/utils';

interface HeaderDetailChannelProps {
  isCompany: boolean;
}
export const HeaderDetailChannel = memoForwardRef(function (
  props: HeaderDetailChannelProps,
) {
  const {aTop} = useAnimatedSafeAreaInsets();
  const animatedPaddingTop = useAnimatedStyle(() => ({
    paddingTop: aTop.value,
  }));
  const onOpenChannelAction = useCallback(() => {
    openChannelActionScreen({
      isCompany: props.isCompany,
    });
  }, []);
  return (
    <SContainer style={animatedPaddingTop}>
      <SIconBack onPress={goBack}>
        <Image source={Icons.Outlined.CHEVRON_LEFT} />
      </SIconBack>
      <FlexCenter>
        <SWritePost onPress={openSelectTypePostScreen} style={globalStyles.mr8}>
          <SImage source={Icons.Outlined.PLUS_CIRCLE} />
        </SWritePost>
        <SIconOption onPress={onOpenChannelAction}>
          <Image source={Icons.Outlined.HORIZONTAL_3DOTS} />
        </SIconOption>
      </FlexCenter>
    </SContainer>
  );
});
const SContainer = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  background-color: white;
  padding: 8px 16px;
`;
const SIconBack = styled.TouchableOpacity.attrs(p => ({
  hitSlop: {
    top: 8,
    left: 8,
    right: 8,
    bottom: 8,
  },
}))`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
`;
const SImage = styled.Image`
  width: 24px;
  height: 24px;
`;
const SIconOption = styled.TouchableOpacity.attrs(p => ({
  hitSlop: {
    top: 8,
    left: 8,
  },
}))`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
  margin-right: 4px;
`;
const SWritePost = styled.TouchableOpacity`
  width: 24px;
  height: 24px;
  align-items: center;
  justify-content: center;
`;
