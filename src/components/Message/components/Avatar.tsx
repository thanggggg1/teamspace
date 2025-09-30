import React, {
  createRef,
  memo,
  MutableRefObject,
  useCallback,
  useMemo,
} from 'react';
import {ImageURISource, Keyboard, TouchableOpacity} from 'react-native';
import {getUser, styled, useUser} from '@true/core';
import {ChatMessagePosition} from '@/global';
import FastImage from 'react-native-fast-image';
import {IC_DEFAULT_AVATAR} from '@/assets';
import {openProfileModal} from '@/utils/navigation';
import {GestureType, TapGestureHandler} from 'react-native-gesture-handler';
import {MessageInputBottomSheetRef} from '@/screens/MessageScreen/ref';
import { useMessageContent } from "@/screens/MessageScreen/component/List/messageProvider";

const StyledWrapper = styled.View`
  width: 36px;
  height: 36px;
  overflow: visible;
  margin-top: 6px;
`;

const StyledImage = styled(FastImage)`
  width: 28px;
  height: 28px;
  border-radius: 28px;
`;

const StyledGap = styled.View`
  width: 36px;
`;
interface Props {
  userId: string;
  avatar: string;
  position: ChatMessagePosition;
  isSameDay: boolean;
  isSameUser: boolean;
  shouldSeparateTime: boolean;
}

const Avatar = memo(function Avatar({
  avatar,
  userId,
  position,
  shouldSeparateTime,
  isSameDay,
  isSameUser,
}: Props) {
  const shouldShowAvatar = useMemo(() => {
    return !isSameDay || !isSameUser || shouldSeparateTime;
  }, [isSameDay, isSameUser, shouldSeparateTime]);

  const avatarUri: {cache: string; uri: string} = useMemo(() => {
    return {uri: getUser(userId)?.gavatar || avatar || '', cache: 'web'};
  }, [userId, avatar]);

  const onPress = useCallback(() => {
    MessageInputBottomSheetRef.current?.onKeepKeyboardAvoidingView();
    Keyboard.dismiss();
    openProfileModal({id: userId});
  }, [userId]);

  const {avatarTapRef} = useMessageContent()

  if (position === ChatMessagePosition.RIGHT) return null;

  if (!shouldShowAvatar) return <StyledGap />;

  return (
    <TapGestureHandler ref={avatarTapRef} onActivated={onPress}>
      <StyledWrapper>
        <StyledImage source={avatarUri?.uri ? avatarUri : IC_DEFAULT_AVATAR} />
      </StyledWrapper>
    </TapGestureHandler>
  );
});

export default Avatar;
