import React, {memo} from 'react';
import {styled, IC_X} from '@true/core';
import {TouchableOpacityProps} from 'react-native';

export const ClearIcon = memo(
  ({size = 14, ...rest}: {size?: number} & TouchableOpacityProps) => {
    return (
      // @ts-ignore
      <SViewIcon size={size} {...rest}>
        <SIcClear size={size} source={IC_X} />
      </SViewIcon>
    );
  },
);

const SViewIcon = styled.TouchableOpacity.attrs(p => ({
  hitSlop: {
    top: 8,
    right: 8,
    left: 8,
    bottom: 8,
  },
}))<{size: number}>`
  background-color: ${props => props.theme.neutral7};
  border-color: ${props => props.theme.backgroundColor};
  border-width: 1px;
  width: ${p => p.size}px;
  height: ${p => p.size}px;
  border-radius: ${p => p.size / 2}px;
  align-items: center;
  justify-content: center;
`;

const SIcClear = styled.Image<{size: number}>`
  width: ${p => (p.size * 10) / 14}px;
  height: ${p => (p.size * 10) / 14}px;
  tint-color: ${p => p.theme.neutral2};
`;
