import {styled} from '@true/core';
import {memo} from 'react';
import {firstChar, strToColor} from './utils';
import {Fonts} from '@true/core';
import {Colors} from '@true/core';
import { ViewProps } from "react-native";

export const TextAvatar = memo(({text, size, ...rest}: {size: number; text: string} & ViewProps) => {
  return (
    <SContainer {...rest} size={size} color={strToColor(text)}>
      <SText>{firstChar(text)}</SText>
    </SContainer>
  );
});

const SContainer = styled.View<{size: number; color: string}>`
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-radius: ${p => p.size / 2}px;
  background-color: ${p => p.color};
  align-items: center;
  justify-content: center;
`;

const SText = styled.Text`
  font-family: ${Fonts.Medium};
  font-size: 16px;
  line-height: 20px;
  color: ${Colors.white};
`;
