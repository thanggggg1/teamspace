import {memo} from 'react';
import {useAnimatedSafeAreaInsets} from 'react-native-safe-area-context';
import Animated, {useAnimatedStyle} from 'react-native-reanimated';
import {Fonts, goBack, styled} from '@true/core';
import {IC_OUTLINED_BACKWARD, Icons} from '@true/asset';
import {UIButton, UIText} from '@true/ui';

export const HeaderMyProfile = memo(function ({username}: {username: string}) {
  const {aTop} = useAnimatedSafeAreaInsets();
  const animatedPaddingTop = useAnimatedStyle(() => ({
    paddingTop: aTop.value,
  }));

  return (
    <SContainer style={animatedPaddingTop}>
      <UIButton source={Icons.Outlined.CHEVRON_LEFT} onPress={goBack} />
      <SUsername>{`@${username}`}</SUsername>
    </SContainer>
  );
});
const SContainer = styled(Animated.View)`
  flex-direction: row;
  align-items: center;
  width: 100%;
  padding: 0 16px;
  gap: 12px;
  background-color: ${p => p.theme.white};
`;

const SUsername = styled(UIText.HeaderLarge)`
  color: ${p => p.theme.neutral1};
`;
