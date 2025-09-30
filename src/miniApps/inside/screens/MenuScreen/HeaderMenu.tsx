import {memo, useCallback} from 'react';
import {FlexCenter, FlexSpaceBetween} from '@inside/utils/helper';
import {styled, useMe} from '@true/core';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import {Avatar, UIText} from '@true/ui';
import {TouchableOpacity, View} from 'react-native';
import {navigateToProfileScreen} from '@inside/utils';

export const HeaderMenu = memo(function () {
  const {aTop} = useAnimatedSafeAreaInsets();
  const animatedPaddingTop = useAnimatedStyle(() => ({
    paddingTop: aTop.value,
  }));
  const me = useMe();
  const onNavigateToProfile = useCallback(() => {
    navigateToProfileScreen({username: me?.username || '', user_id: me?.id});
  }, []);
  return (
    <SContainer style={animatedPaddingTop}>
      <TouchableOpacity onPress={onNavigateToProfile}>
        <FlexCenter gap={12}>
          <Avatar size={48} userKey={me?.id || '0'} disableClick={true} />
          <View>
            <STextName>{me?.name}</STextName>
            <STitle>{me?.title}</STitle>
          </View>
        </FlexCenter>
      </TouchableOpacity>
    </SContainer>
  );
});
const SContainer = styled(Animated.View)`
  background-color: ${({theme}) => theme.primaryColor};
  padding-left: 16px;
  padding-bottom: 16px;
  padding-top: 8px;
`;
const STextName = styled(UIText.HeaderMedium)`
  color: #fff;
`;
const STitle = styled(UIText.CaptionMedium400)`
  color: #ffffff;
`;
