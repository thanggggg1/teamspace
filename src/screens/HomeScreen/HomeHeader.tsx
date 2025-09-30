import React, { memo, useCallback } from "react";
import { Colors, styled, useMe, useSystem } from "@true/core";
import { UIButton } from "@true/ui";
import { AvatarButton } from "@/components/AvatarButton";
import {
  navigateToInsideProfileScreen,
  openCreateConversationScreen,
  openSearchMessageScreen
} from "@/utils/navigation";
import { IC_CREATE_CHANNEL } from "@/assets";
import { SharedValue } from "react-native-reanimated";
import { AnimatedHeader } from "@/components/AnimatedHeader";

export const HomeHeader = memo(function HomeHeader(props: {
  animatedOffset: SharedValue<number>;
}) {
  const {animatedOffset} = props;
  const system = useSystem();
  const me = useMe();

  const onNavigateToProfile = useCallback(() => {
    navigateToInsideProfileScreen({
      username: me?.username || '',
      user_id: me?.id,
    });
  }, [me]);

  return (
    <AnimatedHeader
      title={system?.name || ''}
      LeftComponent={<AvatarButton onPress={onNavigateToProfile} />}
      RightComponent={<SCreateBtn onPress={openCreateConversationScreen} />}
      animatedOffset={animatedOffset}
      onSearchPress={openSearchMessageScreen}
    />
  );
});

const AVATAR_SIZE = 36;

const SCreateBtn = styled(UIButton).attrs(p => ({
  source: IC_CREATE_CHANNEL,
  imageSize: 24,
  imageStyle: {
    tintColor: Colors.white,
  },
}))`
  width: ${AVATAR_SIZE}px;
  align-items: flex-end;
  justify-content: center;
`;
