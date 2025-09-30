import {styled, Fonts, Colors, stripSpecialCharacters} from '@true/core';
import React, {memo, useMemo} from 'react';
import {firstChar, strToColor} from '../utils';
import {ViewProps} from 'react-native';

export const TextAvatar = memo(
  ({text, size, ...rest}: {size: number; text: string} & ViewProps) => {
    const _text = useMemo(
      () => stripSpecialCharacters(text).split(' ').splice(0, 2).join(' '),
      [text],
    );

    return (
      // @ts-ignore
      <SContainer {...rest} size={size} color={strToColor(_text)}>
        <SText size={size}>{firstChar(_text)}</SText>
      </SContainer>
    );
  },
);

const SContainer = styled.View<{size: number; color: string}>`
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-radius: ${p => p.size / 2}px;
  background-color: ${p => p.color};
  align-items: center;
  justify-content: center;
`;

const SText = styled.Text<{size: number}>`
  font-family: ${Fonts.Medium};
  font-size: ${p => (p.size * 16) / 36}px;
  line-height: ${p => (p.size * 20) / 36}px;
  color: ${Colors.white};
`;
