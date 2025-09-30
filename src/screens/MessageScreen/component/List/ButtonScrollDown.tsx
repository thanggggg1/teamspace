import React, {memo, useCallback} from 'react';
import {styled} from '@true/core';
import {styledValue} from "@true/core";
import {MessageListRef} from "./MessageList";
import {Animated} from "react-native";

const BtnScrollDown = styled(Animated.View)`
  position: absolute;
  bottom: 16px;
  width: 36px;
  height: 36px;
  background-color: ${styledValue.neutral8};
  align-self: center;
  z-index: 100;
  align-items: center;
  justify-content: center;
  border-radius: 20px;
`;

const IconDown = styled.Image`
  width: 18px;
  height: 18px;
  tint-color: ${styledValue.neutral1}
`;

export const ButtonScrollDown = memo(({onPress}: {onPress: () => void}) => {

    const onPressCB = useCallback(() => {
        MessageListRef && MessageListRef?.current?.scrollToOffset({animated: true, offset: 0})
        onPress && onPress()
    }, [onPress])

    return (
        <BtnScrollDown
                       onTouchEnd={onPressCB}>
            <IconDown source={require('@/assets/icons/down-arrow.png')}/>
        </BtnScrollDown>
    )
})

